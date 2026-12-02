import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { sectionComponents } from "../config/sectionsConfig";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";

export default function HomePage() {
  const location = useLocation();

  // Arrivée depuis une autre page via le menu : on défile vers la section demandée
  useEffect(() => {
    if (location.state?.scrollTo) {
      const timer = setTimeout(() => scrollToSection(location.state.scrollTo), 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    // reducedMotion="user" : animations désactivées si l'utilisateur l'a demandé dans son OS
    <MotionConfig reducedMotion="user">
      <div className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
        {siteConfig.sections
          .filter((section) => section.enabled && sectionComponents[section.id])
          .map((section, index) => {
            const Section = sectionComponents[section.id];

            // Le hero est visible immédiatement : pas d'animation d'apparition
            if (index === 0) return <Section key={section.id} />;

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Section />
              </motion.div>
            );
          })}
      </div>
    </MotionConfig>
  );
}
