/**
 * Mesure d'audience sans cookies : Plausible ou Umami (activée par `analytics` dans client.js).
 * Jamais active en démo (VITE_DEMO / demo: true) ni en développement (le script est ajouté au build).
 */

const PROVIDERS = {
  plausible: {
    name: "Plausible Analytics",
    site: "plausible.io",
    defaultScript: "https://plausible.io/js/script.js",
    processor: "Plausible Analytics (plausible.io) : mesure d'audience anonyme, sans cookie, données hébergées dans l'Union européenne.",
  },
  umami: {
    name: "Umami",
    site: "umami.is",
    defaultScript: "https://cloud.umami.is/script.js",
    processor: "Umami (umami.is) : mesure d'audience anonyme, sans cookie.",
  },
};

/** Outil de mesure actif pour cette configuration, ou null. */
export function activeAnalytics(config) {
  const settings = config.analytics;
  const provider = PROVIDERS[settings?.provider];
  if (!provider || config.demo) return null;
  if (settings.provider === "umami" && !settings.websiteId) return null;
  return { ...provider, ...settings };
}

const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Domaine du site (Plausible) : "www.exemple.fr" → "exemple.fr". */
const domainOf = (config) => {
  try {
    return new URL(config.siteUrl).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/** Balises <script> à placer dans <head> (pré-rendu). */
export function analyticsHeadTags(config) {
  const analytics = activeAnalytics(config);
  if (!analytics) return "";
  const src = escapeAttr(analytics.scriptUrl ?? analytics.defaultScript);

  if (analytics.provider === "plausible") {
    const domain = escapeAttr(analytics.domain ?? domainOf(config));
    return (
      `<script defer data-domain="${domain}" src="${src}"></script>\n    ` +
      // File d'attente : les événements déclenchés avant le chargement du script ne sont pas perdus
      `<script>window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}</script>`
    );
  }
  return `<script defer src="${src}" data-website-id="${escapeAttr(analytics.websiteId)}"></script>`;
}

/** Section ajoutée à la politique de confidentialité quand la mesure est active. */
export function analyticsPrivacySection(analytics) {
  return {
    id: "audience",
    title: "Mesure d'audience",
    content: `Ce site utilise ${analytics.name}, un outil de mesure d'audience respectueux de la vie privée : il ne dépose aucun cookie, ne collecte aucune donnée personnelle et ne permet pas de vous identifier. Les statistiques sont anonymes et agrégées (nombre de visites, pages consultées, provenance, type d'appareil) et servent uniquement à améliorer le site.`,
  };
}

/** Enregistre une action (« Appel », « Formulaire de contact »…). Sans effet si aucune mesure n'est active. */
export function trackEvent(name, props) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.plausible === "function") window.plausible(name, props ? { props } : undefined);
    else window.umami?.track?.(name, props);
  } catch {
    /* la mesure ne doit jamais gêner le visiteur */
  }
}
