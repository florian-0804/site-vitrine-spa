/**
 * Questions du questionnaire client (page /questionnaire, activée par `questionnaire.enabled`).
 *
 * Types de champ : text, email, tel, url, textarea, select,
 *   choice (choix unique en pastilles), multi (choix multiples), color, ambiance.
 * `when(réponses)` : n'affiche la question que si la fonction renvoie true
 *   (ex. questions propres au métier choisi).
 * `client` : où ranger la réponse dans le bloc « client.js » envoyé par mail.
 */

const isMetier = (...metiers) => (answers) => metiers.includes(answers.metier);
const isSociete = (answers) => ["eurl", "sarl", "sas"].includes(answers.formeJuridique);

export const METIERS = [
  { value: "artisan", label: "Artisan / BTP" },
  { value: "coiffeur", label: "Coiffure / beauté" },
  { value: "restaurant", label: "Restaurant / café" },
  { value: "psychologue", label: "Psychologue / santé" },
  { value: "autre", label: "Autre activité" },
];

export const questionnaireSteps = [
  {
    id: "metier",
    title: "Votre métier",
    intro: "Le site sera adapté à votre activité : sections, textes et formulaire de contact.",
    fields: [
      { name: "metier", type: "choice", label: "Votre activité", required: true, options: METIERS },
      {
        name: "metierAutre",
        type: "text",
        label: "Précisez votre activité",
        placeholder: "Ex. photographe, ostéopathe, boulangerie…",
        required: true,
        when: isMetier("autre"),
      },
      {
        name: "specialite",
        type: "text",
        label: "Votre spécialité en quelques mots",
        placeholder: "Ex. plombier-chauffagiste, salon mixte, bistrot de saison, thérapies TCC…",
      },
    ],
  },
  {
    id: "identite",
    title: "Vous et votre entreprise",
    intro: "Ces informations apparaîtront sur le site (en-tête, contact, pied de page).",
    fields: [
      { name: "entreprise", type: "text", label: "Nom de l'entreprise / du cabinet", required: true, autoComplete: "organization" },
      { name: "contactNom", type: "text", label: "Votre prénom et nom", required: true, autoComplete: "name" },
      { name: "telephone", type: "tel", label: "Téléphone affiché sur le site", required: true, autoComplete: "tel", half: true },
      { name: "email", type: "email", label: "E-mail de contact", required: true, autoComplete: "email", half: true },
      { name: "adresse", type: "text", label: "Adresse (rue)", placeholder: "Laissez vide si vous ne souhaitez pas l'afficher", autoComplete: "street-address" },
      { name: "codePostal", type: "text", label: "Code postal", required: true, autoComplete: "postal-code", half: true },
      { name: "ville", type: "text", label: "Ville", required: true, autoComplete: "address-level2", half: true },
      { name: "siteActuel", type: "url", label: "Site internet actuel (si vous en avez un)", placeholder: "https://…" },
      { name: "facebook", type: "url", label: "Page Facebook", placeholder: "https://facebook.com/…", half: true },
      { name: "instagram", type: "url", label: "Compte Instagram", placeholder: "https://instagram.com/…", half: true },
    ],
  },
  {
    id: "activite",
    title: "Votre activité",
    intro: "Écrivez comme vous parlez : je reformule et je mets en forme.",
    fields: [
      {
        name: "presentation",
        type: "textarea",
        label: "Présentez votre activité",
        help: "Votre parcours, ce qui vous différencie, ce que vos clients apprécient.",
        required: true,
        rows: 5,
      },
      {
        name: "services",
        type: "textarea",
        label: "Vos prestations principales",
        help: "Une par ligne, avec une courte description si vous le souhaitez.",
        required: true,
        rows: 5,
      },

      // Artisan
      { name: "zone", type: "text", label: "Zone d'intervention", placeholder: "Ex. 30 km autour de Montauban", when: isMetier("artisan") },
      { name: "certifications", type: "text", label: "Labels, certifications, assurances", placeholder: "RGE, Qualibat, garantie décennale…", when: isMetier("artisan") },
      {
        name: "devisGratuit",
        type: "choice",
        label: "Proposez-vous des devis gratuits ?",
        options: [{ value: "oui", label: "Oui" }, { value: "non", label: "Non" }],
        when: isMetier("artisan"),
      },

      // Coiffure / beauté
      {
        name: "clientele",
        type: "multi",
        label: "Votre clientèle",
        options: ["Femmes", "Hommes", "Enfants", "Barbe", "Mariages"].map((v) => ({ value: v, label: v })),
        when: isMetier("coiffeur"),
      },

      // Restaurant
      { name: "cuisine", type: "text", label: "Type de cuisine", placeholder: "Ex. cuisine maison et de saison, italienne…", when: isMetier("restaurant") },
      { name: "couverts", type: "text", label: "Nombre de couverts", placeholder: "Ex. 40 en salle + 20 en terrasse", when: isMetier("restaurant") },
      {
        name: "formules",
        type: "multi",
        label: "Vous proposez",
        options: ["Sur place", "À emporter", "Livraison", "Terrasse", "Privatisation"].map((v) => ({ value: v, label: v })),
        when: isMetier("restaurant"),
      },

      // Psychologue / santé
      { name: "praticien", type: "text", label: "Nom du praticien affiché sur le site", when: isMetier("psychologue") },
      { name: "numeroPro", type: "text", label: "N° ADELI / RPPS", required: true, when: isMetier("psychologue") },
      {
        name: "publics",
        type: "multi",
        label: "Publics accueillis",
        options: ["Adultes", "Adolescents", "Enfants", "Couples", "Familles", "Visio"].map((v) => ({ value: v, label: v })),
        when: isMetier("psychologue"),
      },
      { name: "approches", type: "text", label: "Approches et formations", placeholder: "Ex. TCC, thérapie systémique, EMDR…", when: isMetier("psychologue") },
      {
        name: "monSoutienPsy",
        type: "choice",
        label: "Êtes-vous conventionné(e) « Mon soutien psy » ?",
        options: [{ value: "oui", label: "Oui" }, { value: "non", label: "Non" }],
        when: isMetier("psychologue"),
      },

      {
        name: "reservation",
        type: "url",
        label: "Lien de réservation en ligne (si vous en avez un)",
        placeholder: "Doctolib, Planity, TheFork…",
        when: isMetier("coiffeur", "restaurant", "psychologue", "autre"),
      },
      {
        name: "horaires",
        type: "textarea",
        label: "Vos horaires",
        placeholder: "Ex. Lun–Ven 9h–12h / 14h–19h, Sam 9h–12h",
        rows: 3,
      },
      {
        name: "tarifs",
        type: "textarea",
        label: "Vos tarifs à afficher (facultatif)",
        help: "Vous pouvez aussi les mettre dans votre dossier de documents (étape 5).",
        rows: 3,
      },
    ],
  },
  {
    id: "style",
    title: "Le style de votre site",
    intro: "Pas d'inquiétude : tout pourra être ajusté sur la démo de votre site.",
    fields: [
      { name: "couleur", type: "color", label: "Couleur principale" },
      { name: "ambiance", type: "ambiance", label: "Ambiance du fond" },
      {
        name: "logo",
        type: "choice",
        label: "Votre logo",
        required: true,
        options: [
          { value: "oui", label: "J'ai déjà un logo" },
          { value: "genere", label: "Pas de logo : utilisez un logo simple à mes couleurs" },
          { value: "creer", label: "J'aimerais en faire créer un" },
        ],
      },
      {
        name: "inspirations",
        type: "textarea",
        label: "Des sites que vous aimez ? (facultatif)",
        help: "Collez les liens et dites ce qui vous plaît : couleurs, ambiance, présentation…",
        rows: 3,
      },
    ],
  },
  {
    id: "photos",
    title: "Photos et documents",
    intro:
      "Déposez vos fichiers dans un dossier partagé (Google Drive, Dropbox, WeTransfer…) et collez le lien ci-dessous : logo, photos de vos locaux, de votre équipe ou de vos réalisations, portrait, carte ou menu, plaquette…",
    fields: [
      { name: "dossier", type: "url", label: "Lien vers votre dossier", placeholder: "https://drive.google.com/…" },
      {
        name: "photosStatut",
        type: "choice",
        label: "Vos photos",
        required: true,
        options: [
          { value: "fournies", label: "J'ai mes photos (dans le dossier)" },
          { value: "plus-tard", label: "Je les envoie plus tard" },
          { value: "banque", label: "Je n'en ai pas : proposez-moi des photos libres de droits" },
        ],
      },
    ],
  },
  {
    id: "legal",
    title: "Informations légales",
    intro: "Obligatoires dans les mentions légales de tout site professionnel.",
    fields: [
      {
        name: "formeJuridique",
        type: "select",
        label: "Forme juridique",
        required: true,
        options: [
          { value: "micro", label: "Micro-entreprise / entreprise individuelle" },
          { value: "liberal", label: "Profession libérale (EI)" },
          { value: "eurl", label: "EURL" },
          { value: "sarl", label: "SARL" },
          { value: "sas", label: "SAS / SASU" },
          { value: "association", label: "Association" },
          { value: "autre", label: "Autre" },
        ],
      },
      { name: "siret", type: "text", label: "N° SIRET", required: true, placeholder: "14 chiffres", half: true },
      { name: "tva", type: "text", label: "N° de TVA intracommunautaire", placeholder: "Si vous en avez un", half: true },
      { name: "capital", type: "text", label: "Capital social", placeholder: "Ex. 1 000 €", when: isSociete },
      {
        name: "domaine",
        type: "choice",
        label: "Nom de domaine (adresse du site)",
        required: true,
        options: [
          { value: "existant", label: "J'en ai déjà un" },
          { value: "a-creer", label: "Je n'en ai pas encore" },
        ],
      },
      { name: "domaineNom", type: "text", label: "Nom de domaine actuel ou souhaité", placeholder: "Ex. mon-entreprise.fr" },
      { name: "remarques", type: "textarea", label: "Une précision, une question ?", rows: 3 },
    ],
  },
];
