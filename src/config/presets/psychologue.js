/**
 * Preset PSYCHOLOGUE (cabinet libéral, psychothérapeute, neuropsychologue…)
 *
 * Particularités du métier intégrées :
 * - Pas d'avis patients (secret professionnel, code de déontologie des psychologues).
 * - Aucune donnée de santé via le formulaire (avertissement affiché au visiteur).
 * - Numéros d'urgence visibles (3114, 15, 112).
 * - Mentions légales d'une profession à titre protégé (n° ADELI / RPPS).
 * - Ton à la première personne, couleurs apaisantes, prise de RDV en ligne (Doctolib…).
 */
import { MdPsychology, MdOutlineVideocam, MdFamilyRestroom } from "react-icons/md";
import { FaUserFriends, FaLock, FaHandHoldingHeart, FaSeedling, FaComments } from "react-icons/fa";

// Photos de démonstration (Unsplash, libres de droits) — à remplacer par celles du cabinet
// (idéalement un vrai portrait du ou de la psychologue : il inspire confiance)
import photoFond from "../../images/psychologue-fond.jpg";
import photoCabinet from "../../images/psychologue-cabinet.jpg";
import photoCocon from "../../images/psychologue-cocon.jpg";

export default function psychologuePreset(client) {
  const { company, address } = client;
  const practitioner = client.practitioner ?? {};
  const name = practitioner.name ?? company.name;

  return {
    // Symbole du logo généré : Ψ (psi), emblème de la psychologie
    logoMark: { text: "Ψ" },

    theme: { primary: "#4F7F6B", background: "epure" }, // vert sauge, sobre et rassurant

    seo: {
      // Pas de type "psychologue" dans schema.org : LocalBusiness générique
      schemaType: "LocalBusiness",
      title: `${name} — Psychologue à ${address.city}`,
      description: `${name}, psychologue à ${address.city}. Consultations adultes, adolescents et couples, en cabinet ou en visio. Prise de rendez-vous en ligne.`,
    },

    cta: {
      callLabel: "Appeler",
      contactLabel: "Rendez-vous",
    },

    // Lien de prise de rendez-vous (Doctolib, Maiia, Psychologue.net…).
    // Laisser "" pour utiliser le formulaire de contact.
    booking: {
      url: "",
      label: "Prendre rendez-vous",
    },

    sections: [
      { id: "hero", label: "Accueil", enabled: true },
      { id: "about", label: "Qui suis-je ?", enabled: true },
      { id: "services", label: "Accompagnements", enabled: true },
      { id: "guarantees", label: "Mon approche", enabled: true },
      { id: "pricing", label: "Tarifs", enabled: true },
      { id: "hours", label: "Horaires", enabled: true },
      { id: "zone", label: "Le cabinet", enabled: true },
      { id: "faq", label: "FAQ", enabled: true },
      { id: "contact", label: "Contact", enabled: true },
      // Photos du cabinet (salle d'attente, bureau…) : passer à true une fois les photos fournies
      { id: "portfolio", label: "Le cabinet", enabled: false },
      // Désactivé volontairement : les témoignages de patients sont à proscrire
      { id: "testimonials", label: "Avis", enabled: false },
    ],

    hero: {
      backgroundImage: photoFond,
      badge: `Cabinet à ${address.city} • En présentiel ou en visio`,
      title: ["Un espace d'écoute", "pour avancer à votre rythme."],
      description:
        "Anxiété, stress, période de transition, difficultés relationnelles… Je vous accompagne avec bienveillance, dans un cadre confidentiel et sans jugement.",
      primaryButton: { label: "Prendre rendez-vous", target: "contact" },
      secondaryButton: { label: "Mes accompagnements", target: "services" },
      image: photoCabinet,
      imageAlt: "Le cabinet : un espace calme et chaleureux",
      imageCaption: `${name} • Psychologue`,
    },

    about: {
      title: "Qui suis-je ?",
      paragraphs: [
        `Je suis ${name}, psychologue clinicienne diplômée. J'accueille adultes, adolescents et couples à ${address.city}, au sein d'un cabinet calme et chaleureux.`,
        "Mon travail repose sur l'écoute, le respect de votre rythme et la construction d'une relation de confiance. Ensemble, nous cherchons à comprendre ce que vous traversez pour retrouver un mieux-être durable.",
      ],
      // Diplômes, formations, inscriptions : affichés sous forme de liste
      credentials: [
        "Master 2 de psychologie clinique et psychopathologie",
        "Formation aux thérapies cognitives et comportementales (TCC)",
        `Titre de psychologue — n° ADELI / RPPS : ${client.legal?.registrationNumber ?? "à compléter"}`,
      ],
      image: photoCocon,
      imageAlt: "Coin lecture lumineux avec des plantes",
      imageCaption: "Écoute • Bienveillance • Confidentialité",
    },

    services: {
      title: "Mes accompagnements",
      items: [
        {
          id: "adultes",
          title: "Adultes",
          description: "Anxiété, stress, burn-out, deuil, perte de confiance en soi, périodes de changement.",
          icon: MdPsychology,
        },
        {
          id: "adolescents",
          title: "Adolescents",
          description: "Difficultés scolaires, mal-être, relations familiales ou amicales, questionnements identitaires.",
          icon: FaUserFriends,
        },
        {
          id: "couples",
          title: "Couples & familles",
          description: "Communication, conflits, séparation, parentalité : retrouver un espace de dialogue.",
          icon: MdFamilyRestroom,
        },
        {
          id: "visio",
          title: "Téléconsultation",
          description: "Des séances en visio, avec le même cadre et la même confidentialité qu'au cabinet.",
          icon: MdOutlineVideocam,
        },
      ],
    },

    // Section "Mon approche" (réutilise la section Garanties)
    guarantees: {
      title: "Mon approche",
      description: "Un cadre sécurisant, adapté à chacun.",
      items: [
        {
          id: "ecoute",
          icon: FaHandHoldingHeart,
          title: "Écoute bienveillante",
          description: "Un accueil sans jugement, où vous pouvez déposer ce que vous vivez.",
        },
        {
          id: "confidentialite",
          icon: FaLock,
          title: "Confidentialité",
          description: "Tout ce qui est dit en séance est protégé par le secret professionnel.",
        },
        {
          id: "sur-mesure",
          icon: FaSeedling,
          title: "Accompagnement sur mesure",
          description: "Une approche adaptée à votre situation, vos besoins et votre rythme.",
        },
        {
          id: "dialogue",
          icon: FaComments,
          title: "Un cadre clair",
          description: "Objectifs, fréquence et durée du suivi sont définis ensemble dès le départ.",
        },
      ],
    },

    pricing: {
      title: "Tarifs",
      description:
        "Les séances ne sont pas remboursées par l'Assurance Maladie (hors dispositif Mon soutien psy), mais de nombreuses mutuelles en prennent une partie en charge.",
      categories: [
        {
          id: "individuel",
          title: "Séances individuelles",
          items: [
            { name: "Première consultation", description: "Environ 1 h", price: "60 €" },
            { name: "Séance de suivi", description: "45 min", price: "60 €" },
            { name: "Séance adolescent", description: "45 min", price: "55 €" },
          ],
        },
        {
          id: "couple",
          title: "Couples & familles",
          items: [{ name: "Séance de couple ou familiale", description: "1 h", price: "80 €" }],
        },
        {
          id: "visio",
          title: "Téléconsultation",
          items: [{ name: "Séance en visio", description: "45 min", price: "60 €" }],
        },
      ],
      note: "Règlement par carte, chèque ou espèces. Une facture est remise pour votre mutuelle.",
    },

    hours: {
      title: "Horaires du cabinet",
      days: [
        { day: 1, slots: [["09:00", "19:00"]] },
        { day: 2, slots: [["09:00", "19:00"]] },
        { day: 3, slots: [["09:00", "13:00"]] },
        { day: 4, slots: [["09:00", "19:00"]] },
        { day: 5, slots: [["09:00", "17:00"]] },
        { day: 6, slots: [] },
        { day: 7, slots: [] },
      ],
      note: "Consultations uniquement sur rendez-vous.",
    },

    zone: {
      type: "location",
      title: "Le cabinet",
      description: `${address.street}, ${address.zip} ${address.city}. Cabinet accessible aux personnes à mobilité réduite.`,
      popupTitle: `Cabinet de ${name}`,
    },

    faq: {
      title: "Questions fréquentes",
      items: [
        {
          id: "premier-rdv",
          question: "Comment se déroule la première séance ?",
          answer:
            "C'est un temps d'échange pour faire connaissance, comprendre ce qui vous amène et voir ensemble si un accompagnement vous convient. Vous n'avez rien à préparer.",
        },
        {
          id: "psy-difference",
          question: "Quelle différence entre psychologue et psychiatre ?",
          answer:
            "Le psychiatre est médecin : il peut prescrire des médicaments et ses consultations sont remboursées. Le psychologue est spécialiste de la psychologie (5 ans d'études universitaires) : il accompagne par la parole et ne prescrit pas de traitement.",
        },
        {
          id: "remboursement",
          question: "Les séances sont-elles remboursées ?",
          answer:
            "Elles ne sont pas remboursées par l'Assurance Maladie, sauf dans le cadre du dispositif Mon soutien psy si le cabinet est conventionné. De nombreuses mutuelles prennent en charge plusieurs séances par an : renseignez-vous auprès de la vôtre.",
        },
        {
          id: "duree",
          question: "Combien de temps dure un suivi ?",
          answer:
            "Cela dépend de chaque personne et de sa demande : de quelques séances à un accompagnement plus long. Nous faisons régulièrement le point ensemble.",
        },
        {
          id: "confidentialite",
          question: "Ce que je dis reste-t-il confidentiel ?",
          answer:
            "Oui. Le psychologue est tenu au secret professionnel : rien de ce qui est dit en séance n'est transmis à qui que ce soit, sauf danger grave et imminent.",
        },
      ],
    },

    contact: {
      emailSubject: "Nouvelle demande de rendez-vous",
      title: "Prendre contact",
      description:
        "Laissez-moi vos coordonnées et vos disponibilités, je vous rappelle pour convenir d'un premier rendez-vous.",
      // Bandeau affiché au-dessus du formulaire
      notice: {
        title: "En cas d'urgence",
        text: "Ce formulaire n'est pas adapté aux situations d'urgence. Si vous êtes en détresse ou avez des idées suicidaires, appelez le 3114 (numéro national de prévention du suicide, 24h/24, gratuit), le 15 (SAMU) ou le 112.",
      },
      fields: [
        { name: "name", type: "text", label: "Votre nom", placeholder: "Prénom Nom", required: true, autoComplete: "name" },
        { name: "phone", type: "tel", label: "Téléphone", placeholder: "06 00 00 00 00", required: true, autoComplete: "tel" },
        { name: "email", type: "email", label: "E-mail", placeholder: "vous@exemple.fr", required: false, autoComplete: "email" },
        {
          name: "consultation",
          type: "select",
          label: "Type de consultation",
          required: true,
          options: [
            { value: "adulte", label: "Adulte" },
            { value: "adolescent", label: "Adolescent" },
            { value: "couple", label: "Couple / famille" },
            { value: "visio", label: "Téléconsultation" },
          ],
        },
        {
          name: "message",
          type: "textarea",
          label: "Vos disponibilités",
          placeholder: "Jours et horaires qui vous conviennent, questions pratiques…",
          help: "Inutile de décrire votre situation ici : nous en parlerons de vive voix, en toute confidentialité.",
          required: false,
          rows: 3,
        },
      ],
      submitButton: { label: "Être rappelé(e)" },
      feedback: {
        success: "Merci, votre demande a bien été envoyée. Je vous rappelle dans les meilleurs délais.",
      },
    },

    legal: {
      dataPurpose: "la prise de contact et l'organisation des rendez-vous",
      // Bloc "profession réglementée" des mentions légales
      profession: {
        title: "Psychologue (titre protégé par l'article 44 de la loi n° 85-772 du 25 juillet 1985)",
        registrationLabel: "N° ADELI / RPPS",
        rules: "Code de déontologie des psychologues",
      },
    },

    privacyPolicy: {
      additionalSections: [
        {
          id: "health",
          title: "Données de santé",
          content:
            "Le formulaire de contact sert uniquement à organiser un rendez-vous. Merci de ne pas y indiquer d'informations sur votre santé ou votre situation personnelle : elles seront abordées uniquement en séance, dans le respect du secret professionnel.",
        },
      ],
    },
  };
}
