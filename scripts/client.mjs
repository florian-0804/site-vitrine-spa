/**
 * Gestion des clients (un dossier par client dans src/clients/) :
 *
 *   npm run client                  → liste des clients
 *   npm run client emma             → aperçu en local du site d'Emma
 *   npm run client emma build       → construit le site d'Emma (dossier dist)
 *   npm run client nouveau martin   → crée src/clients/martin/client.js à partir du modèle
 *   npm run client verifier         → vérifie tous les clients avant mise en ligne
 *   npm run client emma verifier    → vérifie seulement Emma
 *
 * Fonctionne sous Windows, Mac et Linux (pas besoin de régler VITE_CLIENT à la main).
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientsDir = path.join(root, "src/clients");
const [first, second] = process.argv.slice(2);

const validName = (name) => /^[a-z0-9-]+$/.test(name ?? "");
const listClients = () =>
  fs.existsSync(clientsDir)
    ? fs.readdirSync(clientsDir).filter((name) => fs.existsSync(path.join(clientsDir, name, "client.js")))
    : [];

function stop(message) {
  console.error(`\n  ✗ ${message}\n`);
  process.exit(1);
}

function header(name) {
  return `/**
 * ============================================================
 *  CLIENT « ${name} » — src/clients/${name}/client.js
 * ============================================================
 *
 * Aperçu en local :      npm run client ${name}
 * En ligne (Netlify) :   branche main + variable VITE_CLIENT = ${name}
 *
 * Les photos de ce client se rangent dans ce dossier (src/clients/${name}/)
 * et s'importent avec un chemin relatif : import photo from "./ma-photo.jpg";
 * Optimisation des photos : npm run images ${name}
 *
 * 1. Choisissez le métier dans \`preset\` : "artisan" | "coiffeur" | "restaurant" | "psychologue"
 *    → il fournit les sections, textes, champs de formulaire et FAQ par défaut.
 * 2. Renseignez l'identité du client ci-dessous.
 * 3. Surchargez n'importe quelle partie du preset dans \`overrides\`
 *    (les objets sont fusionnés, les listes sont remplacées).
 */
`;
}

// --- Liste ---------------------------------------------------------------
if (!first) {
  const clients = listClients();
  console.log("\n  Clients (src/clients/) :");
  console.log(clients.length ? clients.map((name) => `    • ${name}`).join("\n") : "    (aucun)");
  console.log(`
  Commandes :
    npm run client <nom>            aperçu en local
    npm run client <nom> build      construire le site
    npm run client nouveau <nom>    créer un client
    npm run client verifier         vérifier tous les clients avant mise en ligne
    npm run client <nom> verifier   vérifier un client
`);
  process.exit(0);
}

// --- Nouveau client --------------------------------------------------------
if (first === "nouveau") {
  if (!validName(second)) stop("Nom attendu en minuscules, chiffres et tirets. Exemple : npm run client nouveau plomberie-martin");
  const dir = path.join(clientsDir, second);
  if (fs.existsSync(dir)) stop(`Le client « ${second} » existe déjà (${path.relative(root, dir)}).`);

  const template = fs.readFileSync(path.join(root, "src/config/client.js"), "utf8");
  const content = template
    .replace(/^\/\*\*[\s\S]*?\*\/\n/, header(second))
    .replaceAll('"../images/', '"./')
    .replaceAll("(image dans src/images)", "(image dans ce dossier)");

  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "client.js"), content);
  console.log(`
  ✓ Client créé : src/clients/${second}/client.js

  Ensuite :
    1. remplir client.js (métier, identité, adresse…) et ranger ses photos dans le même dossier ;
    2. aperçu : npm run client ${second}
    3. git add, commit et push sur main ;
    4. sur Netlify : nouveau site depuis la branche main, variable VITE_CLIENT = ${second}
`);
  process.exit(0);
}

// --- Vérification de tous les clients --------------------------------------
if (first === "verifier") {
  const { verifyClients } = await import("./verify-client.mjs");
  const clients = listClients();
  if (!clients.length) stop("Aucun client dans src/clients/.");
  process.exit((await verifyClients(root, clients)) ? 0 : 1);
}

// --- Aperçu, construction ou vérification d'un client ----------------------
if (!validName(first)) stop(`Nom de client invalide : « ${first} ».`);
if (!listClients().includes(first)) {
  stop(`Client « ${first} » introuvable. Clients existants : ${listClients().join(", ") || "aucun"}.`);
}
if (second === "verifier") {
  const { verifyClients } = await import("./verify-client.mjs");
  process.exit((await verifyClients(root, [first])) ? 0 : 1);
}
const task = second === "build" ? "build" : "dev";
if (second && second !== "build") stop(`Action inconnue : « ${second} » (actions possibles : build, verifier).`);

console.log(`\n  → ${task === "build" ? "Construction" : "Aperçu"} du site « ${first} »\n`);
const child = spawn("npm", ["run", task], {
  cwd: root,
  stdio: "inherit",
  shell: true,
  env: { ...process.env, VITE_CLIENT: first },
});
child.on("exit", (code) => process.exit(code ?? 0));
