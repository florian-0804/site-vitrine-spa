/**
 * Preset WEB : vitrine d'un créateur de sites (votre propre site).
 * Sections spécifiques : démos par métier, méthode en étapes, offre « à partir de »,
 * et page /questionnaire pour recueillir les informations des futurs clients.
 */
import { PiLightningFill, PiMagnifyingGlassBold, PiShieldCheckFill, PiHandshakeFill } from "react-icons/pi";

import photoFond from "../../images/web-fond.jpg";
import apercuDemos from "../../images/web-demos.jpg";
import demoArtisan from "../../images/demo-artisan.jpg";
import demoCoiffeur from "../../images/demo-coiffeur.jpg";
import demoRestaurant from "../../images/demo-restaurant.jpg";
import demoPsychologue from "../../images/demo-psychologue.jpg";
import photoProvisoire from "../../images/placeholder.svg";

const QUESTIONNAIRE = "/questionnaire";

export default function webPreset(client) {
  const { company, address } = client;
  const fullName = [company.name, company.tagline].filter(Boolean).join(" — ");

  // Tarifs du client (client.js → tarifs) ; « sur devis » tant qu'ils ne sont pas renseignés
  const tarifs = client.tarifs ?? {};
  const prixSite = tarifs.site || "690 €";
  const prixMensuel = tarifs.maintenanceMensuelle || "sur devis";
  const parMois = tarifs.maintenanceMensuelle ? " par mois" : "";
  // « moins d'1 € par jour » calculé à partir du prix mensuel (seulement si c'est vrai)
  const mensuel = parseFloat(String(tarifs.maintenanceMensuelle ?? "").replace(",", "."));
  const parJour = mensuel > 0 && mensuel / 30 < 1 ? "Soit moins d'1 € par jour. " : "";
  const prixUnite = tarifs.modification ? `${tarifs.modification} la modification` : "sur devis";

  return {
    logoMark: { text: "FL" },

    // Bleu encre : sobre, élégant, très lisible
    theme: { primary: "#1F3A5F", background: "ludique" },

    seo: {
      schemaType: "ProfessionalService",
      title: `Création de site internet à ${address.city} — ${fullName}`,
      description: `Création de sites vitrines pour artisans, commerçants et indépendants à ${address.city} et dans le Tarn-et-Garonne. Rapides, adaptés au mobile et visibles sur Google. À partir de ${prixSite}.`,
    },

    cta: {
      callLabel: "Appeler",
      contactLabel: "Questionnaire",
      contactHref: QUESTIONNAIRE,
    },

    navLinks: [{ label: "Questionnaire", path: QUESTIONNAIRE }],

    sections: [
      { id: "hero", label: "Accueil", enabled: true },
      // Qui je suis avant les démos et le tarif : le visiteur fait connaissance avant de voir les prix
      { id: "about", label: "À propos", enabled: true },
      { id: "demos", label: "Démos", enabled: true },
      { id: "guarantees", label: "Points forts", enabled: true },
      { id: "steps", label: "Méthode", enabled: true },
      { id: "offer", label: "Tarif", enabled: true },
      { id: "zone", label: "Zone", enabled: true },
      { id: "faq", label: "FAQ", enabled: true },
      { id: "contact", label: "Contact", enabled: true },
    ],

    hero: {
      backgroundImage: photoFond,
      badge: `${address.city} • Tarn-et-Garonne • Partout en France`,
      title: ["Un site professionnel,", "sans prise de tête."],
      description:
        `Je crée des sites vitrines modernes pour les artisans, commerçants et indépendants : rapides, adaptés au mobile et pensés pour être trouvés sur Google. À partir de ${prixSite}.`,
      primaryButton: { label: "Voir les démos", target: "demos" },
      secondaryButton: { label: "Remplir le questionnaire", href: QUESTIONNAIRE },
      image: apercuDemos,
      imageAlt: "Aperçu de sites réalisés pour plusieurs métiers",
      imageCaption: "Un site adapté à chaque métier",
    },

    demos: {
      title: "Des démos à essayer",
      description:
        "Chaque métier a ses besoins : devis et zone d'intervention pour un artisan, tarifs et réservation pour un salon, carte pour un restaurant… Ouvrez une démo et naviguez comme un de vos clients.",
      tip: "Sur chaque démo, cliquez sur « Personnaliser » pour essayer vos couleurs.",
      // Adresses des démos en ligne (sites Netlify, voir README > « Démos publiques »)
      items: [
        {
          id: "artisan",
          title: "Artisan",
          subtitle: "Plombier, électricien, menuisier…",
          image: demoArtisan,
          url: "https://fl-demo-artisan.netlify.app",
          highlights: ["Devis gratuit", "Zone d'intervention", "Réalisations"],
        },
        {
          id: "coiffeur",
          title: "Coiffure & beauté",
          subtitle: "Salon, barbier, institut…",
          image: demoCoiffeur,
          url: "https://fl-demo-coiffeur.netlify.app",
          highlights: ["Tarifs", "Ouvert maintenant", "Galerie"],
        },
        {
          id: "restaurant",
          title: "Restaurant",
          subtitle: "Bistrot, brasserie, café…",
          image: demoRestaurant,
          url: "https://fl-demo-restaurant.netlify.app",
          highlights: ["La carte", "Réservation", "Itinéraire"],
        },
        {
          id: "psychologue",
          title: "Santé & bien-être",
          subtitle: "Psychologue, thérapeute…",
          image: demoPsychologue,
          url: "https://fl-demo-psychologue.netlify.app",
          highlights: ["Prise de rendez-vous", "Tarifs", "Confidentialité"],
        },
      ],
    },

    guarantees: {
      title: "Ce qui fait la différence",
      description: "La même solution, éprouvée, pour chaque site — y compris celui que vous êtes en train de visiter.",
      items: [
        {
          id: "rapide",
          icon: PiLightningFill,
          title: "Rapide, même sur mobile",
          description: "Votre site s'affiche en un instant, même avec une connexion moyenne : vos visiteurs ne repartent pas avant d'avoir découvert votre activité.",
        },
        {
          id: "google",
          icon: PiMagnifyingGlassBold,
          title: "Facile à trouver sur Google",
          description: "Votre site est préparé pour apparaître quand on cherche votre activité près de chez vous.",
        },
        {
          id: "rgpd",
          icon: PiShieldCheckFill,
          title: "En règle, sans souci",
          description: "Mentions légales et protection des données sont incluses. Et pas de bandeau cookies qui agace vos visiteurs.",
        },
        {
          id: "interlocuteur",
          icon: PiHandshakeFill,
          title: "Un seul interlocuteur",
          description: "Du premier échange à la mise en ligne, vous travaillez directement avec moi.",
        },
      ],
    },

    steps: {
      title: "Comment ça se passe",
      description: "Vous vous occupez de votre métier, je m'occupe du reste.",
      items: [
        {
          id: "questionnaire",
          title: "Le questionnaire",
          duration: "Environ 15 minutes",
          description: "Vous me présentez votre activité en ligne, à votre rythme. Vos réponses sont enregistrées au fur et à mesure.",
        },
        {
          id: "demo",
          title: "Votre démo en ligne",
          description: "Je vous envoie un lien vers votre site, à votre nom. Vous le testez sur votre téléphone et essayez vos couleurs.",
        },
        {
          id: "ajustements",
          title: "Les ajustements",
          description: "Textes, photos, couleurs : on peaufine ensemble jusqu'à ce que le site vous ressemble.",
        },
        {
          id: "en-ligne",
          title: "La mise en ligne",
          description: "Je m'occupe de l'hébergement, du nom de domaine et de la mise en ligne. Votre site est prêt à recevoir vos clients.",
        },
      ],
      cta: { label: "Commencer le questionnaire", href: QUESTIONNAIRE },
    },

    offer: {
      title: "Un tarif clair",
      description: "Une formule complète pour être visible en ligne, sans surprise.",
      plan: {
        name: "Site vitrine clé en main",
        summary: "Un site professionnel, adapté à votre métier et à vos couleurs.",
        pricePrefix: "à partir de",
        price: prixSite,
        priceNote: "Le tarif exact dépend de vos besoins : on en parle ensemble. TVA non applicable, art. 293 B du CGI.",
        features: [
          "Design adapté à votre métier et à vos couleurs",
          "Site adapté au mobile, à la tablette et à l'ordinateur",
          "Référencement Google local",
          "Formulaire de contact relié à votre boîte mail",
          "Mentions légales et RGPD",
          "Mise en place de l'hébergement",
          "Création du nom de domaine",
          "Mise en ligne",
        ],
        cta: { label: "Démarrer avec le questionnaire", href: QUESTIONNAIRE },
      },
      aside: {
        title: "Un projet particulier ?",
        text: "Réservation en ligne, plusieurs pages, galerie de réalisations… Chaque activité est différente : parlons de la vôtre.",
        cta: { label: "Me contacter →", target: "contact" },
      },

      // Après la mise en ligne : deux façons de faire vivre le site
      followUp: {
        title: "Et après la mise en ligne ?",
        description: "Votre site vous appartient, entièrement. Vous choisissez comment il vit ensuite.",
        note: "Prix nets : TVA non applicable, art. 293 B du CGI.",
        options: [
          {
            name: "Vous gérez vous-même",
            summary: "Vous êtes autonome, sans abonnement chez moi.",
            price: "0 €",
            priceSuffix: "d'abonnement",
            features: [
              "Nom de domaine et hébergement à votre nom",
              "Vous réglez directement leurs frais (un nom de domaine coûte en général 10 à 20 € par an)",
              "Je vous transmets tous les accès et les fichiers du site",
              `Un changement ponctuel ? ${prixUnite}`,
            ],
          },
          {
            name: "Je m'occupe de tout",
            badge: "Tranquillité",
            summary: "Vous n'avez plus à penser à votre site.",
            price: prixMensuel,
            priceSuffix: parMois ? "/ mois" : "",
            priceNote: `${parJour}Sans engagement, résiliable à tout moment.`,
            highlighted: true,
            features: [
              "Nom de domaine et hébergement gérés et renouvelés pour vous",
              "Petites modifications incluses : textes, photos, horaires, tarifs",
              "Mises à jour techniques et surveillance du site",
              "Un interlocuteur unique qui vous répond rapidement",
            ],
          },
        ],
      },
    },

    about: {
      title: "À propos",
      paragraphs: [
        `Je suis ${company.name}, développeur web installé à ${address.city}, dans le Tarn-et-Garonne.`,
        "Mon métier, c'est de construire des sites solides et rapides. J'ai créé cette solution pour offrir aux artisans, commerçants et indépendants un site professionnel, sans jargon et sans mauvaise surprise.",
      ],
      credentials: [
        "Développeur web de métier",
        `Basé à ${address.city} (82)`,
        "Un interlocuteur unique, du questionnaire à la mise en ligne",
      ],
      // Photo provisoire : remplacer par votre portrait (src/images/…)
      image: photoProvisoire,
      imageAlt: `Portrait de ${company.name}`,
      imageCaption: fullName,
    },

    zone: {
      type: "radius",
      radius: 50000,
      title: "Près de chez vous… et à distance",
      description: `Basé à ${address.city}, je travaille avec les professionnels du Tarn-et-Garonne et des environs (Montauban, Moissac, Valence-d'Agen…). Tout peut aussi se faire à distance, partout en France.`,
      popupTitle: fullName,
    },

    faq: {
      title: "Questions fréquentes",
      items: [
        {
          id: "technique",
          question: "Je n'y connais rien en informatique, est-ce un problème ?",
          answer:
            "Pas du tout. Vous remplissez le questionnaire, vous me transmettez vos photos, et je m'occupe de tout le reste : design, textes, mise en ligne.",
        },
        {
          id: "photos",
          question: "Je n'ai pas de belles photos, est-ce un problème ?",
          answer:
            "Non. En attendant les vôtres, j'utilise des photos libres de droits adaptées à votre activité. Quelques photos prises au téléphone, en pleine lumière, font aussi très bien l'affaire : je les recadre et les allège pour le web.",
        },
        {
          id: "logo",
          question: "Je n'ai pas de logo, comment faire ?",
          answer:
            "Pas besoin d'en avoir un : le site affiche une pastille avec vos initiales, à vos couleurs. Si vous faites créer un logo plus tard, je l'ajoute simplement.",
        },
        {
          id: "voir-avant",
          question: "Est-ce que je peux voir mon site avant sa mise en ligne ?",
          answer:
            "Oui : je vous envoie un lien vers une démo de votre site, à votre nom. Vous la consultez sur votre téléphone ou votre ordinateur, et on ajuste ensemble.",
        },
        {
          id: "delai",
          question: "Combien de temps faut-il pour avoir mon site ?",
          answer:
            "Environ une semaine une fois le questionnaire rempli et vos photos reçues. Je vous envoie d'abord une démo en ligne, on fait les ajustements ensemble, puis je mets le site en ligne.",
        },
        {
          id: "frais-apres",
          question: "Y a-t-il des frais après la mise en ligne ?",
          answer: `Deux possibilités, au choix. Soit vous gérez vous-même : le nom de domaine et l'hébergement sont à votre nom et vous réglez directement leurs frais (en général 10 à 20 € par an pour le nom de domaine), sans abonnement chez moi. Soit je m'occupe de tout (${prixMensuel}${parMois}, sans engagement) : renouvellements, mises à jour et petites modifications inclus.`,
        },
        {
          id: "proprietaire",
          question: "À qui appartiennent le site et le nom de domaine ?",
          answer:
            "À vous, entièrement. Le nom de domaine est enregistré à votre nom et le site vous appartient : si un jour vous changez de prestataire, vous repartez avec, sans frais de sortie.",
        },
        {
          id: "modifier",
          question: "Pourrai-je modifier mon site moi-même ?",
          answer: `Le site n'a volontairement pas d'espace d'administration : c'est ce qui le rend rapide et sans failles de sécurité à surveiller, contrairement à un WordPress. Pour un changement, il suffit de m'envoyer un message : c'est inclus dans la formule « Je m'occupe de tout », ou ${prixUnite} sans abonnement.`,
        },
        {
          id: "google",
          question: "Mon site sera-t-il visible sur Google ?",
          answer:
            "Le site est optimisé pour le référencement local (titres, descriptions, fiche entreprise, plan du site) et je vous aide à le déclarer auprès de Google. Le classement dépend aussi de la concurrence dans votre secteur : personne ne peut honnêtement garantir une première place.",
        },
        {
          id: "mobile",
          question: "Mon site fonctionnera-t-il sur téléphone ?",
          answer: "Oui, il est conçu d'abord pour le mobile, avec un bouton d'appel toujours accessible.",
        },
        {
          id: "rgpd",
          question: "Et le RGPD ?",
          answer:
            "Mentions légales, politique de confidentialité et formulaire avec consentement sont inclus. Le site n'utilise pas de cookies de suivi : pas besoin de bandeau cookies.",
        },
      ],
    },

    contact: {
      title: "Parlons de votre projet",
      description: "Une question avant de vous lancer ? Écrivez-moi, je vous réponds rapidement.",
      emailSubject: "Nouvelle demande de site",
      fields: [
        { name: "name", type: "text", label: "Votre nom", placeholder: "Prénom Nom", required: true, autoComplete: "name" },
        { name: "email", type: "email", label: "E-mail", placeholder: "vous@exemple.fr", required: true, autoComplete: "email" },
        { name: "phone", type: "tel", label: "Téléphone", placeholder: "06 00 00 00 00", required: false, autoComplete: "tel" },
        { name: "activite", type: "text", label: "Votre activité", placeholder: "Ex. plombier à Moissac", required: false },
        { name: "message", type: "textarea", label: "Votre message", placeholder: "Parlez-moi de votre projet…", required: true, rows: 4 },
      ],
      submitButton: { label: "Envoyer" },
      feedback: { success: "Merci, votre message est bien parti ! Je reviens vers vous rapidement." },
    },

    questionnaire: {
      enabled: true,
      path: QUESTIONNAIRE,
      title: "Préparons votre site",
      intro: "Environ 15 minutes pour me donner tout ce qu'il faut. Vos réponses sont enregistrées au fur et à mesure : vous pouvez faire une pause et revenir plus tard.",
      consentLabel:
        "J'accepte que ces informations soient utilisées pour préparer mon site et me recontacter, conformément à la politique de confidentialité.",
      successTitle: "Merci, c'est bien reçu !",
      successText:
        "J'ai toutes vos réponses. Je les étudie et je reviens vers vous très vite avec une première démo de votre site.",
    },

    legal: {
      dataPurpose: "la gestion des demandes envoyées via le formulaire de contact et le questionnaire",
    },

    privacyPolicy: {
      additionalSections: [
        {
          id: "questionnaire",
          title: "Questionnaire client",
          content:
            "Les informations saisies dans le questionnaire servent uniquement à préparer votre site. Pendant que vous le remplissez, elles sont enregistrées dans votre navigateur (stockage local) pour vous permettre de reprendre plus tard ; elles en sont effacées après l'envoi ou en cliquant sur « Tout effacer ».",
        },
      ],
    },
  };
}
