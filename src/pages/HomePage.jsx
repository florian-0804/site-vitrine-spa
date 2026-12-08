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
      {/* Fond de la page selon l'ambiance (halos, grain…) */}
      <PageBackdrop ambiance={background} count={Math.max(3, sections.length - 1)} />

      {sections.map((section, index) => {
        const Section = sectionComponents[section.id];

        // Chaque section est posée sur une « bande » : selon l'ambiance, les bandes alternent
        // de couleur (Épuré, Contraste), reçoivent motifs et vagues (Ludique) ou restent transparentes.
        // band-a / band-b : alternance 1 sur 2 ; band-m0/1/2 : cycle de 3 (Ludique).
        const band = `band band-${index % 2 ? "a" : "b"} band-m${index % 3}`;

        // Le hero est visible immédiatement : pas d'animation d'apparition
        if (index === 0) {
          return (
            <div key={section.id} className={`${band} band-first`}>
              <Section />
            </div>
          );
        }

        return (
          <div key={section.id} className={band}>
            <Reveal>
              <Section />
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}
