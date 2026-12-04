import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Reveal from "../components/Reveal";
import PageBackdrop from "../components/PageBackdrop";
import { sectionComponents } from "../config/sectionsConfig";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";
import { usePageTitle } from "../utils/usePageTitle";
import { useTheme } from "../utils/themeStore";

export default function HomePage() {
  const location = useLocation();
  usePageTitle(siteConfig.seo.title);
  const { background } = useTheme();

  // Arrivée depuis une autre page via le menu : on défile vers la section demandée
  useEffect(() => {
    if (location.state?.scrollTo) {
      const timer = setTimeout(() => scrollToSection(location.state.scrollTo), 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const sections = siteConfig.sections.filter((section) => section.enabled && sectionComponents[section.id]);

  return (
    <div className="relative isolate overflow-hidden">
      {/* Fond continu de toute la page : aucune séparation visible entre les sections */}
      <PageBackdrop ambiance={background} count={Math.max(3, sections.length - 1)} />

      {sections.map((section, index) => {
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
