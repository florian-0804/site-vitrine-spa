import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    // Ne pas remonter en haut si on navigue vers une section précise
    if (!state?.scrollTo) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, state]);

  return null;
}
