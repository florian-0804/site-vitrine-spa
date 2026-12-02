import { BsFillTelephoneFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import siteConfig from "../config/site.config";
import { toTelHref } from "../utils/phone";

/** Téléphone + e-mail cliquables (header, menu mobile, footer). */
export default function ContactLinks({ className = "", linkClassName = "" }) {
  const { phone, mail } = siteConfig.company;

  return (
    <div className={className}>
      {phone && (
        <a href={toTelHref(phone)} className={`flex items-center gap-2 transition ${linkClassName}`}>
          <BsFillTelephoneFill aria-hidden="true" />
          <span>{phone}</span>
        </a>
      )}
      {mail && (
        <a href={`mailto:${mail}`} className={`flex items-center gap-2 transition ${linkClassName}`}>
          <MdEmail aria-hidden="true" />
          <span>{mail}</span>
        </a>
      )}
    </div>
  );
}
