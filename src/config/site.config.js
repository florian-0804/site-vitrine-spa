/**
 * Configuration finale du site = base commune + preset métier + données client.
 * Ne pas modifier : tout se règle dans `client.js`.
 */
import client from "@client"; // client choisi (VITE_CLIENT) ou client.js modèle : voir vite.config.js
import basePreset from "./presets/base";
import artisan from "./presets/artisan";
import coiffeur from "./presets/coiffeur";
import restaurant from "./presets/restaurant";
import psychologue from "./presets/psychologue";
import web from "./presets/web";
import { demoProfiles } from "./demo-profiles";
import { deepMerge } from "../utils/deepMerge";
import { activeAnalytics, analyticsPrivacySection } from "../utils/analytics";

const presets = { artisan, coiffeur, restaurant, psychologue, web };

// Démo d'un autre métier sans toucher client.js :
//   npm run dev:restaurant   (ou : vite --mode restaurant)
const { MODE, DEV, VITE_PRESET, VITE_DEMO, VITE_SITE_URL } = import.meta.env;
const presetName = VITE_PRESET || (presets[MODE] ? MODE : client.preset);

const presetFactory = presets[presetName];
if (!presetFactory) {
  throw new Error(
    `Preset "${presetName}" inconnu. Valeurs possibles : ${Object.keys(presets).join(", ")}`
  );
}

// Démos publiques (VITE_DEMO_PROFIL=true) et `npm run dev:<métier>` : identité fictive du métier
// (accès direct à import.meta.env : au build d'un site client, la condition vaut false et les
// identités fictives ne sont pas embarquées)
const useDemoProfile =
  import.meta.env.VITE_DEMO_PROFIL === "true" || (import.meta.env.DEV && import.meta.env.MODE === presetName);
const source = useDemoProfile && demoProfiles[presetName] ? deepMerge(client, demoProfiles[presetName]) : client;

// eslint-disable-next-line no-unused-vars
const { preset, overrides, demo, ...identity } = source;

let siteConfig = [basePreset(source), presetFactory(source), identity, overrides].reduce(
  (acc, part) => deepMerge(acc, part ?? {}),
  {}
);

// Lien de réservation externe (Planity, TheFork…) : il remplace le formulaire
// sur le bouton principal du hero et sur la barre mobile.
if (siteConfig.booking?.url) {
  siteConfig = deepMerge(siteConfig, {
    hero: { primaryButton: { label: siteConfig.booking.label, href: siteConfig.booking.url } },
    cta: { contactHref: siteConfig.booking.url },
  });
}

// Démo en ligne (Netlify…) : VITE_DEMO=true → le site n'est pas référencé par Google.
// Un vrai site hébergé sur Netlify met `demo: false` dans client.js (prioritaire).
// VITE_SITE_URL remplace siteUrl (rempli automatiquement sur Netlify, voir vite.config.js).
siteConfig = deepMerge(siteConfig, {
  demo: typeof demo === "boolean" ? demo : VITE_DEMO === "true",
  // Métier du site et démo publique d'un métier (panneau « Personnaliser » : bouton vers le questionnaire)
  presetName,
  publicDemo: Boolean(useDemoProfile && demoProfiles[presetName]),
  ...(VITE_SITE_URL && { siteUrl: VITE_SITE_URL }),
});

// Mesure d'audience active : la politique de confidentialité le mentionne automatiquement
const analytics = activeAnalytics(siteConfig);
if (analytics) {
  const sections = siteConfig.privacyPolicy.sections.map((section) =>
    section.id === "processors" ? { ...section, items: [...section.items, analytics.processor] } : section
  );
  const cookiesIndex = sections.findIndex((section) => section.id === "cookies");
  sections.splice(cookiesIndex === -1 ? sections.length : cookiesIndex, 0, analyticsPrivacySection(analytics));
  siteConfig = { ...siteConfig, privacyPolicy: { ...siteConfig.privacyPolicy, sections } };
}

export default siteConfig;
