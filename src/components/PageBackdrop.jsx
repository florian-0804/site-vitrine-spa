/**
 * Fond décoratif continu de toute la page (une seule "toile", sans séparation entre sections),
 * selon l'ambiance du site (`theme.background`) :
 *
 * - "doux"   : teinte légère et uniforme de la couleur de marque.
 * - "aurora" : + halos de couleur diffus répartis le long de la page.
 * - "papier" : + grain léger façon papier.
 */
const AMBIANCES = {
  doux: { halos: false, grain: false },
  aurora: { halos: true, grain: false },
  papier: { halos: true, grain: true },
};

export default function PageBackdrop({ ambiance = "aurora", count = 6 }) {
  const { halos, grain } = AMBIANCES[ambiance] ?? AMBIANCES.aurora;

  return (
    <div aria-hidden="true" className={`absolute inset-0 -z-10 overflow-hidden bg-page-tint ${grain ? "grain" : ""}`}>
      {halos &&
        Array.from({ length: count }, (_, i) => {
          // Répartis régulièrement sur la hauteur, en alternant gauche / droite
          const top = `${((i + 0.5) / count) * 100}%`;
          const left = i % 2 === 0;
          return (
            <span
              key={i}
              className={`halo ${i % 3 === 1 ? "halo-accent" : "halo-brand"} -translate-y-1/2`}
              style={{ top, [left ? "left" : "right"]: "-22%" }}
            />
          );
        })}
    </div>
  );
}
