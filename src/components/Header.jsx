import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import Navbar from "./Navbar";
import ContactLinks from "./ContactLinks";
import Logo from "./Logo";
import siteConfig from "../config/site.config";

/**
 * Le menu complet s'affiche seulement s'il tient réellement à côté du nom
 * (la place dépend du nom du client, du nombre de sections et de la police du système).
 * Sinon → menu burger. Avant la première mesure, on se base sur la largeur d'écran (xl).
 */
function useNavFits(availableRef, requiredRef) {
  const [fits, setFits] = useState(null);

  useEffect(() => {
    const available = availableRef.current;
    const required = requiredRef.current;
    if (!available || !required) return;

    const observer = new ResizeObserver(() => {
      // +24 px de marge : le lien actif passe en gras et s'élargit légèrement
      setFits(required.scrollWidth + 24 <= available.clientWidth);
    });
    observer.observe(available);
    observer.observe(required);
    return () => observer.disconnect();
  }, [availableRef, requiredRef]);

  return fits;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { company } = siteConfig;

  const availableRef = useRef(null); // place disponible pour le menu
  const requiredRef = useRef(null); // copie invisible du menu, pour mesurer sa largeur
  const fits = useNavFits(availableRef, requiredRef);

  const desktopNavClass = fits === null ? "hidden xl:flex" : fits ? "flex" : "hidden";
  const burgerClass = fits === null ? "xl:hidden" : fits ? "hidden" : "";
  const showMobileMenu = menuOpen && fits !== true;

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="bg-white/80 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto flex items-center gap-6 px-4 py-3">
          {/* Logo + nom */}
          <Link to="/" className="flex items-center gap-3 min-w-0 font-bold text-lg" onClick={() => setMenuOpen(false)}>
            <Logo />
            <span className="min-w-0 flex flex-col leading-tight">
              <span className="text-gray-900 truncate">{company.name}</span>
              {company.tagline && (
                <span className="text-xs font-medium text-gray-500 truncate">{company.tagline}</span>
              )}
            </span>
          </Link>

          {/* Navigation desktop (occupe la place restante) */}
          <div ref={availableRef} className="relative flex-1 min-w-0 flex justify-end">
            <div className={`${desktopNavClass} items-center`}>
              <Navbar orientation="row" />
            </div>

            {/* Copie invisible servant uniquement à mesurer la largeur du menu */}
            <div
              ref={requiredRef}
              aria-hidden="true"
              inert
              className="absolute right-0 top-0 w-max invisible pointer-events-none h-0 overflow-hidden"
            >
              <Navbar orientation="row" measureOnly />
            </div>
          </div>

          {/* Coordonnées (très grands écrans) */}
          <ContactLinks
            className="hidden 2xl:flex flex-col text-sm text-gray-700 gap-1 shrink-0"
            linkClassName="hover:text-primary"
          />

          {/* Bouton menu burger */}
          <button
            type="button"
            className={`${burgerClass} shrink-0 text-2xl text-gray-900 p-2 -mr-2`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={showMobileMenu}
            aria-controls="mobile-menu"
            aria-label={showMobileMenu ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {showMobileMenu ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>

        {/* Menu burger déroulé */}
        {showMobileMenu && (
          <div id="mobile-menu" className="bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-md">
            <Navbar orientation="column" onNavigate={() => setMenuOpen(false)} />
            <ContactLinks
              className="flex flex-col items-center gap-2 py-4 text-sm text-gray-700"
              linkClassName="hover:text-primary"
            />
          </div>
        )}
      </div>
    </header>
  );
}
