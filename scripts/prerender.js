/**
 * Pré-rendu : transforme chaque page en vrai fichier HTML après `vite build`.
 * Google, Facebook, WhatsApp… lisent ainsi le contenu complet sans exécuter le JavaScript.
 *
 * Génère aussi sitemap.xml et robots.txt (si `siteUrl` est renseigné dans client.js).
 * En mode démo (VITE_DEMO=true) : pas de sitemap, et tout le site est marqué « noindex ».
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, head, routes, notFoundRoute, siteConfig } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

// Page 404 en plus des routes (absente du sitemap) : Netlify sert dist/404.html pour toute URL inconnue
for (const url of [...routes, notFoundRoute]) {
  const html = template
    .replace("<!--app-head-->", head(url))
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);

  // "/mentions-legales" → dist/mentions-legales.html (URL propre, sans "/" final)
  const file = path.join(distDir, url === "/" ? "index.html" : `${url.replace(/^\//, "")}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`  ✓ ${url.padEnd(32)} → ${path.relative(root, file)}`);
}

const siteUrl = (siteConfig.siteUrl ?? "").replace(/\/+$/, "");
if (siteConfig.demo) {
  // On laisse Google lire les pages pour qu'il voie le "noindex" (un Disallow l'en empêcherait),
  // et l'en-tête X-Robots-Tag (Netlify) couvre aussi les images et les autres fichiers.
  fs.writeFileSync(path.join(distDir, "robots.txt"), "User-agent: *\nAllow: /\n");
  fs.writeFileSync(path.join(distDir, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");
  console.log("  ✓ mode démo : noindex sur tout le site, pas de sitemap");
} else if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((url) => `  <url><loc>${siteUrl}${url}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(distDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  console.log("  ✓ sitemap.xml, robots.txt");
} else {
  console.warn("  ⚠ siteUrl vide dans client.js : pas de sitemap.xml ni d'URL canonique.");
}

fs.rmSync(ssrDir, { recursive: true, force: true });
