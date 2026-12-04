import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionBackdrop from "../components/SectionBackdrop";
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

  const sections = siteConfig.sections.filter((section) => section.enabled && sectionComponents[section.id]);

  return (
    <div className="relative bg-white overflow-hidden">
      {sections.map((section, index) => {
        const Section = sectionComponents[section.id];

        // Le hero est visible immédiatement : ni fond décoratif ni animation d'apparition
        if (index === 0) return <Section key={section.id} />;

        return (
          <SectionBackdrop
            key={section.id}
            ambiance={siteConfig.theme?.background}
            position={index}
            isLast={index === sections.length - 1}
          >
            <Reveal>
              <Section />
            </Reveal>
          </SectionBackdrop>
        );
      })}
    </div>
  );
}
