import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import StickyCTA from "./components/StickyCTA";
import HomePage from "./pages/HomePage";
import MentionsLegales from "./pages/MentionsLegales";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Questionnaire from "./pages/Questionnaire";
import ServicePage from "./pages/ServicePage";
import NotFound from "./pages/NotFound";
import { servicePages } from "./utils/servicePages";
import siteConfig from "./config/site.config";
import { useHydrated } from "./utils/useHydrated";
import { activeAnalytics } from "./utils/analytics";
import { useTheme } from "./utils/themeStore";
import AnalyticsEvents from "./components/AnalyticsEvents";

const analyticsEnabled = Boolean(activeAnalytics(siteConfig));

// Panneau « Personnaliser » : seulement sur les démos en ligne et en développement.
// Chargé à part : il n'alourdit jamais le site d'un client.
const DemoPanel =
  siteConfig.demo || import.meta.env.DEV ? lazy(() => import("./components/DemoPanel")) : null;

const { legalLinks } = siteConfig.footer;

/** Application complète. Le routeur est fourni par main.jsx (navigateur) ou entry-server.jsx (pré-rendu). */
export default function App() {
  const hydrated = useHydrated();
  const { background } = useTheme();

  return (
    // data-ambiance : pilote tout le style de l'ambiance (fond, cartes, séparations) via index.css
    <div data-ambiance={background} className="relative bg-white min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
        >
          Aller au contenu
        </a>

        <ScrollToTop />
        <Header />

        <main id="main" className="pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path={legalLinks.mentions.path} element={<MentionsLegales />} />
            <Route path={legalLinks.privacy.path} element={<PrivacyPolicy />} />
            {servicePages(siteConfig).map((service) => (
              <Route key={service.id} path={service.path} element={<ServicePage serviceId={service.id} />} />
            ))}
            {siteConfig.questionnaire?.enabled && (
              <Route path={siteConfig.questionnaire.path} element={<Questionnaire />} />
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <StickyCTA />
        {analyticsEnabled && <AnalyticsEvents />}
        {DemoPanel && hydrated && (
          <Suspense fallback={null}>
            <DemoPanel />
          </Suspense>
        )}
    </div>
  );
}
