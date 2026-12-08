/**
 * Netlify : faut-il reconstruire ce site ? (commande `ignore` de netlify.toml)
 *
 * Tous les sites clients partent de la branche main. Quand un push ne touche QUE les dossiers
 * d'autres clients (src/clients/autre-client/…), inutile de reconstruire ce site : on économise
 * les minutes de build gratuites de Netlify.
 *
 * Code de sortie : 0 = ne pas construire, 1 = construire (dans le doute, on construit toujours).
 */
import process from "node:process";
import { execSync } from "node:child_process";

const BUILD = 1;
const SKIP = 0;

const { CACHED_COMMIT_REF: before, COMMIT_REF: after, VITE_CLIENT: client = "" } = process.env;

try {
  if (!before || !after || before === after) process.exit(BUILD);

  const changed = execSync(`git diff --name-only ${before} ${after}`, { encoding: "utf8" })
    .split("\n")
    .map((file) => file.trim())
    .filter(Boolean);

  const mine = client ? `src/clients/${client}/` : null;
  const onlyOtherClients =
    changed.length > 0 && changed.every((file) => file.startsWith("src/clients/") && !(mine && file.startsWith(mine)));

  if (onlyOtherClients) {
    console.log(`Seuls d'autres clients ont changé : pas de reconstruction${client ? ` pour « ${client} »` : ""}.`);
    process.exit(SKIP);
  }
} catch {
  // Historique indisponible, commit inconnu… : on construit.
}
process.exit(BUILD);
