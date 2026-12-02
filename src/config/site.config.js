/**
 * Configuration finale du site = base commune + preset métier + données client.
 * Ne pas modifier : tout se règle dans `client.js`.
 */
import client from "./client";
import basePreset from "./presets/base";
import artisan from "./presets/artisan";
import coiffeur from "./presets/coiffeur";
import restaurant from "./presets/restaurant";
import psychologue from "./presets/psychologue";
import { deepMerge } from "../utils/deepMerge";

const presets = { artisan, coiffeur, restaurant, psychologue };

// Démo d'un autre métier sans toucher client.js :
//   npm run dev:restaurant   (ou : vite --mode restaurant)
const { MODE, VITE_PRESET } = import.meta.env;
const presetName = VITE_PRESET || (presets[MODE] ? MODE : client.preset);

const presetFactory = presets[presetName];
if (!presetFactory) {
  throw new Error(
    `Preset "${presetName}" inconnu. Valeurs possibles : ${Object.keys(presets).join(", ")}`
  );
}

// eslint-disable-next-line no-unused-vars
const { preset, overrides, ...identity } = client;

let siteConfig = [basePreset(client), presetFactory(client), identity, overrides].reduce(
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

export default siteConfig;
