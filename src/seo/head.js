/**
 * Génère les balises <head> de chaque page au moment du build :
 * titre, description, URL canonique, aperçus de partage (Facebook, WhatsApp, LinkedIn…),
 * favicon, couleur de marque et données structurées LocalBusiness pour Google.
 */

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { initials } from "../utils/initials";
import { analyticsHeadTags } from "../utils/analytics";
import { findServicePage } from "../utils/servicePages";

/**
 * Favicon SVG généré, identique au logo généré (pastille couleur de marque + symbole du métier).
 * Utilisé quand le client n'a pas fourni de logo.
 */
export function generatedFavicon(config) {
  const brand = config.theme?.primary ?? "#2563eb";
  const { icon, text } = config.logoMark ?? {};

  const mark = icon
    ? // Icône react-icons → <svg> imbriqué, centré dans la pastille
      renderToStaticMarkup(createElement(icon, { color: "#fff", size: 34 })).replace("<svg ", '<svg x="15" y="15" ')
    : `<text x="32" y="33" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" font-size="${
        text ? 36 : 26
      }" fill="#fff">${escapeHtml(text ?? initials(config.company.name))}</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="${brand}"/>${mark}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const SCHEMA_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Empêche de fermer la balise <script> depuis le contenu JSON
const safeJson = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

const trimSlash = (url = "") => url.replace(/\/+$/, "");

/** "/assets/photo.jpg" → "https://www.client.fr/assets/photo.jpg" */
const absoluteUrl = (siteUrl, path) => {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  return siteUrl ? `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}` : undefined;
};

/** Numéro "06 00 01 02 03" → "+33600010203" */
const internationalPhone = (phone = "") => {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.startsWith("0") ? `+33${digits.slice(1)}` : digits;
};

function openingHours(hours) {
  if (!hours?.days) return undefined;
  return hours.days.flatMap(({ day, slots }) =>
    slots.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SCHEMA_DAYS[day - 1],
      opens,
      closes,
    }))
  );
}

/** Données structurées schema.org (fiche entreprise dans Google). */
export function buildStructuredData(config) {
  const siteUrl = trimSlash(config.siteUrl);
  const { company, address, coordinates, social = {}, seo = {} } = config;

  const data = {
    "@context": "https://schema.org",
    "@type": seo.schemaType ?? "LocalBusiness",
    name: company.name,
    description: company.description,
    url: siteUrl || undefined,
    telephone: company.phone ? internationalPhone(company.phone) : undefined,
    email: company.mail,
    image: absoluteUrl(siteUrl, config.hero?.image ?? config.hero?.backgroundImage),
    logo: absoluteUrl(siteUrl, config.logo),
    priceRange: seo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      postalCode: address.zip,
      addressLocality: address.city,
      addressCountry: "FR",
    },
    geo: coordinates && {
      "@type": "GeoCoordinates",
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
    },
    openingHoursSpecification: openingHours(config.hours),
    sameAs: Object.values(social).filter(Boolean),
    ...seo.schemaExtra,
  };

  // Zone d'intervention (artisans)
  if (config.zone?.type === "radius" && config.zone.radius && coordinates) {
    data.areaServed = {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: coordinates.latitude, longitude: coordinates.longitude },
      geoRadius: config.zone.radius,
    };
  }

  // Supprime les champs vides
  return JSON.parse(
    JSON.stringify(data, (_, value) => (Array.isArray(value) && value.length === 0 ? undefined : value))
  );
}

/** Données structurées d'une page de service : fil d'Ariane + service proposé. */
function buildServiceData(config, service, pageUrl) {
  const siteUrl = trimSlash(config.siteUrl);
  const home = siteUrl ? `${siteUrl}/` : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: home },
          { "@type": "ListItem", position: 2, name: config.services.title, item: home && `${home}#services` },
          { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        name: service.page.title,
        description: service.page.seoDescription ?? service.page.intro,
        url: pageUrl,
        areaServed: { "@type": "City", name: config.address.city },
        provider: {
          "@type": config.seo.schemaType ?? "LocalBusiness",
          name: config.company.name,
          telephone: config.company.phone,
          url: home,
        },
      },
    ],
  };
}

/** Titre et description propres à chaque page. */
export function pageMeta(config, url) {
  const { company, seo, footer, privacyPolicy, questionnaire } = config;
  const { mentions, privacy } = footer.legalLinks;

  if (url === "/404") {
    return { title: `Page introuvable — ${company.name}`, description: `Cette page n'existe pas sur le site ${company.name}.` };
  }
  if (url === mentions.path) {
    return { title: `Mentions légales — ${company.name}`, description: `Mentions légales du site ${company.name}.` };
  }
  if (url === privacy.path) {
    return {
      title: `${privacyPolicy.title} — ${company.name}`,
      description: `Comment ${company.name} traite vos données personnelles.`,
    };
  }
  const service = findServicePage(config, url);
  if (service) {
    return {
      title: service.page.seoTitle ?? `${service.page.title} — ${company.name}`,
      description: service.page.seoDescription ?? service.page.intro,
    };
  }
  if (questionnaire?.enabled && url === questionnaire.path) {
    return { title: `${questionnaire.title} — ${company.name}`, description: questionnaire.intro ?? seo.description };
  }
  return { title: seo.title, description: seo.description };
}

/** Bloc HTML à insérer dans <head>. */
export function buildHead(config, url) {
  const siteUrl = trimSlash(config.siteUrl);
  const { title, description } = pageMeta(config, url);
  const notFound = url === "/404";
  const canonical = siteUrl && !notFound ? `${siteUrl}${url === "/" ? "/" : url}` : undefined;
  const shareImage = absoluteUrl(siteUrl, config.seo.image ?? config.hero?.image ?? config.hero?.backgroundImage);
  const brand = config.theme?.primary;

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    // Démo en ligne : interdit le référencement par les moteurs de recherche
    // (et page 404 : jamais indexée)
    (config.demo || notFound) && `<meta name="robots" content="noindex${config.demo ? ", nofollow" : ""}" />`,
    canonical && `<link rel="canonical" href="${escapeHtml(canonical)}" />`,

    // Aperçus de partage (Open Graph / réseaux sociaux)
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:site_name" content="${escapeHtml(config.company.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    canonical && `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    shareImage && `<meta property="og:image" content="${escapeHtml(shareImage)}" />`,
    `<meta name="twitter:card" content="${shareImage ? "summary_large_image" : "summary"}" />`,

    // Icône d'onglet (logo du client, sinon logo généré) et couleur de la barre du navigateur mobile
    config.logo
      ? `<link rel="icon"${/\.svg($|\?)|^data:image\/svg/i.test(config.logo) ? ' type="image/svg+xml"' : ""} href="${escapeHtml(config.logo)}" />\n    <link rel="apple-touch-icon" href="${escapeHtml(config.logo)}" />`
      : `<link rel="icon" type="image/svg+xml" href="${generatedFavicon(config)}" />`,
    brand && `<meta name="theme-color" content="${escapeHtml(brand)}" />`,
    brand && `<style>:root{--brand:${escapeHtml(brand)}}</style>`,

    // Mesure d'audience sans cookies (Plausible / Umami), si activée dans client.js
    analyticsHeadTags(config),

    // Fiche entreprise pour Google (uniquement sur l'accueil)
    url === "/" && `<script type="application/ld+json">${safeJson(buildStructuredData(config))}</script>`,
    findServicePage(config, url) &&
      `<script type="application/ld+json">${safeJson(buildServiceData(config, findServicePage(config, url), canonical))}</script>`,
  ];

  return tags.filter(Boolean).join("\n    ");
}
