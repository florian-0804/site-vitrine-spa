import { useEffect } from "react";
import { trackEvent } from "../utils/analytics";
import siteConfig from "../config/site.config";

/**
 * Compte automatiquement les clics importants, sans modifier chaque bouton :
 * téléphone, e-mail, réservation en ligne, itinéraire, et tout élément
 * portant data-analytics-event="Nom" (+ data-analytics-label facultatif).
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    const bookingUrl = siteConfig.booking?.url;

    const onClick = (event) => {
      const link = event.target.closest?.("a, button, [data-analytics-event]");
      if (!link) return;

      const custom = link.closest("[data-analytics-event]");
      if (custom) {
        const label = custom.getAttribute("data-analytics-label");
        return trackEvent(custom.getAttribute("data-analytics-event"), label ? { label } : undefined);
      }

      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackEvent("Appel");
      else if (href.startsWith("mailto:")) trackEvent("E-mail");
      else if (bookingUrl && href === bookingUrl) trackEvent("Réservation");
      else if (href.startsWith("https://www.google.com/maps/dir/")) trackEvent("Itinéraire");
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
