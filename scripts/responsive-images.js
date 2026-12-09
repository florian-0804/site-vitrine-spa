/**
 * Plugin Vite : après chaque `vite build`, fabrique les versions allégées des photos
 * (AVIF et WebP, en plusieurs largeurs) à côté des originaux dans dist/assets.
 * Le composant <Picture> les annonce au navigateur, qui choisit la plus adaptée.
 *
 * Rien à faire à la main : les photos optimisées par `npm run images` restent la source,
 * ce plugin ne modifie jamais src/. En mode dev, les photos originales sont utilisées.
 * Si une conversion échoue, le build échoue : Netlify garde alors la version précédente en ligne
 * plutôt que de publier un site aux images cassées.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { IMAGE_WIDTHS, IMAGE_FORMATS, RESPONSIVE_SOURCE, variantPath } from "../src/utils/responsiveImage.js";

// Réglages de compression : bon compromis qualité / poids / durée du build
// (AVIF effort 2 : 6 fois plus rapide que l'effort 4 pour ~2 % de poids en plus)
const ENCODERS = {
  avif: (image) => image.avif({ quality: 55, effort: 2 }),
  webp: (image) => image.webp({ quality: 75, effort: 4 }),
};

const kilo = (bytes) => `${Math.round(bytes / 1024)} Ko`;

/** Crée les variantes d'une liste de fichiers ("/assets/x.jpg") dans le dossier `outDir`. */
export async function buildVariants(outDir, files, log = console.log) {
  const { default: sharp } = await import("sharp");
  let before = 0;
  let after = 0;

  for (const file of files) {
    const input = await fs.readFile(path.join(outDir, file));
    const sizes = {};

    // Largeur réelle de la photo (une photo de téléphone tournée échange largeur et hauteur)
    const meta = await sharp(input).metadata();
    const realWidth = (meta.orientation ?? 1) >= 5 ? meta.height : meta.width;

    for (const format of IMAGE_FORMATS) {
      let fullSize; // photo encodée à sa taille réelle, partagée par les largeurs qui la dépassent
      for (const width of IMAGE_WIDTHS) {
        // Jamais d'agrandissement : au-delà de sa taille réelle, la photo est encodée une seule fois
        const target = Math.min(width, realWidth);
        let output = target === realWidth ? fullSize : undefined;
        if (!output) {
          output = await ENCODERS[format](sharp(input).rotate().resize({ width: target })).toBuffer();
          if (target === realWidth) fullSize = output;
        }
        await fs.writeFile(path.join(outDir, variantPath(file, width, format)), output);
        sizes[`${format}-${width}`] = output.length;
      }
    }

    // Comparaison parlante : original vs ce qu'un téléphone (largeur 960, AVIF) télécharge
    before += input.length;
    after += sizes["avif-960"];
    log(`  ✓ ${path.basename(file).padEnd(40)} ${kilo(input.length).padStart(7)} → ${kilo(sizes["avif-960"]).padStart(6)} sur mobile`);
  }

  if (files.length) {
    log(`  → ${files.length} photo${files.length > 1 ? "s" : ""} : ${kilo(before)} → ${kilo(after)} sur mobile (AVIF)`);
  }
}

export default function responsiveImages() {
  let config;
  return {
    name: "responsive-images",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async writeBundle(options, bundle) {
      // Le build de pré-rendu (--ssr) n'écrit pas les photos : rien à faire
      if (config.build.ssr) return;
      const outDir = options.dir ?? config.build.outDir;
      const files = Object.values(bundle)
        .filter((chunk) => chunk.type === "asset")
        .map((asset) => `/${asset.fileName}`)
        .filter((file) => RESPONSIVE_SOURCE.test(file));
      if (!files.length) return;
      console.log("\n  Images allégées (AVIF / WebP) :");
      await buildVariants(outDir, files);
    },
  };
}
