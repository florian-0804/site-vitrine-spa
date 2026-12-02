import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import Navbar from "./Navbar";
import ContactLinks from "./ContactLinks";
import siteConfig from "../config/site.config";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { company, logo } = siteConfig;

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="bg-white/80 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 font-bold text-lg" onClick={() => setMenuOpen(false)}>
            {logo && (
              <img
                src={logo}
                alt=""
                width="40"
                height="40"
                className="w-10 h-10 rounded-full border border-gray-200 object-cover"
              />
            )}
            <span className="text-gray-900 whitespace-nowrap">{company.name}</span>
          </Link>

          {/* Navigation desktop */}
          <div className="hidden xl:flex items-center">
            <Navbar />
          </div>

          {/* Contact desktop */}
          <ContactLinks
            className="hidden 2xl:flex flex-col text-sm text-gray-700 gap-1 shrink-0"
            linkClassName="hover:text-primary"
          />

          {/* Bouton menu mobile */}
          <button
            type="button"
            className="xl:hidden text-2xl text-gray-900 p-2 -mr-2"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>

        {/* Menu mobile */}
        {menuOpen && (
          <div id="mobile-menu" className="xl:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-md">
            <Navbar onNavigate={() => setMenuOpen(false)} />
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
