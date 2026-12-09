import { preload } from "react-dom";
import { responsiveSources } from "../utils/responsiveImage";

// Image transparente de 1 pixel (aucune requête réseau)
const EMPTY_IMAGE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * Photo allégée : remplace <img> pour toutes les photos du site.
 * Au build, le navigateur reçoit des versions AVIF / WebP en plusieurs largeurs
 * (voir scripts/responsive-images.js) et télécharge seulement celle qui lui convient.
 *
 * - `sizes` : largeur d'affichage de la photo, pour que le navigateur choisisse la bonne taille
 *   (ex. "100vw" pleine largeur, "448px" pour une carte de largeur fixe) ;
 * - `hideBelow` : largeur d'écran (px) en dessous de laquelle la photo est masquée par le CSS ;
 *   elle n'est alors pas téléchargée du tout ;
 * - les autres props (alt, className, loading…) vont à <img>.
 */
export default function Picture({ src, sizes = "100vw", hideBelow, alt = "", ...imgProps }) {
  // En développement, les versions allégées n'existent pas encore : photo originale
  const sources = import.meta.env.PROD ? responsiveSources(src) : null;
  const img = <img src={src} alt={alt} {...imgProps} />;

  if (!sources && !hideBelow) return img;

  // Photo prioritaire (haut de page) : préchargée dans sa version allégée, comme React le fait
  // tout seul pour une simple <img>. Les navigateurs sans AVIF ignorent ce préchargement.
  if (sources && imgProps.fetchPriority === "high" && !hideBelow) {
    preload(src, { as: "image", type: sources[0].type, imageSrcSet: sources[0].srcSet, imageSizes: sizes, fetchPriority: "high" });
  }

  return (
    // display: contents → <picture> n'influence pas la mise en page, seule <img> compte
    <picture className="contents">
      {hideBelow && <source media={`(max-width: ${hideBelow - 1}px)`} srcSet={EMPTY_IMAGE} />}
      {sources?.map(({ type, srcSet }) => (
        <source key={type} type={type} srcSet={srcSet} sizes={sizes} />
      ))}
      {img}
    </picture>
  );
}
