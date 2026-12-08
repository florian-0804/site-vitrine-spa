import { useSyncExternalStore } from "react";
import siteConfig from "../config/site.config";
import { normalizeAmbiance } from "../config/palette";

/**
 * Thème modifiable en direct (couleur + ambiance de fond), utilisé par le panneau
 * de personnalisation des démos. Sur un site client, il garde simplement les valeurs
 * de la configuration et ne change jamais.
 */
const initial = {
  primary: siteConfig.theme?.primary,
  background: normalizeAmbiance(siteConfig.theme?.background),
};

let state = initial;
const listeners = new Set();

function applyToPage({ primary }) {
  if (typeof document === "undefined" || !primary) return;
  document.documentElement.style.setProperty("--brand", primary);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", primary);
}

export const themeStore = {
  initial,
  get: () => state,
  set(patch) {
    state = { ...state, ...patch };
    applyToPage(state);
    listeners.forEach((listener) => listener());
  },
  reset() {
    this.set(initial);
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

/** Thème courant. Pendant le pré-rendu et l'hydratation : valeurs de la configuration. */
export function useTheme() {
  return useSyncExternalStore(themeStore.subscribe, themeStore.get, () => initial);
}
