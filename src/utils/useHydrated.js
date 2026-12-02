import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * `false` pendant le pré-rendu et l'hydratation, puis `true` dans le navigateur.
 * Sert à n'afficher qu'après chargement ce qui dépend de l'heure ou du navigateur
 * (évite les écarts entre le HTML pré-généré et l'affichage réel).
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true, // navigateur
    () => false // pré-rendu + hydratation
  );
}
