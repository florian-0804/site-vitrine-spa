import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import StickyCTA from "./components/StickyCTA";
import HomePage from "./pages/HomePage";
import MentionsLegales from "./pages/MentionsLegales";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import siteConfig from "./config/site.config";

const { legalLinks } = siteConfig.footer;

/** Application complète. Le routeur est fourni par main.jsx (navigateur) ou entry-server.jsx (pré-rendu). */
export default function App() {
  return (
    <div className="relative bg-gray-50 min-h-screen">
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
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
        <StickyCTA />
    </div>
  );
}
