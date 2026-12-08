/**
 * Preset ARTISAN (plombier, électricien, peintre, menuisier…)
 * Mise en avant : devis gratuit, intervention rapide, zone d'intervention.
 */
import { PiWrenchFill, PiBathtubFill, PiToolboxFill } from "react-icons/pi";
import { TbAirConditioning } from "react-icons/tb";
import { FaShieldAlt, FaClock, FaHandshake, FaStar } from "react-icons/fa";

import entrepot from "../../images/entrepot.jpg";
import plombier from "../../images/plombier.jpg";
import plombier2 from "../../images/plombier2.jpg";
import plombier3 from "../../images/plombier3.jpg";
import plombier4 from "../../images/plombier4.jpg";
import artisanSalleDeBain from "../../images/artisan-salle-de-bain.jpg";

export default function artisanPreset(client) {
  const { company, address } = client;

  return {
    theme: { background: "ludique" }, // vagues et formes arrondies : moderne et accueillant

    // Symbole du logo généré (si le client n'a pas de logo)
    logoMark: { icon: PiToolboxFill },

    seo: {
      // Type d'entreprise pour Google (schema.org) : Plumber, Electrician, HousePainter,
      // RoofingContractor, Locksmith, GeneralContractor… ou générique :
      schemaType: "HomeAndConstructionBusiness",
      title: `${company.name} — Artisan à ${address.city} | Devis gratuit`,
    },

    cta: { contactLabel: "Devis gratuit" },

    sections: [
      { id: "hero", label: "Accueil", enabled: true },
      { id: "about", label: "À propos", enabled: true },
      { id: "services", label: "Services", enabled: true },
      { id: "portfolio", label: "Réalisations", enabled: true },
      { id: "guarantees", label: "Garanties", enabled: true },
      { id: "testimonials", label: "Avis", enabled: true },
      { id: "zone", label: "Zone", enabled: true },
      { id: "faq", label: "FAQ", enabled: true },
      { id: "contact", label: "Contact", enabled: true },
    ],

    hero: {
      backgroundImage: plombier,
      badge: "✔ Intervention rapide • Devis gratuit",
      title: ["L'expertise artisanale,", "version moderne."],
      description:
        "Plomberie, rénovation et installation avec un niveau de finition irréprochable. Intervention fiable, rapide et transparente.",
      primaryButton: { label: "Demander un devis", target: "contact" },
      secondaryButton: { label: "Voir nos services", target: "services" },
      image: plombier2,
      imageAlt: "Artisan en intervention",
      imageCaption: `+10 ans d'expérience • ${address.city} et alentours`,
    },

    about: {
      title: "À propos",
      paragraphs: [
        `${company.name} met son savoir-faire au service de votre confort. Dépannage, entretien ou installation, nous intervenons rapidement et avec le souci du travail bien fait.`,
        "Notre équipe met un point d'honneur à expliquer chaque étape de son travail et à proposer des solutions durables, adaptées à chaque situation. Nous aimons le travail bien fait et les relations de confiance — c'est ce qui fait notre réputation.",
      ],
      image: entrepot,
      imageAlt: "Notre atelier",
      imageCaption: "Expertise et fiabilité depuis 10 ans",
    },

    // Pages par service : une page dédiée par prestation (/services/...), utile pour le référencement local.
    // Pour un site simple sur une seule page, dans client.js : overrides: { servicePages: { enabled: false } }
    servicePages: { enabled: true, basePath: "/services" },

    services: {
      title: "Nos services",
      items: [
        {
          id: "plomberie",
          title: "Plomberie",
          description: "Installation et réparation de plomberie pour votre maison ou entreprise.",
          icon: PiWrenchFill,
          // Contenu de la page dédiée. Les prix sont des exemples : à adapter avec le client.
          page: {
            slug: "depannage-plomberie",
            title: `Plombier à ${address.city} : dépannage et installation`,
            seoTitle: `Plombier à ${address.city} — Dépannage et installation | ${company.name}`,
            seoDescription: `Fuite, canalisation bouchée, chauffe-eau en panne : ${company.name}, votre plombier à ${address.city}, intervient rapidement. Devis gratuit.`,
            intro: `Une fuite, une canalisation bouchée ou un chauffe-eau qui ne chauffe plus ? Nous intervenons rapidement à ${address.city} et dans les communes voisines, avec un diagnostic clair et un prix annoncé avant les travaux.`,
            highlights: ["Devis gratuit", "Intervention rapide", "Prix annoncé avant travaux", `${address.city} et 20 km`],
            image: plombier4,
            imageAlt: "Plombier en intervention sous un évier",
            offers: {
              title: "Nos prestations",
              items: [
                { title: "Recherche et réparation de fuites", description: "Localisation de la fuite, réparation durable et contrôle de l'installation." },
                { title: "Débouchage de canalisations", description: "Évier, douche, WC ou évacuation : débouchage et conseils pour éviter que cela recommence." },
                { title: "Chauffe-eau et ballon", description: "Remplacement, détartrage et mise en service de votre chauffe-eau électrique ou thermodynamique." },
                { title: "Installation sanitaire", description: "Pose de WC, lavabo, évier, robinetterie et raccordements neufs ou en rénovation." },
              ],
            },
            steps: {
              items: [
                { title: "Vous nous appelez", description: "Vous décrivez le problème, nous vous donnons un créneau rapidement." },
                { title: "Diagnostic sur place", description: "Nous identifions la cause et vous expliquons les solutions possibles." },
                { title: "Devis clair", description: "Le prix est annoncé et validé avec vous avant toute intervention." },
                { title: "Intervention soignée", description: "Travaux réalisés proprement, chantier nettoyé, installation vérifiée." },
              ],
            },
            pricing: {
              title: "Tarifs indicatifs",
              items: [
                { id: "debouchage", name: "Débouchage simple", price: "dès 90 €" },
                { id: "chauffe-eau", name: "Remplacement de chauffe-eau (pose comprise)", price: "dès 650 €" },
                { id: "fuite", name: "Recherche de fuite", price: "sur devis" },
              ],
              note: "Prix TTC donnés à titre indicatif. Le tarif exact est fixé après diagnostic, avant les travaux.",
            },
            faq: [
              { id: "urgence", question: "Intervenez-vous en urgence ?", answer: `Oui, nous faisons notre possible pour intervenir le jour même à ${address.city} et dans les environs. Appelez-nous directement pour connaître le délai.` },
              { id: "devis", question: "Le devis est-il gratuit ?", answer: "Oui, le devis est gratuit et sans engagement. Vous connaissez le prix avant que nous commencions." },
              { id: "pros", question: "Travaillez-vous pour les professionnels ?", answer: "Oui, nous intervenons aussi pour les commerces, bureaux et locations saisonnières." },
            ],
            ctaTitle: "Un problème de plomberie ? Parlons-en.",
          },
        },
        {
          id: "salle-de-bain",
          title: "Salle de bain",
          description: "Création et rénovation complète avec finitions haut de gamme.",
          icon: PiBathtubFill,
          page: {
            slug: "renovation-salle-de-bain",
            title: `Rénovation de salle de bain à ${address.city}`,
            seoTitle: `Rénovation de salle de bain à ${address.city} | ${company.name}`,
            seoDescription: `Douche à l'italienne, remplacement de baignoire, rénovation complète : ${company.name} rénove votre salle de bain à ${address.city}. Devis gratuit.`,
            intro: "Douche à l'italienne, remplacement de baignoire ou rénovation complète : nous concevons avec vous une salle de bain pratique et durable, et nous gérons le chantier de A à Z.",
            highlights: ["Devis gratuit", "Un seul interlocuteur", "Finitions soignées", `${address.city} et 20 km`],
            image: artisanSalleDeBain,
            imageAlt: "Salle de bain rénovée avec douche à l'italienne",
            offers: {
              title: "Nos prestations",
              items: [
                { title: "Douche à l'italienne", description: "Douche de plain-pied, étanchéité soignée, carrelage et paroi vitrée." },
                { title: "Baignoire remplacée par une douche", description: "Une transformation rapide pour gagner en confort et en sécurité." },
                { title: "Rénovation complète", description: "Plomberie, carrelage, meubles et éclairage : un seul interlocuteur pour tout le chantier." },
                { title: "Salle de bain accessible", description: "Aménagements adaptés aux personnes âgées ou à mobilité réduite : barres d'appui, siège de douche, accès sans marche." },
              ],
            },
            steps: {
              items: [
                { title: "Visite et conseils", description: "Nous venons voir la pièce et écoutons vos envies et votre budget." },
                { title: "Devis détaillé", description: "Matériaux, travaux et délais : tout est écrit noir sur blanc." },
                { title: "Travaux", description: "Un chantier organisé, propre, avec un planning respecté." },
                { title: "Réception", description: "Nous vérifions tout avec vous avant de vous remettre les clés de votre nouvelle pièce." },
              ],
            },
            pricing: {
              title: "Tarifs indicatifs",
              items: [
                { id: "baignoire-douche", name: "Remplacement d'une baignoire par une douche", price: "dès 2 500 €" },
                { id: "italienne", name: "Création d'une douche à l'italienne", price: "dès 3 500 €" },
                { id: "complete", name: "Rénovation complète", price: "sur devis" },
              ],
              note: "Prix TTC donnés à titre indicatif, selon la surface et les matériaux choisis.",
            },
            faq: [
              { id: "duree", question: "Combien de temps durent les travaux ?", answer: "Comptez quelques jours pour remplacer une baignoire par une douche, et une à trois semaines pour une rénovation complète. Le délai précis figure sur le devis." },
              { id: "materiaux", question: "Puis-je choisir mes matériaux ?", answer: "Bien sûr. Nous vous conseillons et vous orientons vers nos fournisseurs, mais vous gardez le dernier mot sur le carrelage, les meubles et la robinetterie." },
              { id: "aides", question: "Existe-t-il des aides financières ?", answer: "Certains travaux d'adaptation peuvent ouvrir droit à des aides, par exemple MaPrimeAdapt'. Les conditions évoluent : nous vous indiquons les démarches possibles lors de la visite." },
            ],
            ctaTitle: "Un projet de salle de bain ? Parlons-en.",
          },
        },
        {
          id: "climatisation",
          title: "Chauffage & climatisation",
          description: "Installation, entretien et dépannage de chauffage et de climatisation.",
          icon: TbAirConditioning,
          page: {
            slug: "chauffage-climatisation",
            title: `Chauffage et climatisation à ${address.city}`,
            seoTitle: `Chauffage et climatisation à ${address.city} — Installation et entretien | ${company.name}`,
            seoDescription: `Installation de climatisation, chauffage, entretien et dépannage à ${address.city}. ${company.name} vous conseille la solution adaptée. Devis gratuit.`,
            intro: "Rester au frais l'été et au chaud l'hiver, sans exploser la facture : nous installons, entretenons et dépannons vos équipements de chauffage et de climatisation.",
            highlights: ["Devis gratuit", "Conseils personnalisés", "Entretien et dépannage", `${address.city} et 20 km`],
            image: plombier3,
            imageAlt: "Installation de chauffage",
            offers: {
              title: "Nos prestations",
              items: [
                { title: "Installation de climatisation", description: "Climatisation réversible mono ou multi-split, posée proprement et dimensionnée pour vos pièces." },
                { title: "Installation de chauffage", description: "Radiateurs, chaudière, plancher chauffant : nous vous aidons à choisir le système adapté." },
                { title: "Entretien annuel", description: "Nettoyage, contrôle et réglages pour garder un appareil efficace et durable." },
                { title: "Dépannage", description: "Panne, bruit anormal ou appareil qui ne chauffe plus : diagnostic et réparation." },
              ],
            },
            steps: {
              items: [
                { title: "Étude de vos besoins", description: "Surface, isolation, usage : nous faisons le point avec vous." },
                { title: "Proposition", description: "Une solution adaptée et un devis détaillé, sans surprise." },
                { title: "Installation", description: "Pose, mise en service et explications sur l'utilisation." },
                { title: "Suivi", description: "Entretien régulier pour faire durer votre équipement." },
              ],
            },
            pricing: {
              title: "Tarifs indicatifs",
              items: [
                { id: "entretien", name: "Entretien annuel", price: "dès 120 €" },
                { id: "mono-split", name: "Climatisation réversible mono-split (pose comprise)", price: "dès 1 500 €" },
                { id: "plancher", name: "Plancher chauffant", price: "sur devis" },
              ],
              note: "Prix TTC donnés à titre indicatif, selon l'équipement et la configuration du logement.",
            },
            faq: [
              { id: "frequence", question: "À quelle fréquence faut-il entretenir son installation ?", answer: "En général une fois par an. Selon l'équipement, cet entretien peut même être obligatoire : nous vous indiquons ce qui s'applique à votre installation." },
              { id: "contrat", question: "Proposez-vous un contrat d'entretien ?", answer: "Oui. Nous vous rappelons chaque année pour planifier la visite, vous n'avez rien à prévoir." },
            ],
            ctaTitle: "Un projet de chauffage ou de climatisation ? Parlons-en.",
          },
        },
      ],
    },

    portfolio: {
      title: "Nos réalisations",
      items: [
        { id: "r1", src: plombier, alt: "Travaux de plomberie", caption: "Installation de plomberie" },
        { id: "r2", src: plombier2, alt: "Rénovation de salle de bain", caption: "Rénovation de salle de bain" },
        { id: "r3", src: plombier3, alt: "Installation sanitaire", caption: "Installation sanitaire" },
        { id: "r4", src: plombier4, alt: "Projet de rénovation", caption: "Projet de rénovation" },
      ],
    },

    guarantees: {
      title: "Pourquoi nous choisir ?",
      description:
        "Des engagements clairs pour une expérience fiable, transparente et sans mauvaise surprise.",
      items: [
        {
          id: "quality",
          icon: FaShieldAlt,
          title: "Qualité garantie",
          description: "Des prestations soignées, conformes à vos attentes et réalisées selon les normes en vigueur.",
        },
        {
          id: "delays",
          icon: FaClock,
          title: "Respect des délais",
          description: "Chaque chantier est planifié avec rigueur pour des délais clairs et tenus.",
        },
        {
          id: "support",
          icon: FaHandshake,
          title: "Interlocuteur unique",
          description: "Une seule personne vous accompagne du devis à la fin du chantier.",
        },
        {
          id: "satisfaction",
          icon: FaStar,
          title: "Satisfaction client",
          description: "Nous ne considérons un chantier terminé qu'une fois votre validation obtenue.",
        },
      ],
    },

    testimonials: {
      title: "Avis clients",
      items: [
        { id: 1, name: "Jean D.", role: "Particulier", text: "Un service impeccable, rapide et professionnel. Je recommande vivement !", rating: 5 },
        { id: 2, name: "Sophie M.", role: "Commerçante", text: "Équipe à l'écoute et travail de qualité. Je referai appel sans hésiter.", rating: 5 },
        { id: 3, name: "Karim B.", role: "Client fidèle", text: "Délais respectés et résultat parfait. Très satisfait !", rating: 5 },
      ],
    },

    zone: {
      type: "radius", // "radius" (zone d'intervention) ou "location" (adresse unique)
      radius: 20000, // en mètres
      title: "Zone d'intervention",
      description: `Nous intervenons à ${address.city} et dans un rayon de 20 km.`,
      popupTitle: company.name,
    },

    faq: {
      title: "Questions fréquentes",
      items: [
        {
          id: "devis",
          question: "Le devis est-il gratuit ?",
          answer: "Oui, nous établissons un devis détaillé et gratuit pour chaque projet, sans engagement.",
        },
        {
          id: "delai",
          question: "Sous quel délai pouvez-vous intervenir ?",
          answer: "Pour un dépannage, généralement sous 24 à 48 h. Pour un chantier, nous convenons ensemble d'une date lors du devis.",
        },
        {
          id: "assurance",
          question: "Êtes-vous assurés ?",
          answer: "Oui, nous disposons d'une assurance responsabilité civile professionnelle et d'une garantie décennale.",
        },
      ],
    },

    contact: {
      emailSubject: "Nouvelle demande de devis",
      title: "Demandez votre devis gratuit",
      description: "Décrivez votre projet, nous vous rappelons sous 24 h.",
      fields: [
        { name: "name", type: "text", label: "Votre nom", placeholder: "Jean Dupont", required: true, autoComplete: "name" },
        { name: "phone", type: "tel", label: "Téléphone", placeholder: "06 00 00 00 00", required: true, autoComplete: "tel" },
        { name: "email", type: "email", label: "E-mail", placeholder: "jean@exemple.fr", required: false, autoComplete: "email" },
        {
          name: "service",
          type: "select",
          label: "Type de travaux",
          required: true,
          options: [
            { value: "plomberie", label: "Plomberie" },
            { value: "salle-de-bain", label: "Salle de bain" },
            { value: "climatisation", label: "Climatisation" },
            { value: "autre", label: "Autre" },
          ],
        },
        { name: "message", type: "textarea", label: "Votre projet", placeholder: "Décrivez votre besoin…", required: true, rows: 4 },
      ],
    },
  };
}
