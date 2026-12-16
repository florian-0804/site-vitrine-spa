/**
 * Lien entre les démos publiques et votre vitrine.
 *
 * Bouton « Ça me plaît, je me lance » du panneau « Personnaliser » : il ouvre le questionnaire
 * de votre vitrine, déjà rempli avec le métier de la démo, le nom tapé, la couleur et l'ambiance.
 * À changer si l'adresse de votre vitrine change (ou variable Netlify VITE_QUESTIONNAIRE_URL).
 */
export const QUESTIONNAIRE_URL =
  import.meta.env.VITE_QUESTIONNAIRE_URL || "https://www.leclercq-creation-web.fr/questionnaire";
