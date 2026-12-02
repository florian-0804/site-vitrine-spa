import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import siteConfig from "./config/site.config";

// Couleur de marque du client → variable CSS utilisée par tout le thème
if (siteConfig.theme?.primary) {
  document.documentElement.style.setProperty("--brand", siteConfig.theme.primary);
}

// Titre de l'onglet et description pour les moteurs de recherche
document.title = siteConfig.seo.title;
document.querySelector('meta[name="description"]')?.setAttribute("content", siteConfig.seo.description);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
