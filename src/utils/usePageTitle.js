import { useEffect } from "react";

/** Met à jour le titre de l'onglet lors de la navigation côté client. */
export function usePageTitle(title) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}
