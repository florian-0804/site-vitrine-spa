import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import ContactLinks from "./ContactLinks";
import siteConfig from "../config/site.config";
import { formatAddress } from "../utils/address";

const SOCIAL_NETWORKS = [
  { key: "facebook", label: "Facebook", icon: FaFacebookF },
  { key: "instagram", label: "Instagram", icon: FaInstagram },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedinIn },
];

// Année figée au moment du build (évite un écart avec le HTML pré-généré)
const YEAR = new Date().getFullYear();

export default function Footer() {
  const { company, address, social = {}, footer } = siteConfig;
  const socialLinks = SOCIAL_NETWORKS.filter(({ key }) => social[key]);

  return (
    // pb-24 sur mobile : laisse la place à la barre d'appel fixe
    <footer className="bg-gray-900 text-white pt-12 pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        <div className="text-center md:text-left flex flex-col gap-2">
          <p className="font-semibold">{company.name}</p>
          <address className="not-italic text-sm text-gray-400">
            {formatAddress(address)}
          </address>
          <p className="text-sm text-gray-400">
            © {YEAR} {company.name}. {footer.copyright}
          </p>
          <div className="flex flex-col md:flex-row gap-2 md:gap-4 text-gray-400 text-sm">
            <Link to={footer.legalLinks.mentions.path} className="hover:text-white transition-colors">
              {footer.legalLinks.mentions.label}
            </Link>
            <Link to={footer.legalLinks.privacy.path} className="hover:text-white transition-colors">
              {footer.legalLinks.privacy.label}
            </Link>
          </div>
        </div>

        <ContactLinks
          className="flex flex-col items-center md:items-start gap-2 text-sm"
          linkClassName="hover:text-gray-300"
        />

        {socialLinks.length > 0 && (
          <ul className="flex gap-4">
            {socialLinks.map(({ key, label, icon: Icon }) => (
              <li key={key}>
                <a
                  href={social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (nouvel onglet)`}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-primary transition"
                >
                  <Icon aria-hidden="true" className="w-5 h-5" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
