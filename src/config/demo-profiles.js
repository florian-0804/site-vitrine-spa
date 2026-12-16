/**
 * Identités FICTIVES utilisées par les démos publiques de chaque métier
 * (celles affichées dans la section « Démos » de votre vitrine).
 *
 * Activées par la variable VITE_DEMO_PROFIL=true (sur Netlify), et automatiquement
 * avec `npm run dev:<métier>`. Elles remplacent l'identité de client.js.
 */
const fakeLegal = (director) => ({
  form: "Entreprise fictive (démonstration)",
  capital: "",
  siret: "000 000 000 00000",
  vat: "",
  director,
  host: { name: "Netlify, Inc.", address: "101 2nd Street, San Francisco, CA 94105, États-Unis", phone: "", email: "support@netlify.com" },
});

const noSocial = { facebook: "", instagram: "", linkedin: "" };

export const demoProfiles = {
  artisan: {
    company: {
      name: "Martin Plomberie",
      phone: "05 00 00 00 01",
      mail: "contact@exemple.fr",
      slogan: "Votre plombier de confiance.",
      description: "Plomberie, chauffage et salle de bain à Montauban et alentours.",
    },
    address: { street: "12 avenue de l'Exemple", zip: "82000", city: "Montauban" },
    coordinates: { latitude: 44.0176, longitude: 1.355 },
    social: noSocial,
    legal: fakeLegal("Paul Martin"),
  },
  coiffeur: {
    company: {
      name: "Atelier Lila Coiffure",
      phone: "05 00 00 00 02",
      mail: "contact@exemple.fr",
      slogan: "Votre style, notre passion.",
      description: "Salon de coiffure mixte à Moissac : coupe, couleur, soins et barbe.",
    },
    address: { street: "3 place de l'Exemple", zip: "82200", city: "Moissac" },
    coordinates: { latitude: 44.1053, longitude: 1.0849 },
    social: noSocial,
    legal: fakeLegal("Lila Bernard"),
  },
  restaurant: {
    company: {
      name: "Le Comptoir des Saisons",
      phone: "05 00 00 00 03",
      mail: "contact@exemple.fr",
      slogan: "Une cuisine sincère, faite maison.",
      description: "Restaurant de cuisine maison et de saison à Toulouse.",
    },
    address: { street: "8 rue de l'Exemple", zip: "31000", city: "Toulouse" },
    coordinates: { latitude: 43.6045, longitude: 1.444 },
    social: noSocial,
    legal: fakeLegal("Julien Roux"),
  },
  psychologue: {
    company: {
      name: "Cabinet Claire Moreau",
      phone: "05 00 00 00 04",
      mail: "contact@exemple.fr",
      slogan: "Un espace d'écoute pour avancer à votre rythme.",
      description: "Psychologue clinicienne à Castelsarrasin : adultes, adolescents, couples.",
    },
    practitioner: { name: "Claire Moreau" },
    address: { street: "5 boulevard de l'Exemple", zip: "82100", city: "Castelsarrasin" },
    coordinates: { latitude: 44.0398, longitude: 1.1072 },
    social: noSocial,
    legal: { ...fakeLegal("Claire Moreau"), registrationNumber: "00 00 00000 0 (démo)" },
  },
  web: {
    company: {
      name: "Florian Leclercq",
      tagline: "Création de sites web",
      phone: "06 00 00 00 00",
      mail: "contact@exemple.fr",
      description: "Création de sites vitrines pour artisans, commerçants et indépendants.",
    },
    address: { street: "", zip: "82100", city: "Castelsarrasin" },
    coordinates: { latitude: 44.0398, longitude: 1.1072 },
    social: noSocial,
    legal: fakeLegal("Florian Leclercq"),
  },
};
