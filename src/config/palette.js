/** Couleurs et ambiances proposées au client (panneau « Personnaliser » et questionnaire). */
export const COLORS = [
  { name: "Bleu", value: "#2563EB" },
  { name: "Bleu nuit", value: "#1E3A8A" },
  { name: "Sarcelle", value: "#0F766E" },
  { name: "Vert sauge", value: "#4F7F6B" },
  { name: "Vert forêt", value: "#166534" },
  { name: "Prune", value: "#9D3D6B" },
  { name: "Violet", value: "#6D28D9" },
  { name: "Framboise", value: "#BE123C" },
  { name: "Terracotta", value: "#B4462B" },
  { name: "Ocre", value: "#A16207" },
  { name: "Taupe", value: "#78665A" },
  { name: "Ardoise", value: "#334155" },
];

/**
 * Ambiances du site (theme.background). Chacune change le fond, les cartes, les séparations
 * entre sections et parfois la typographie (styles dans index.css, section « Ambiances »).
 * Épuré et Ludique sont les deux choix mis en avant.
 */
export const AMBIANCES = [
  { value: "epure", label: "Épuré", description: "Sobre et rassurant", badge: "Valeur sûre" },
  { value: "ludique", label: "Ludique", description: "Vagues, motifs, formes arrondies", badge: "Effet whaou" },
  { value: "contraste", label: "Contraste", description: "Sections sombres, plus affirmé" },
  { value: "aurora", label: "Aurora", description: "Dégradés de couleur, verre dépoli" },
  { value: "atelier", label: "Atelier", description: "Papier crème, encre, esprit rétro" },
];

/** Anciens noms (avant décembre 2026) → nouvelles ambiances. */
const ANCIENS_NOMS = { doux: "epure", papier: "atelier" };

/** Nom d'ambiance valide (accepte les anciens noms ; Épuré par défaut). */
export function normalizeAmbiance(value) {
  const name = ANCIENS_NOMS[value] ?? value;
  return AMBIANCES.some((a) => a.value === name) ? name : "epure";
}
