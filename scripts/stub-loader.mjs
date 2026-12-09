/**
 * Chargeur Node utilisé par `npm run client verifier` : permet de lire un client.js
 * directement avec Node, sans Vite.
 *
 * - photos et styles importés (import photo from "./facade.jpg") → simple chemin texte
 *   (le fichier doit quand même exister : une photo manquante est signalée) ;
 * - paquet introuvable (dépendances pas installées) → module factice qui exporte
 *   les noms demandés (ex. icônes react-icons utilisées dans `overrides`).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ASSET = /\.(jpe?g|png|webp|avif|gif|svg|ico|css)$/i;
const STUB = "stub-module:";

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Noms importés depuis `specifier` dans le fichier parent (import A, { b, c as d } from "…"). */
function importedNames(parentURL, specifier) {
  try {
    const source = fs.readFileSync(fileURLToPath(parentURL), "utf8");
    const pattern = new RegExp(`import\\s+([^;]*?)\\s+from\\s+["']${escapeRegExp(specifier)}["']`, "g");
    const names = new Set();
    for (const [, clause] of source.matchAll(pattern)) {
      const braces = /\{([^}]*)\}/.exec(clause);
      if (braces) {
        braces[1]
          .split(",")
          .map((part) => part.trim().split(/\s+as\s+/)[0].trim())
          .filter((name) => /^[A-Za-z_$][\w$]*$/.test(name) && name !== "default")
          .forEach((name) => names.add(name));
      }
    }
    return [...names];
  } catch {
    return [];
  }
}

export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    const bare = !specifier.startsWith(".") && !specifier.startsWith("/") && !/^[a-z]+:/i.test(specifier);
    if (!bare || !context.parentURL) throw error;
    const names = importedNames(context.parentURL, specifier);
    return { url: `${STUB}${encodeURIComponent(specifier)}?${names.join(",")}`, shortCircuit: true };
  }
}

export async function load(url, context, nextLoad) {
  if (url.startsWith(STUB)) {
    const names = url.split("?")[1]?.split(",").filter(Boolean) ?? [];
    const source = ["export default {};", ...names.map((name) => `export const ${name} = () => null;`)].join("\n");
    return { format: "module", source, shortCircuit: true };
  }
  if (url.startsWith("file:") && ASSET.test(url)) {
    const file = fileURLToPath(url);
    if (!fs.existsSync(file)) throw new Error(`Fichier importé introuvable : ${file}`);
    return { format: "module", source: `export default ${JSON.stringify(`/assets/${path.basename(file)}`)};`, shortCircuit: true };
  }
  return nextLoad(url, context);
}
