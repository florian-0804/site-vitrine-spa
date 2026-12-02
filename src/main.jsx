import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import siteConfig from "./config/site.config";

// Couleur de marque (déjà présente dans le HTML pré-généré ; utile en mode dev)
if (siteConfig.theme?.primary) {
  document.documentElement.style.setProperty("--brand", siteConfig.theme.primary);
}

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const container = document.getElementById("root");

// Page pré-générée (npm run build) : React "réveille" le HTML existant.
// Mode dev (npm run dev) : rendu classique.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  document.title = siteConfig.seo.title;
  createRoot(container).render(app);
}
