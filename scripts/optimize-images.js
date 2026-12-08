/**
 * Optimise les photos (à lancer après avoir ajouté les photos d'un client) :
 *   npm run images          → dossier src/images (photos du modèle)
 *   npm run images emma     → dossier src/clients/emma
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
import process from "node:process";

const MAX_SIZE = 1920;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientName = process.argv[2];
if (clientName && !/^[a-z0-9-]+$/.test(clientName)) {
  console.error(`Nom de client invalide : « ${clientName} »`);
  process.exit(1);
}
const imagesDir = path.join(root, clientName ? `src/clients/${clientName}` : "src/images");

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
