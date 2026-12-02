import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Reveal from "../components/Reveal";
import { sectionComponents } from "../config/sectionsConfig";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";
import { usePageTitle } from "../utils/usePageTitle";

export default function HomePage() {
  const location = useLocation();
  usePageTitle(siteConfig.seo.title);

  // Arrivée depuis une autre page via le menu : on défile vers la section demandée
  useEffect(() => {
    if (location.state?.scrollTo) {
      const timer = setTimeout(() => scrollToSection(location.state.scrollTo), 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
      {siteConfig.sections
        .filter((section) => section.enabled && sectionComponents[section.id])
        .map((section, index) => {
          const Section = sectionComponents[section.id];

          // Le hero est visible immédiatement : pas d'animation d'apparition
          if (index === 0) return <Section key={section.id} />;

          return (
            <Reveal key={section.id}>
              <Section />
            </Reveal>
          );
        })}
    </div>
  );
}
