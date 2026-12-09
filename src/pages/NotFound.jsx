import { Link } from "react-router-dom";
import PageBackdrop from "../components/PageBackdrop";
import siteConfig from "../config/site.config";
import { usePageTitle } from "../utils/usePageTitle";
import { useTheme } from "../utils/themeStore";

/**
 * Page 404 : pré-générée en dist/404.html au build.
 * Netlify la sert automatiquement (avec le bon code 404) ; sur Apache, voir ErrorDocument dans .htaccess.
 */
export default function NotFound() {
  const { company, cta } = siteConfig;
  const { background } = useTheme();
  usePageTitle(`Page introuvable — ${company.name}`);

  return (
    <div className="relative isolate overflow-hidden py-24 px-6">
      <PageBackdrop ambiance={background} count={3} />
      <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-6">
        <p className="text-7xl font-bold text-primary">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Page introuvable</h1>
        <p className="text-gray-700">
          La page demandée n'existe pas ou a été déplacée. Vous pouvez revenir à l'accueil
          {company.phone ? " ou nous appeler directement." : "."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-8 py-3 rounded-lg bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:bg-primary-dark transition"
          >
            Retour à l'accueil
          </Link>
          {company.phone && (
            <a
              href={`tel:${company.phone.replace(/[^\d+]/g, "")}`}
              className="px-8 py-3 rounded-lg border border-gray-300 bg-white font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              {cta?.callLabel ?? "Appeler"} {company.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
