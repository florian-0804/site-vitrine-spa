import siteConfig from "../config/site.config";
import { initials } from "../utils/initials";
import Picture from "./Picture";

/**
 * Logo du site.
 * - Si le client fournit un logo (`logo` dans client.js) → son image
 *   (photo ou PNG : découpée en rond ; SVG : affiché tel quel).
 * - Sinon → pastille aux couleurs de la marque avec le symbole du métier
 *   (`logoMark` du preset : icône ou texte), ou à défaut les initiales.
 */
export default function Logo({ className = "w-10 h-10" }) {
  const { logo, logoMark = {}, company } = siteConfig;

  // Logo vectoriel (SVG) : affiché tel quel, sans découpe ronde (sa forme fait partie du logo)
  const isSvg = typeof logo === "string" && /\.svg($|\?)|^data:image\/svg/i.test(logo);

  if (logo && isSvg) {
    return <img src={logo} alt="" width="40" height="40" className={`${className} shrink-0 object-contain`} />;
  }

  if (logo) {
    return (
      <Picture
        src={logo}
        alt=""
        sizes="40px"
        width="40"
        height="40"
        className={`${className} shrink-0 rounded-full border border-gray-200 object-cover`}
      />
    );
  }

  const Icon = logoMark.icon;

  return (
    <span
      aria-hidden="true"
      className={`${className} shrink-0 rounded-full bg-primary text-white flex items-center justify-center shadow-sm`}
    >
      {Icon ? (
        <Icon className="w-1/2 h-1/2" />
      ) : (
        <span className="font-serif text-xl leading-none">{logoMark.text ?? initials(company.name)}</span>
      )}
    </span>
  );
}
