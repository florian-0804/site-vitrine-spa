import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import Navbar from "./Navbar";
import ContactLinks from "./ContactLinks";
import Logo from "./Logo";
import siteConfig from "../config/site.config";

/** Espace minimal entre le menu centré et le nom / les coordonnées, de chaque côté (px). */
const NAV_BREATHING = 40;

/** Largeur naturelle d'un bloc, texte tronqué compris (le nom du client peut être coupé par « … »). */
function naturalWidth(element) {
  if (!element || element.offsetParent === null) return 0;
  const truncated = [...element.querySelectorAll(".truncate")].map((span) => span.scrollWidth - span.clientWidth);
  return element.getBoundingClientRect().width + Math.max(0, ...truncated);
}

/**
 * Disposition du menu selon la place réelle (nom du client, nombre de sections, police, zoom) :
 * - "center"  : menu centré sur la page (le plus élégant) ;
 * - "between" : menu centré dans l'espace entre le nom et le bord droit ;
 * - "burger"  : menu burger.
 * Toujours avec une marge confortable de chaque côté. Avant la première mesure : null
 * (on se base alors sur la largeur d'écran, xl).
 */
function useNavLayout(containerRef, requiredRef, leftRef, rightRef) {
  const [layout, setLayout] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    const required = requiredRef.current;
    if (!container || !required) return;

    const update = () => {
      const style = getComputedStyle(container);
      const inner = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const left = naturalWidth(leftRef.current);
      const right = naturalWidth(rightRef.current);
      // +16 px : le lien actif passe en gras et s'élargit légèrement
      const nav = required.scrollWidth + 16;
      // Centré sur la page : il faut de chaque côté la place du plus large des deux blocs latéraux
      if (nav + 2 * (Math.max(left, right) + NAV_BREATHING) <= inner) setLayout("center");
      else if (nav + left + right + 2 * NAV_BREATHING <= inner) setLayout("between");
      else setLayout("burger");
    };

    // Taille des blocs, fenêtre (zoom du navigateur compris) et chargement des polices
    const observer = new ResizeObserver(update);
    [container, required, leftRef.current, rightRef.current].forEach((el) => el && observer.observe(el));
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [containerRef, requiredRef, leftRef, rightRef]);

  return layout;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { company } = siteConfig;

  const containerRef = useRef(null); // ligne de l'en-tête
  const requiredRef = useRef(null); // copie invisible du menu, pour mesurer sa largeur
  const leftRef = useRef(null); // logo + nom
  const rightRef = useRef(null); // coordonnées (très grands écrans)
  const layout = useNavLayout(containerRef, requiredRef, leftRef, rightRef);
  const fits = layout === null ? null : layout !== "burger";
  const columns =
    layout === "between"
      ? "grid-cols-[auto_minmax(0,1fr)_auto]"
      : "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]";

  const desktopNavClass = fits === null ? "hidden xl:flex" : fits ? "flex" : "hidden";
  const burgerClass = fits === null ? "xl:hidden" : fits ? "hidden" : "";
  const showMobileMenu = menuOpen && fits !== true;

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="bg-white/80 backdrop-blur-md shadow-md">
        {/* 3 colonnes : nom à gauche, menu au centre, coordonnées ou burger à droite */}
        <div
          ref={containerRef}
          className={`max-w-7xl mx-auto grid ${columns} items-center gap-6 px-4 py-3`}
        >
          {/* Logo + nom */}
          <Link
            ref={leftRef}
            to="/"
            className="flex items-center gap-3 min-w-0 w-fit max-w-full font-bold text-lg"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
            <span className="min-w-0 flex flex-col leading-tight">
              <span className="text-gray-900 truncate">{company.name}</span>
              {company.tagline && (
                <span className="text-xs font-medium text-gray-500 truncate">{company.tagline}</span>
              )}
            </span>
          </Link>

          {/* Navigation desktop, centrée */}
          <div className="relative flex justify-center">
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

          <div className="flex items-center justify-end gap-4 min-w-0">
            {/* Coordonnées (très grands écrans) */}
            <div ref={rightRef} className="hidden 2xl:block shrink-0">
              <ContactLinks className="flex flex-col text-sm text-gray-700 gap-1" linkClassName="hover:text-primary" />
            </div>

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
