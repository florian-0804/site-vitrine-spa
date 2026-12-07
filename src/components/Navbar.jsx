import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { sectionComponents } from "../config/sectionsConfig";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";

const navSections = siteConfig.sections.filter(
  (section) => section.enabled && sectionComponents[section.id]
);

// Pages supplémentaires affichées dans le menu (ex. { label: "Questionnaire", path: "/questionnaire" })
const navLinks = siteConfig.navLinks ?? [];

/**
 * @param orientation "row" (menu horizontal) ou "column" (menu burger)
 * @param measureOnly copie invisible utilisée par le Header pour mesurer la largeur du menu
 */
export default function Navbar({ onNavigate, orientation = "row", measureOnly = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState(null);
  const isHome = location.pathname === "/";

  const handleClick = (event, id) => {
    event.preventDefault();
    if (isHome) {
      scrollToSection(id);
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
    onNavigate?.();
  };

  // Surligne la section visible à l'écran
  useEffect(() => {
    if (!isHome || measureOnly) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    const raf = requestAnimationFrame(() => {
      navSections.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [isHome, measureOnly]);

  return (
    <nav aria-label={measureOnly ? undefined : "Navigation principale"}>
      <ul className={orientation === "row" ? "flex flex-row items-center gap-5" : "flex flex-col items-center"}>
        {navSections.map(({ id, label }) => {
          const active = isHome && activeId === id;
          return (
            <li key={id}>
              <a
                href={`/#${id}`}
                onClick={(event) => handleClick(event, id)}
                aria-current={active ? "location" : undefined}
                className={`relative block whitespace-nowrap transition ${orientation === "row" ? "" : "py-2"} ${
                  active ? "text-primary-dark font-semibold" : "text-gray-700 hover:text-primary-dark"
                }`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -bottom-1 h-[2px] w-full bg-primary origin-left transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          );
        })}
        {navLinks.map(({ label, path }) => {
          const active = location.pathname === path;
          return (
            <li key={path}>
              <Link
                to={path}
                onClick={() => onNavigate?.()}
                aria-current={active ? "page" : undefined}
                tabIndex={measureOnly ? -1 : undefined}
                className={`block whitespace-nowrap rounded-full border px-4 py-1.5 transition ${orientation === "row" ? "" : "my-2"} ${
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-primary/40 text-primary-dark hover:bg-primary hover:text-white"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
