/**
 * Vérification d'un client avant sa mise en ligne :
 *   npm run client verifier          → tous les clients
 *   npm run client emma verifier     → un seul client
 *
 * Relit src/clients/<nom>/client.js et signale :
 *   ✗ erreurs     → à corriger avant la mise en ligne définitive (code de sortie 1)
 *   ⚠ à vérifier  → probablement à revoir, mais pas bloquant
 *   ℹ infos       → rappels (mode démo…)
 *
 * Aucune dépendance : fonctionne même sans `npm install`.
 */
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./stub-loader.mjs", import.meta.url);

// --- Règles ----------------------------------------------------------------

// Texte laissé à remplir (dans une valeur, pas dans un commentaire)
const PLACEHOLDER = /(À|A) COMPL[ÉE]TER|(À|A) V[ÉE]RIFIER|\bTODO\b|x{4,}/i;

// Numéros qui ressemblent à des numéros d'exemple
const FAKE_PHONES = new Set(["0600000000", "0600010203", "0102030405", "0123456789", "0612345678", "0000000000"]);

// Lien vers l'accueil d'un réseau social au lieu du profil du client
const BARE_SOCIAL = /^https?:\/\/(www\.)?(facebook|instagram|linkedin|tiktok|youtube|x|twitter)\.com\/?$/i;

// Champs dont la valeur ne devrait jamais rester celle du modèle (src/config/client.js)
const MUST_CHANGE = [
  "siteUrl",
  "company.name",
  "company.phone",
  "company.mail",
  "address.street",
  "legal.siret",
  "legal.vat",
  "legal.capital",
  "legal.director",
];
// Champs souvent oubliés : signalés si identiques au modèle, sans bloquer
const SHOULD_CHANGE = ["company.slogan", "company.description", "legal.form", "legal.host.name"];

const get = (object, dotted) => dotted.split(".").reduce((value, key) => value?.[key], object);
const digits = (value = "") => String(value).replace(/\D/g, "");

/** Parcourt toutes les valeurs texte : [["company.name", "…"], …] */
function strings(value, prefix = "") {
  if (typeof value === "string") return [[prefix, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => strings(item, `${prefix}[${index}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => strings(item, prefix ? `${prefix}.${key}` : key));
  }
  return [];
}

/** Clé de Luhn (SIRET). La Poste (SIREN 356000000) suit une autre règle. */
function validSiret(siret) {
  if (!/^\d{14}$/.test(siret)) return false;
  if (siret.startsWith("356000000")) return [...siret].reduce((sum, d) => sum + Number(d), 0) % 5 === 0;
  const sum = [...siret].reverse().reduce((acc, char, index) => {
    let n = Number(char);
    if (index % 2 === 1) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
    return acc + n;
  }, 0);
  return sum % 10 === 0;
}

/** N° de TVA français : FR + clé (2 chiffres) + SIREN. */
function vatKey(siren) {
  return String((12 + 3 * (Number(siren) % 97)) % 97).padStart(2, "0");
}

export function checkClient(client, template) {
  const errors = [];
  const warnings = [];
  const infos = [];

  const { company = {}, address = {}, legal = {}, social = {}, coordinates } = client;
  const preset = client.preset;

  // Textes « À COMPLÉTER », « xxxx »…
  for (const [where, value] of strings(client)) {
    if (PLACEHOLDER.test(value)) errors.push(`${where} : texte à remplacer (« ${value} »)`);
  }

  // Valeurs restées celles du modèle
  for (const [list, target, label] of [
    [MUST_CHANGE, errors, "valeur du modèle, à remplacer"],
    [SHOULD_CHANGE, warnings, "identique au modèle, à personnaliser ?"],
  ]) {
    for (const key of list) {
      const value = get(client, key);
      if (value && value === get(template, key)) target.push(`${key} : ${label} (« ${value} »)`);
    }
  }

  // Téléphone
  const phone = digits(company.phone).replace(/^33/, "0");
  if (!company.phone) errors.push("company.phone : téléphone manquant");
  else if (!/^0[1-9]\d{8}$/.test(phone)) errors.push(`company.phone : format inattendu (« ${company.phone} »)`);
  else if (FAKE_PHONES.has(phone) || /^0\d(\d)\1{7}$/.test(phone)) {
    errors.push(`company.phone : numéro d'exemple (« ${company.phone} »)`);
  }

  // E-mail
  if (!company.mail) errors.push("company.mail : adresse e-mail manquante");
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(company.mail)) {
    errors.push(`company.mail : adresse invalide (« ${company.mail} »)`);
  } else if (/@(example|exemple)\./i.test(company.mail)) {
    errors.push(`company.mail : adresse d'exemple (« ${company.mail} »)`);
  }

  // Adresse du site
  if (!client.siteUrl) {
    warnings.push("siteUrl : vide (sur Netlify, l'adresse du site est reprise automatiquement)");
  } else if (!/^https:\/\/[^/]+[^/]$/.test(client.siteUrl)) {
    errors.push(`siteUrl : doit commencer par https:// et ne pas finir par « / » (« ${client.siteUrl} »)`);
  }

  // Ville et coordonnées GPS
  if (!address.city || !address.zip) errors.push("address : ville ou code postal manquant");
  else if (!/^\d{5}$/.test(address.zip)) errors.push(`address.zip : code postal invalide (« ${address.zip} »)`);
  if (!coordinates) {
    warnings.push("coordinates : pas de coordonnées GPS (carte et fiche Google moins précises)");
  } else {
    const { latitude, longitude } = coordinates;
    if (template?.coordinates && latitude === template.coordinates.latitude && longitude === template.coordinates.longitude && address.city !== template.address?.city) {
      errors.push(`coordinates : coordonnées du modèle (${template.address.city}) alors que la ville est ${address.city}`);
    } else if (!(latitude > 41 && latitude < 51.5 && longitude > -5.5 && longitude < 10)) {
      warnings.push(`coordinates : ${latitude}, ${longitude} est hors de France métropolitaine, est-ce voulu ?`);
    }
  }

  // Réseaux sociaux
  for (const [network, url] of Object.entries(social)) {
    if (url && BARE_SOCIAL.test(url)) {
      errors.push(`social.${network} : lien vers l'accueil du réseau, pas vers la page du client (« ${url} »). Mettre "" pour le masquer.`);
    }
  }

  // Mentions légales
  const siret = digits(legal.siret);
  if (!legal.siret) errors.push("legal.siret : SIRET manquant (obligatoire dans les mentions légales)");
  else if (!PLACEHOLDER.test(legal.siret) && !validSiret(siret)) {
    errors.push(`legal.siret : SIRET invalide, 14 chiffres attendus avec une clé correcte (« ${legal.siret} »)`);
  }

  if (legal.vat) {
    const vat = legal.vat.replace(/\s/g, "").toUpperCase();
    const match = /^FR(\d{2})(\d{9})$/.exec(vat);
    if (!match) errors.push(`legal.vat : format attendu FR + 11 chiffres (« ${legal.vat} »)`);
    else if (match[1] !== vatKey(match[2])) errors.push(`legal.vat : clé de TVA incorrecte (« ${legal.vat} »)`);
    else if (siret.length === 14 && match[2] !== siret.slice(0, 9)) {
      errors.push("legal.vat : le n° de TVA ne correspond pas au SIRET (les 9 derniers chiffres = SIREN)");
    }
  }

  const form = legal.form ?? "";
  if (!form) errors.push("legal.form : forme juridique manquante");
  if (/\b(SAS|SASU|SARL|EURL|SA|SNC|SCI)\b/i.test(form) && !legal.capital) {
    errors.push(`legal.capital : capital social obligatoire pour une ${form}`);
  }
  if (/micro|individuel|\bEI\b/i.test(form) && !legal.vat) {
    infos.push("Micro-entreprise sans TVA : prix et devis doivent porter « TVA non applicable, art. 293 B du CGI ».");
  }
  if (!legal.director) errors.push("legal.director : responsable de la publication manquant");
  if (!address.street && !legal.address?.street) {
    warnings.push("legal.address : aucune rue dans les mentions légales (obligatoire pour un professionnel). Renseigner address.street, ou legal.address pour ne l'afficher que dans les pages légales");
  }
  if (!legal.host?.name || !legal.host?.address) errors.push("legal.host : hébergeur incomplet (nom et adresse obligatoires)");

  // Spécificités par métier
  if (preset === "psychologue") {
    if (!client.practitioner?.name) errors.push("practitioner.name : nom du ou de la psychologue manquant");
    if (!legal.registrationNumber) {
      errors.push("legal.registrationNumber : n° ADELI / RPPS manquant (obligatoire pour le titre de psychologue)");
    }
  }
  if (preset === "web" && !client.overrides?.about?.image) {
    warnings.push("overrides.about.image : la section « À propos » affiche encore la photo provisoire");
  }

  // Logo
  if (client.logo && typeof client.logo !== "string") warnings.push("logo : valeur inattendue (attendu : une image importée)");

  // Mode démo
  if (client.demo === true) {
    infos.push("Mode démo (demo: true) : invisible sur Google. À la mise en ligne définitive : demo: false.");
  } else if (client.demo === undefined) {
    infos.push("demo non renseigné : sur Netlify le site reste une démo invisible sur Google (VITE_DEMO de netlify.toml).");
  }

  // Un seul message par champ (le premier, le plus parlant)
  const seen = new Set();
  const once = (line) => {
    const field = line.split(" : ")[0];
    if (seen.has(field)) return false;
    seen.add(field);
    return true;
  };
  return { errors: errors.filter(once), warnings: warnings.filter(once), infos };
}

// --- Chargement et affichage ------------------------------------------------

async function loadModule(file) {
  const { default: value } = await import(pathToFileURL(file).href);
  return value;
}

/** Vérifie une liste de clients, affiche le rapport, renvoie true si aucune erreur. */
export async function verifyClients(root, names) {
  const template = await loadModule(path.join(root, "src/config/client.js"));
  let total = 0;

  for (const name of names) {
    console.log(`\n  ── ${name} ${"─".repeat(Math.max(2, 50 - name.length))}`);
    let result;
    try {
      const client = await loadModule(path.join(root, "src/clients", name, "client.js"));
      result = checkClient(client, template);
      result.demo = client.demo === true;
    } catch (error) {
      const missing = error.code === "ERR_MODULE_NOT_FOUND" && /Cannot find module '([^']+)'/.exec(error.message);
      const message = missing
        ? `fichier importé introuvable : ${path.relative(root, missing[1])} (vérifier le nom de la photo dans client.js)`
        : `client.js illisible : ${error.message}`;
      result = { errors: [message], warnings: [], infos: [] };
    }

    const { errors, warnings, infos } = result;
    errors.forEach((line) => console.log(`  ✗ ${line}`));
    warnings.forEach((line) => console.log(`  ⚠ ${line}`));
    infos.forEach((line) => console.log(`  ℹ ${line}`));

    if (!errors.length) {
      console.log(`  ✓ Prêt pour la mise en ligne${warnings.length ? " (voir les points ⚠)" : ""}`);
    } else {
      console.log(
        `  → ${errors.length} point${errors.length > 1 ? "s" : ""} à corriger avant la mise en ligne` +
          (result.demo ? " (normal pour une démo, à régler quand le client signe)" : "")
      );
    }
    total += errors.length;
  }

  console.log("");
  return total === 0;
}
