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

export default function artisanPreset(client) {
  const { company, address } = client;

  return {
    theme: { background: "doux" }, // sobre : alternance de sections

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

    services: {
      title: "Nos services",
      items: [
        {
          id: "plomberie",
          title: "Plomberie",
          description: "Installation et réparation de plomberie pour votre maison ou entreprise.",
          icon: PiWrenchFill,
        },
        {
          id: "salle-de-bain",
          title: "Salle de bain",
          description: "Création et rénovation complète avec finitions haut de gamme.",
          icon: PiBathtubFill,
        },
        {
          id: "climatisation",
          title: "Climatisation",
          description: "Installation, entretien et réparation de vos systèmes.",
          icon: TbAirConditioning,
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
