/**
 * Valeurs communes à tous les métiers (légal, pied de page, formulaire…).
 * Chaque preset métier est fusionné par-dessus.
 */
export default function basePreset(client) {
  return {
    // Couleur par défaut (chaque métier a la sienne, client.js peut la remplacer)
    // background : ambiance du site — "epure" | "ludique" | "contraste" | "aurora" | "atelier"
    theme: { primary: "#2563EB", background: "epure" },

    cta: {
      // Barre "Appeler / Contact" fixée en bas de l'écran sur mobile
      enableStickyCTA: true,
      showCall: true,
      showContact: true,
      contactAnchor: "contact",
      callLabel: "Appeler",
      contactLabel: "Nous écrire",
    },

    seo: {
      // Utilisés pour <title>, la description Google et les aperçus de partage
      title: `${client.company.name} — ${client.address.city}`,
      description: client.company.description,
    },

    legal: {
      dataPurpose: "la gestion des demandes envoyées via le formulaire de contact",
    },

    privacyPolicy: {
      title: "Politique de confidentialité",
      sections: [
        {
          id: "data",
          title: "Données collectées",
          items: [
            "Les informations saisies dans le formulaire de contact (nom, téléphone, e-mail, message…)",
          ],
        },
        {
          id: "purpose",
          title: "Finalité du traitement",
          content:
            "Les données collectées sont utilisées uniquement pour répondre aux demandes envoyées via le formulaire de contact. Elles ne sont ni revendues ni utilisées à des fins publicitaires.",
        },
        {
          id: "legal-basis",
          title: "Base légale",
          content:
            "Le traitement est fondé sur votre consentement, recueilli lors de l'envoi du formulaire (article 6.1.a du RGPD).",
        },
        {
          id: "processors",
          title: "Sous-traitants et services tiers",
          items: [
            "EmailJS (emailjs.com) : acheminement des messages du formulaire vers notre boîte e-mail.",
            "OpenStreetMap : affichage de la carte. Votre adresse IP est transmise aux serveurs de tuiles cartographiques lors du chargement de la carte.",
            // Hébergement Netlify (États-Unis) : seulement si c'est l'hébergeur déclaré dans client.js
            ...(/netlify/i.test(client.legal?.host?.name ?? "")
              ? [
                  "Netlify (hébergement du site, États-Unis) : journaux techniques de connexion, dont votre adresse IP. Netlify est certifié au Data Privacy Framework UE – États-Unis, qui encadre ce transfert.",
                ]
              : []),
          ],
        },
        {
          id: "retention",
          title: "Durée de conservation",
          content:
            "Les données sont conservées le temps nécessaire au traitement de votre demande, et au maximum 3 ans après le dernier contact.",
        },
        {
          id: "cookies",
          title: "Cookies",
          content:
            "Ce site n'utilise aucun cookie de suivi, de mesure d'audience ou publicitaire.",
        },
        {
          id: "rights",
          title: "Vos droits",
          content:
            "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition, de limitation du traitement et de portabilité de vos données. Vous pouvez retirer votre consentement à tout moment, sans remettre en cause les traitements déjà effectués. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).",
        },
      ],
    },

    contact: {
      title: "Contactez-nous",
      description: "Remplissez le formulaire ci-dessous, nous vous répondons rapidement.",
      // Objet du mail reçu (complété par " — Nom de l'entreprise")
      emailSubject: "Nouveau message depuis le site",
      consentLabel:
        "J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la politique de confidentialité.",
      submitButton: {
        label: "Envoyer",
        loadingLabel: "Envoi…",
      },
      feedback: {
        success: "Message envoyé avec succès ! Nous revenons vers vous rapidement.",
        error: "Une erreur est survenue. Veuillez réessayer ou nous appeler directement.",
      },
    },

    footer: {
      copyright: "Tous droits réservés.",
      legalLinks: {
        mentions: { label: "Mentions légales", path: "/mentions-legales" },
        privacy: { label: "Politique de confidentialité", path: "/politique-de-confidentialite" },
      },
    },
  };
}
