/**
 * Preset RESTAURANT (restaurant, bistrot, brasserie, café, traiteur…)
 * Mise en avant : la carte, les horaires, la réservation, l'accès.
 */
import { FaLeaf, FaUtensils, FaWineGlassAlt, FaHeart } from "react-icons/fa";
import { MdOutlineDeliveryDining, MdEventSeat } from "react-icons/md";
import { GiCookingPot } from "react-icons/gi";
import { PiForkKnifeFill } from "react-icons/pi";

// Photos de démonstration (Unsplash, libres de droits) — à remplacer par celles du restaurant
import photoFond from "../../images/restaurant-fond.jpg";
import photoPlat from "../../images/restaurant-plat.jpg";
import photoSalle from "../../images/restaurant-salle.jpg";
import photoViande from "../../images/restaurant-viande.jpg";
import photoSalle2 from "../../images/restaurant-salle2.jpg";
import photoDesserts from "../../images/restaurant-desserts.jpg";

export default function restaurantPreset(client) {
  const { company, address } = client;

  return {
    // Symbole du logo généré (si le client n'a pas de logo)
    logoMark: { icon: PiForkKnifeFill },

    theme: { primary: "#B4462B", background: "atelier" }, // terracotta, papier crème et encre

    seo: {
      // Restaurant, CafeOrCoffeeShop, Bakery, BarOrPub, FastFoodRestaurant…
      schemaType: "Restaurant",
      title: `${company.name} — Restaurant à ${address.city}`,
      priceRange: "€€",
      schemaExtra: {
        servesCuisine: "Française",
        acceptsReservations: true,
      },
    },

    cta: { contactLabel: "Réserver" },

    // Lien de réservation en ligne (TheFork, Zenchef…). Laisser "" pour utiliser le formulaire.
    booking: {
      url: "",
      label: "Réserver une table",
    },

    sections: [
      { id: "hero", label: "Accueil", enabled: true },
      { id: "about", label: "Notre histoire", enabled: true },
      { id: "pricing", label: "La carte", enabled: true },
      { id: "services", label: "Services", enabled: true },
      { id: "portfolio", label: "Galerie", enabled: true },
      { id: "testimonials", label: "Avis", enabled: true },
      { id: "hours", label: "Horaires", enabled: true },
      { id: "zone", label: "Accès", enabled: true },
      { id: "contact", label: "Réservation", enabled: true },
    ],

    hero: {
      backgroundImage: photoFond,
      badge: "🍽 Cuisine maison • Produits frais et de saison",
      title: ["Une cuisine sincère,", "faite maison."],
      description: `Des produits locaux, une carte qui change au fil des saisons et un accueil chaleureux au cœur de ${address.city}.`,
      primaryButton: { label: "Réserver une table", target: "contact" },
      secondaryButton: { label: "Découvrir la carte", target: "pricing" },
      image: photoPlat,
      imageAlt: "Plat signature du restaurant",
      imageCaption: `${company.name} • ${address.city}`,
    },

    about: {
      title: "Notre histoire",
      paragraphs: [
        `${company.name}, c'est l'envie de partager une cuisine généreuse, préparée chaque jour avec des produits frais sélectionnés auprès de producteurs de la région.`,
        "Ici, tout est fait maison, des sauces aux desserts. Notre carte évolue au rythme des saisons pour vous faire découvrir le meilleur de chaque produit.",
      ],
      image: photoSalle,
      imageAlt: "La salle du restaurant",
      imageCaption: "Une salle chaleureuse de 40 couverts",
    },

    pricing: {
      title: "La carte",
      description: "Carte de saison — prix nets, service compris.",
      categories: [
        {
          id: "entrees",
          title: "Entrées",
          items: [
            { name: "Velouté de saison", description: "Crème légère, croûtons maison", price: "8 €" },
            { name: "Œuf parfait", description: "Champignons, crème de parmesan", price: "11 €" },
          ],
        },
        {
          id: "plats",
          title: "Plats",
          items: [
            { name: "Pièce du boucher", description: "Frites maison, sauce au poivre", price: "22 €" },
            { name: "Poisson du marché", description: "Légumes de saison, beurre blanc", price: "21 €" },
            { name: "Risotto végétarien", description: "Légumes rôtis, parmesan", price: "17 €" },
          ],
        },
        {
          id: "desserts",
          title: "Desserts",
          items: [
            { name: "Moelleux au chocolat", description: "Glace vanille", price: "8 €" },
            { name: "Tarte du moment", price: "7 €" },
          ],
        },
      ],
      note: "Formule midi (entrée + plat ou plat + dessert) : 18 € — du mardi au vendredi.",
    },

    services: {
      title: "Nos services",
      items: [
        { id: "sur-place", title: "Sur place", description: "Une salle chaleureuse et une terrasse aux beaux jours.", icon: FaUtensils },
        { id: "emporter", title: "À emporter", description: "Commandez par téléphone et récupérez votre repas.", icon: MdOutlineDeliveryDining },
        { id: "groupes", title: "Groupes & privatisation", description: "Anniversaires, repas d'entreprise : nous adaptons un menu pour vous.", icon: MdEventSeat },
      ],
    },

    guarantees: {
      title: "Nos engagements",
      description: "Ce qui fait notre différence, chaque jour.",
      items: [
        { id: "maison", icon: GiCookingPot, title: "100 % fait maison", description: "Tout est préparé sur place, chaque jour." },
        { id: "local", icon: FaLeaf, title: "Produits locaux", description: "Des producteurs de la région, au fil des saisons." },
        { id: "vins", icon: FaWineGlassAlt, title: "Sélection de vins", description: "Des vignerons indépendants, au verre ou en bouteille." },
        { id: "accueil", icon: FaHeart, title: "Accueil chaleureux", description: "Comme à la maison, en mieux." },
      ],
    },

    portfolio: {
      title: "Galerie",
      items: [
        { id: "p1", src: photoViande, alt: "Pièce de bœuf et frites maison", caption: "Pièce du boucher" },
        { id: "p2", src: photoSalle2, alt: "Salle du restaurant", caption: "Notre salle" },
        { id: "p3", src: photoDesserts, alt: "Panna cotta aux fraises", caption: "Desserts maison" },
      ],
    },

    testimonials: {
      title: "Ce que disent nos clients",
      items: [
        { id: 1, name: "Marie P.", role: "Cliente", text: "Une vraie cuisine maison, des produits excellents et un service adorable.", rating: 5 },
        { id: 2, name: "Julien T.", role: "Client", text: "La pièce du boucher est incroyable. On reviendra !", rating: 5 },
        { id: 3, name: "Leïla S.", role: "Cliente", text: "Parfait pour un dîner entre amis, ambiance chaleureuse.", rating: 5 },
      ],
    },

    hours: {
      title: "Horaires d'ouverture",
      days: [
        { day: 1, slots: [] },
        { day: 2, slots: [["12:00", "14:00"], ["19:00", "22:00"]] },
        { day: 3, slots: [["12:00", "14:00"], ["19:00", "22:00"]] },
        { day: 4, slots: [["12:00", "14:00"], ["19:00", "22:00"]] },
        { day: 5, slots: [["12:00", "14:00"], ["19:00", "22:30"]] },
        { day: 6, slots: [["12:00", "14:30"], ["19:00", "22:30"]] },
        { day: 7, slots: [["12:00", "14:30"]] },
      ],
      note: "Cuisine ouverte jusqu'à 30 minutes avant la fermeture.",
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
        { id: "allergies", question: "Proposez-vous des plats végétariens ou sans gluten ?", answer: "Oui, signalez-nous vos allergies ou régimes à la réservation, nous adaptons nos plats." },
        { id: "groupes", question: "Peut-on privatiser le restaurant ?", answer: "Oui, à partir de 20 personnes. Contactez-nous pour un menu sur mesure." },
      ],
    },

    contact: {
      emailSubject: "Nouvelle demande de réservation",
      title: "Réserver une table",
      description: "Pour une réservation le jour même, appelez-nous directement.",
      fields: [
        { name: "name", type: "text", label: "Votre nom", placeholder: "Marie Dupont", required: true, autoComplete: "name" },
        { name: "phone", type: "tel", label: "Téléphone", placeholder: "06 00 00 00 00", required: true, autoComplete: "tel" },
        { name: "date", type: "date", label: "Date", required: true },
        {
          name: "time",
          type: "select",
          label: "Service",
          required: true,
          options: [
            { value: "midi", label: "Midi" },
            { value: "soir", label: "Soir" },
          ],
        },
        {
          name: "guests",
          type: "select",
          label: "Nombre de personnes",
          required: true,
          options: [
            { value: "1", label: "1 personne" },
            { value: "2", label: "2 personnes" },
            { value: "3", label: "3 personnes" },
            { value: "4", label: "4 personnes" },
            { value: "5", label: "5 personnes" },
            { value: "6+", label: "6 personnes ou plus" },
          ],
        },
        { name: "message", type: "textarea", label: "Remarques", placeholder: "Allergies, occasion particulière…", required: false, rows: 3 },
      ],
      submitButton: { label: "Envoyer la demande" },
      feedback: {
        success: "Demande envoyée ! Nous vous confirmons la réservation par téléphone.",
      },
    },
  };
}
