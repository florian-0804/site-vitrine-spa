/**
 * Point d'entrée du pré-rendu (utilisé uniquement par scripts/prerender.js au build).
 * Génère le HTML de chaque page pour que Google lise le contenu sans exécuter le JavaScript.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";
import siteConfig from "./config/site.config";
import { buildHead } from "./seo/head";
import { servicePages } from "./utils/servicePages";

export { siteConfig };

export const routes = [
  "/",
  siteConfig.footer.legalLinks.mentions.path,
  siteConfig.footer.legalLinks.privacy.path,
  ...servicePages(siteConfig).map((service) => service.path),
  ...(siteConfig.questionnaire?.enabled ? [siteConfig.questionnaire.path] : []),
];

/** Page 404 : générée à part (dist/404.html), jamais dans le sitemap. */
export const notFoundRoute = "/404";

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

export function head(url) {
  return buildHead(siteConfig, url);
}
