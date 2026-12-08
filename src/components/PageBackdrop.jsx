import { normalizeAmbiance } from "../config/palette";

/**
 * Fond décoratif de toute la page, selon l'ambiance du site (`theme.background`).
 * Les couleurs de fond sont dans index.css (classe `backdrop`, section « Ambiances ») ;
 * ce composant ajoute seulement les halos de couleur d'Aurora.
 *
 * Sur l'accueil, les sections reposent en plus sur des « bandes » (voir HomePage) :
 * Épuré, Ludique et Contraste les colorent, Aurora et Atelier les laissent transparentes.
 */
const HALOS = ["halo-brand", "halo-accent", "halo-third"];

export default function PageBackdrop({ ambiance = "epure", count = 6 }) {
  const name = normalizeAmbiance(ambiance);

  return (
    <div aria-hidden="true" className="backdrop absolute inset-0 -z-10 overflow-hidden">
      {name === "aurora" &&
        Array.from({ length: count + 1 }, (_, i) => {
          // Répartis régulièrement sur la hauteur, en alternant gauche / droite
          const top = `${(i / count) * 100}%`;
          const left = i % 2 === 0;
          return (
            <span
              key={i}
              className={`halo ${HALOS[i % 3]} -translate-y-1/2`}
              style={{ top, [left ? "left" : "right"]: "-18%" }}
            />
          );
        })}
    </div>
  );
}
