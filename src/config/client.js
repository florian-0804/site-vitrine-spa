/**
 * ============================================================
 *  FICHIER CLIENT — c'est le seul fichier à modifier
 *  pour livrer un nouveau site.
 * ============================================================
 *
 * 1. Choisissez le métier dans `preset` : "artisan" | "coiffeur" | "restaurant" | "psychologue"
 *    (ou "web" : vitrine d'un créateur de sites, avec démos et questionnaire client)
 *    → il fournit les sections, textes, champs de formulaire et FAQ par défaut.
 * 2. Renseignez l'identité du client ci-dessous.
 * 3. Surchargez n'importe quelle partie du preset dans `overrides`
 *    (les objets sont fusionnés, les listes sont remplacées).
 */

// import logoClient from "../images/logo_new.png";

const client = {
  preset: "web",

  // Votre vrai site : il doit apparaître dans Google (prioritaire sur VITE_DEMO de netlify.toml)
  demo: false,

  // Mesure d'audience sans cookies (voir README) : décommenter une fois le compte créé
  // analytics: { provider: "umami", websiteId: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" },

  // Nom de domaine à acheter (OVH, Gandi…). Sur Netlify, l'adresse réelle est reprise automatiquement.
  siteUrl: "https://www.leclercq-creation-web.fr",

  theme: {
    // Bleu encre par défaut. Pour tester d'autres couleurs : bouton « Personnaliser » en local.
    // primary: "#1F3A5F",
    // background: "aurora",
  },

  company: {
    name: "Florian Leclercq",
    tagline: "Création de sites web",
    phone: "06 00 00 00 00", // ← À COMPLÉTER
    mail: "contact@leclercq-creation-web.fr", // ← À COMPLÉTER (adresse qui fonctionne)
    slogan: "Un site professionnel, sans prise de tête.",
    description:
      "Création de sites vitrines pour artisans, commerçants et indépendants à Castelsarrasin et dans le Tarn-et-Garonne.",
  },

  // Logo généré automatiquement (pastille « FL ») ; pour un logo image, voir l'import en haut du fichier
  logo: null,

  address: {
    // Rue facultative sur le site ; laisser "" pour ne pas afficher votre adresse personnelle
    street: "",
    zip: "82100",
    city: "Castelsarrasin",
  },

  coordinates: {
    latitude: 44.0398,
    longitude: 1.1072,
  },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "", // ← votre profil LinkedIn, si vous le souhaitez
  },

  legal: {
    form: "Entrepreneur individuel (micro-entreprise)", // ← À VÉRIFIER
    capital: "",
    siret: "À COMPLÉTER",
    vat: "",
    director: "Florian Leclercq",
    host: {
      name: "Netlify, Inc.",
      address: "512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis",
      phone: "",
    },
  },

  overrides: {},
};

export default client;
