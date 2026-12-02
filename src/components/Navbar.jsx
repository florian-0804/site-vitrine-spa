import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sectionComponents } from "../config/sectionsConfig";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";

const navSections = siteConfig.sections.filter(
  (section) => section.enabled && sectionComponents[section.id]
);

export default function Navbar({ onNavigate }) {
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
    if (!isHome) return;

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
  }, [isHome]);

  return (
    <nav aria-label="Navigation principale">
      <ul className="flex flex-col xl:flex-row items-center xl:gap-5 2xl:gap-6">
        {navSections.map(({ id, label }) => {
          const active = isHome && activeId === id;
          return (
            <li key={id}>
              <a
                href={`/#${id}`}
                onClick={(event) => handleClick(event, id)}
                aria-current={active ? "location" : undefined}
                className={`relative block py-2 xl:py-0 whitespace-nowrap transition ${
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
      </ul>
    </nav>
  );
}
