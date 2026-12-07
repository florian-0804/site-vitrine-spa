import { useLocation, useNavigate } from "react-router-dom";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaRegEnvelope } from "react-icons/fa";
import { toTelHref } from "../utils/phone";
import { scrollToSection } from "../utils/scrollToSection";
import siteConfig from "../config/site.config";

/** Barre "Appeler / Contact" fixée en bas de l'écran, sur mobile uniquement. */
export default function StickyCTA() {
  const { company, cta } = siteConfig;
  const location = useLocation();
  const navigate = useNavigate();

  if (!cta?.enableStickyCTA) return null;

  // Lien interne (ex. "/questionnaire"), lien externe (réservation en ligne) ou section Contact
  const internal = cta.contactHref?.startsWith("/");
  const external = Boolean(cta.contactHref) && !internal;

  const goToContact = (event) => {
    if (external) return; // lien de réservation externe : comportement normal
    event.preventDefault();
    if (internal) return navigate(cta.contactHref);
    if (location.pathname === "/") scrollToSection(cta.contactAnchor);
    else navigate("/", { state: { scrollTo: cta.contactAnchor } });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-primary text-white flex shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
      {cta.showCall && company.phone && (
        <a
          href={toTelHref(company.phone)}
          className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold border-r border-white/20 active:bg-primary-dark"
        >
          <BsFillTelephoneFill aria-hidden="true" />
          {cta.callLabel}
        </a>
      )}
      {cta.showContact && (
        <a
          href={cta.contactHref ?? `/#${cta.contactAnchor}`}
          onClick={goToContact}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold active:bg-primary-dark"
        >
          <FaRegEnvelope aria-hidden="true" />
          {cta.contactLabel}
        </a>
      )}
    </div>
  );
}
