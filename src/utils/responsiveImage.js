/**
 * Images allégées : règles partagées entre le composant <Picture> (navigateur et pré-rendu)
 * et le plugin Vite qui fabrique les fichiers au build (scripts/responsive-images.js).
 *
 * Pour chaque photo du site (/assets/photo-a1b2c3.jpg), le build crée :
 *   /assets/photo-a1b2c3-480.avif   /assets/photo-a1b2c3-480.webp
 *   /assets/photo-a1b2c3-960.avif   /assets/photo-a1b2c3-960.webp
 *   …
 * et le navigateur télécharge seulement la taille et le format qui lui conviennent.
 */

/** Largeurs générées (px). La plus grande correspond à la limite de `npm run images`. */
export const IMAGE_WIDTHS = [480, 960, 1440, 1920];

/** Formats modernes, du plus léger au plus compatible (l'original reste en secours). */
export const IMAGE_FORMATS = ["avif", "webp"];

/** Photos concernées : fichiers produits par Vite dans /assets (pas les SVG ni les images intégrées). */
export const RESPONSIVE_SOURCE = /^\/assets\/[^/]+\.(jpe?g|png|webp)$/i;

/** "/assets/photo-a1b2c3.jpg" + 480 + "avif" → "/assets/photo-a1b2c3-480.avif" */
export const variantPath = (src, width, format) => src.replace(/\.[^./]+$/, `-${width}.${format}`);

/** Sources <source> d'une photo, ou null si elle n'est pas concernée. */
export function responsiveSources(src) {
  if (typeof src !== "string" || !RESPONSIVE_SOURCE.test(src)) return null;
  return IMAGE_FORMATS.map((format) => ({
    type: `image/${format}`,
    srcSet: IMAGE_WIDTHS.map((width) => `${variantPath(src, width, format)} ${width}w`).join(", "),
  }));
}
