/**
 * ============================================================
 *  CLIENT « emma » — src/clients/emma/client.js
 * ============================================================
 *
 * Aperçu en local :      npm run client emma
 * En ligne (Netlify) :   branche main + variable VITE_CLIENT = emma
 *
 * Les photos de ce client se rangent dans ce dossier (src/clients/emma/)
 * et s'importent avec un chemin relatif : import photo from "./ma-photo.jpg";
 * Optimisation des photos : npm run images emma
 */

// import logoClient from "./logo_new.png";

const client = {
  preset: "psychologue", // "artisan" | "coiffeur" | "restaurant" | "psychologue"

  // Adresse définitive du site (sans "/" final). Indispensable pour Google :
  // URL canonique, sitemap.xml, aperçus de partage sur les réseaux sociaux.
  siteUrl: "https://www.cabinet-emma-van-latenstein.fr",

  // Démo envoyée à la cliente : invisible sur Google, panneau « Personnaliser » affiché.
  // À la mise en ligne définitive : demo: false
  demo: true,

  theme: {
    // Couleur principale du site (boutons, liens, accents…).
    // Laisser commenté pour garder la couleur par défaut du métier.
    // primary: "#2563EB",
    // Ambiance : "epure" (sobre) | "ludique" (vagues, formes) | "contraste" | "aurora" | "atelier"
    // background: "aurora",
  },

  company: {
    name: "Cabinet Emma Van-latenstein",
    phone: "06 00 01 02 03",
    mail: "contact@cabinet-emma-van-latenstein.fr",
    slogan: "Votre satisfaction, notre priorité.",
    description:
      "Cabinet de psychologie à Toulouse, spécialisé dans le bien-être et l'accompagnement personnalisé.",
  },

  // Logo du client (image dans src/images). Sans logo, un logo est généré automatiquement :
  // pastille aux couleurs du site avec le symbole du métier (Ψ, ciseaux, couverts…).
  //   1. décommenter l'import en haut du fichier : import logoClient from "./mon-logo.png";
  //   2. puis : logo: logoClient,
  logo: null,

  // Professions libérales (psychologue…) : nom du praticien affiché dans les textes
  practitioner: { name: "Emma Van-latenstein" },

  address: {
    // Rue facultative : laisser "" pour ne pas l'afficher (ex. entreprise à domicile)
    street: "12 Rue de l'Artisanat",
    zip: "31000",
    city: "Toulouse",
  },

  // Coordonnées GPS (clic droit sur Google Maps → copier les coordonnées)
  coordinates: {
    latitude: 43.6042,
    longitude: 1.4437,
  },

  // Laisser vide ("") pour masquer un réseau
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "",
  },

  legal: {
    form: "SAS",
    capital: "10 000 €",
    siret: "123 456 789 00012",
    vat: "FR12345678901",
    director: "Emma Van-latenstein",
    // Professions réglementées (psychologue…) : n° ADELI ou RPPS
    // registrationNumber: "75 93 1234 5",
    host: {
      name: "OVH SAS",
      address: "2 rue Kellermann, 59100 Roubaix, France",
      phone: "1007",
    },
  },

  // Surcharges libres du preset (exemples commentés)
  overrides: {
    // seo: {
    //   title: "Plombier à Paris — Entreprise Leclercq",   // ← le plus important pour Google
    //   description: "Dépannage et installation de plomberie à Paris…",
    //   schemaType: "Plumber",   // type précis : Plumber, Electrician, HairSalon, Restaurant…
    // },
    // hero: { title: ["Votre plombier", "à Paris"] },
    // sections: [...],
  },
};

export default client;
