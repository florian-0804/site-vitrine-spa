/**
 * Optimise les photos du dossier src/images (à lancer après avoir ajouté les photos d'un client) :
 *   npm run images
 *
 * - redimensionne à 1920 px maximum (largeur ou hauteur)
 * - recompresse JPEG (qualité 80), PNG et WebP
 * - corrige l'orientation des photos de smartphone et supprime les métadonnées (GPS, appareil…)
 * Les fichiers sont remplacés uniquement si le résultat est plus léger.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const MAX_SIZE = 1920;
const imagesDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/images");

const encoders = {
  ".jpg": (img) => img.jpeg({ quality: 80, mozjpeg: true }),
  ".jpeg": (img) => img.jpeg({ quality: 80, mozjpeg: true }),
  ".png": (img) => img.png({ compressionLevel: 9, palette: true }),
  ".webp": (img) => img.webp({ quality: 80 }),
};

const kb = (bytes) => `${Math.round(bytes / 1024)} Ko`;
let saved = 0;

for (const name of await fs.readdir(imagesDir)) {
  const encode = encoders[path.extname(name).toLowerCase()];
  if (!encode) continue;

  const file = path.join(imagesDir, name);
  const input = await fs.readFile(file);
  const output = await encode(
    sharp(input).rotate().resize(MAX_SIZE, MAX_SIZE, { fit: "inside", withoutEnlargement: true })
  ).toBuffer();

  if (output.length < input.length) {
    await fs.writeFile(file, output);
    saved += input.length - output.length;
    console.log(`  ✓ ${name.padEnd(28)} ${kb(input.length)} → ${kb(output.length)}`);
  } else {
    console.log(`  = ${name.padEnd(28)} déjà optimisée (${kb(input.length)})`);
  }
}

console.log(`\nGain total : ${kb(saved)}`);
