/**
 * Preset COIFFEUR / INSTITUT (coiffure, barbier, esthétique, onglerie…)
 * Mise en avant : tarifs, horaires, prise de rendez-vous.
 */
import { GiComb, GiBeard } from "react-icons/gi";
import { PiPaintBrushFill, PiScissorsFill } from "react-icons/pi";
import { FaLeaf, FaHeart, FaGem, FaCalendarCheck } from "react-icons/fa";

// Photos de démonstration (Unsplash, libres de droits) — à remplacer par celles du salon
import photoFond from "../../images/coiffeur-fond.jpg";
import photoSalon from "../../images/coiffeur-salon.jpg";
import photoEquipe from "../../images/coiffeur-equipe.jpg";
import photoBalayage from "../../images/coiffeur-balayage.jpg";
import photoBrushing from "../../images/coiffeur-brushing.jpg";
import photoBarbe from "../../images/coiffeur-barbe.jpg";

export default function coiffeurPreset(client) {
  const { company, address } = client;

  return {
    // Symbole du logo généré (si le client n'a pas de logo)
    logoMark: { icon: PiScissorsFill },

    theme: { primary: "#9D3D6B", background: "ludique" }, // prune, vagues et formes arrondies

    seo: {
      // HairSalon, BeautySalon, NailSalon, DaySpa…
      schemaType: "HairSalon",
      title: `${company.name} — Coiffeur à ${address.city}`,
      priceRange: "€€",
    },

    cta: { contactLabel: "Rendez-vous" },

    // Lien de réservation en ligne (Planity, Treatwell…). Laisser "" pour utiliser le formulaire.
    booking: {
      url: "",
      label: "Prendre rendez-vous",
    },

    sections: [
      { id: "hero", label: "Accueil", enabled: true },
      { id: "about", label: "Le salon", enabled: true },
      { id: "services", label: "Prestations", enabled: true },
      { id: "pricing", label: "Tarifs", enabled: true },
      { id: "portfolio", label: "Galerie", enabled: true },
      { id: "testimonials", label: "Avis", enabled: true },
      { id: "hours", label: "Horaires", enabled: true },
      { id: "zone", label: "Accès", enabled: true },
      { id: "contact", label: "Contact", enabled: true },
    ],

    hero: {
      backgroundImage: photoFond,
      badge: "✂ Sur rendez-vous • Produits professionnels",
      title: ["Votre style,", "notre passion."],
      description: `Coupe, couleur, soins et barbe dans un salon chaleureux au cœur de ${address.city}.`,
      primaryButton: { label: "Prendre rendez-vous", target: "contact" },
      secondaryButton: { label: "Voir les tarifs", target: "pricing" },
      image: photoSalon,
      imageAlt: "Intérieur du salon",
      imageCaption: `${company.name} • ${address.city}`,
    },

    about: {
      title: "Le salon",
      paragraphs: [
        `Chez ${company.name}, chaque rendez-vous commence par un vrai temps d'écoute : on parle de vos envies, de votre quotidien et de ce qui vous ressemble.`,
        "Nous travaillons avec des produits professionnels respectueux du cheveu et du cuir chevelu, et nous nous formons régulièrement aux dernières techniques.",
      ],
      image: photoEquipe,
      imageAlt: "L'équipe du salon",
      imageCaption: "Une équipe passionnée à votre écoute",
    },

    services: {
      title: "Nos prestations",
      items: [
        { id: "coupe", title: "Coupe & coiffage", description: "Femme, homme, enfant : une coupe adaptée à votre visage et à votre style de vie.", icon: GiComb },
        { id: "couleur", title: "Couleur & balayage", description: "Coloration, mèches, balayage et patine pour un résultat lumineux et naturel.", icon: PiPaintBrushFill },
        { id: "barbe", title: "Barbe", description: "Taille, contours et rasage à l'ancienne avec serviette chaude.", icon: GiBeard },
      ],
    },

    pricing: {
      title: "Nos tarifs",
      description: "Tarifs indicatifs, à confirmer selon la longueur et l'épaisseur des cheveux.",
      categories: [
        {
          id: "femme",
          title: "Femme",
          items: [
            { name: "Shampoing, coupe, brushing", price: "45 €" },
            { name: "Brushing", price: "28 €" },
            { name: "Couleur racines", price: "à partir de 40 €" },
            { name: "Balayage", price: "à partir de 75 €" },
          ],
        },
        {
          id: "homme",
          title: "Homme",
          items: [
            { name: "Coupe", price: "25 €" },
            { name: "Coupe + barbe", price: "35 €" },
            { name: "Taille de barbe", price: "15 €" },
          ],
        },
        {
          id: "enfant",
          title: "Enfant (-12 ans)",
          items: [{ name: "Coupe", price: "15 €" }],
        },
      ],
    },

    portfolio: {
      title: "Galerie",
      items: [
        { id: "g1", src: photoBalayage, alt: "Cheveux longs ondulés après un balayage", caption: "Balayage et soin" },
        { id: "g2", src: photoBrushing, alt: "Coiffeuse réalisant un brushing", caption: "Coupe et brushing" },
        { id: "g3", src: photoBarbe, alt: "Dégradé réalisé au rasoir", caption: "Dégradé et barbe" },
      ],
    },

    guarantees: {
      title: "Nos engagements",
      description: "Un moment pour vous, dans les meilleures conditions.",
      items: [
        { id: "conseil", icon: FaHeart, title: "Conseil personnalisé", description: "Un diagnostic offert avant chaque prestation." },
        { id: "produits", icon: FaLeaf, title: "Produits professionnels", description: "Des soins de qualité, respectueux du cheveu." },
        { id: "expertise", icon: FaGem, title: "Savoir-faire", description: "Une équipe formée aux dernières tendances." },
        { id: "rdv", icon: FaCalendarCheck, title: "Ponctualité", description: "Des rendez-vous à l'heure, sans attente." },
      ],
    },

    testimonials: {
      title: "Ils nous font confiance",
      items: [
        { id: 1, name: "Camille R.", role: "Cliente", text: "Toujours à l'écoute et de super conseils. Mon balayage est parfait !", rating: 5 },
        { id: 2, name: "Thomas L.", role: "Client", text: "Meilleur barbier du quartier, ambiance top.", rating: 5 },
        { id: 3, name: "Nadia K.", role: "Cliente", text: "Salon chaleureux, équipe adorable. Je ne vais plus ailleurs.", rating: 5 },
      ],
    },

    hours: {
      title: "Horaires d'ouverture",
      // Une ligne par jour, de lundi (1) à dimanche (7). Laisser [] pour "Fermé".
      days: [
        { day: 1, slots: [] },
        { day: 2, slots: [["09:00", "19:00"]] },
        { day: 3, slots: [["09:00", "19:00"]] },
        { day: 4, slots: [["09:00", "19:00"]] },
        { day: 5, slots: [["09:00", "20:00"]] },
        { day: 6, slots: [["08:30", "18:00"]] },
        { day: 7, slots: [] },
      ],
      note: "Sur rendez-vous de préférence.",
    },

    zone: {
      type: "location",
      title: "Nous trouver",
      description: `${address.street}, ${address.zip} ${address.city}`,
      popupTitle: company.name,
    },

    faq: {
      title: "Questions fréquentes",
      items: [
        { id: "rdv", question: "Faut-il prendre rendez-vous ?", answer: "C'est conseillé, mais nous acceptons aussi les clients sans rendez-vous selon les disponibilités." },
        { id: "paiement", question: "Quels moyens de paiement acceptez-vous ?", answer: "Carte bancaire, espèces et paiement sans contact." },
      ],
    },

    contact: {
      emailSubject: "Nouvelle demande de rendez-vous",
      title: "Prendre rendez-vous",
      description: "Indiquez la prestation souhaitée et vos disponibilités, nous vous confirmons le créneau rapidement.",
      fields: [
        { name: "name", type: "text", label: "Votre nom", placeholder: "Camille Martin", required: true, autoComplete: "name" },
        { name: "phone", type: "tel", label: "Téléphone", placeholder: "06 00 00 00 00", required: true, autoComplete: "tel" },
        {
          name: "service",
          type: "select",
          label: "Prestation",
          required: true,
          options: [
            { value: "coupe-femme", label: "Coupe femme" },
            { value: "coupe-homme", label: "Coupe homme" },
            { value: "couleur", label: "Couleur / balayage" },
            { value: "barbe", label: "Barbe" },
            { value: "autre", label: "Autre" },
          ],
        },
        { name: "date", type: "date", label: "Date souhaitée", required: true },
        { name: "message", type: "textarea", label: "Précisions", placeholder: "Créneau préféré, longueur de cheveux…", required: false, rows: 3 },
      ],
    },
  };
}
