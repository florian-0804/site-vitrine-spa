/**
 * ============================================================
 *  CLIENT « florian » — src/clients/florian/client.js
 * ============================================================
 *
 * Aperçu en local :      npm run client florian
 * En ligne (Netlify) :   branche main + variable VITE_CLIENT = florian
 *
 * Les photos de ce client se rangent dans ce dossier (src/clients/florian/)
 * et s'importent avec un chemin relatif : import photo from "./ma-photo.jpg";
 * Optimisation des photos : npm run images florian
 */

// Logo « fenêtre de navigateur » (icône seule ; version avec le nom : logo-complet.svg)
import logoClient from "./logo.svg";
import portrait from "./portrait.jpg";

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
    phone: "06 71 52 56 77",
    mail: "contact@leclercq-creation-web.fr", // ← À COMPLÉTER (adresse qui fonctionne)
    slogan: "Un site professionnel, sans prise de tête.",
    description:
      "Création de sites vitrines pour artisans, commerçants et indépendants à Castelsarrasin et dans le Tarn-et-Garonne.",
  },

  // Vos tarifs : repris dans la section « Tarif », la FAQ et la description Google
  tarifs: {
    site: "690 €", // prix « à partir de » du site vitrine
    maintenanceMensuelle: "25 €", // formule « Je m'occupe de tout », par mois, sans engagement
    modification: "30 €", // une modification ponctuelle, sans abonnement
  },

  // Votre logo (SVG affiché tel quel, aussi utilisé comme icône d'onglet). null = pastille « FL » générée
  logo: logoClient,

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
    form: "Entrepreneur individuel (micro-entreprise)",
    capital: "",
    siret: "884 360 140 00013",
    vat: "",
    director: "Florian Leclercq",
    // Adresse complète, affichée uniquement dans les mentions légales et la politique de confidentialité
    // (ailleurs, le site n'affiche que le code postal et la ville)
    address: { street: "473 chemin des Ramiers", zip: "82100", city: "Castelsarrasin" },
    host: {
      name: "Netlify, Inc.",
      address: "101 2nd Street, San Francisco, CA 94105, États-Unis",
      // Netlify ne publie pas de numéro de téléphone : contact par e-mail
      email: "support@netlify.com",
      phone: "",
    },
  },

  overrides: {
    // Votre portrait dans la section « À propos »
    about: { image: portrait },
  },
};

export default client;
