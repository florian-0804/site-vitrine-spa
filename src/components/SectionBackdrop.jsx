/**
 * Fond décoratif d'une section de la page d'accueil, selon l'ambiance du site
 * (`theme.background` : "doux" | "aurora" | "papier").
 *
 * - "doux"   : alternance blanc / teinte de la marque.
 * - "aurora" : + halos de couleur diffus.
 * - "papier" : + grain léger façon papier sur les sections teintées.
 */
const AMBIANCES = {
  doux: { halos: false, grain: false },
  aurora: { halos: true, grain: false },
  papier: { halos: true, grain: true },
};

export default function SectionBackdrop({ ambiance = "aurora", position, isLast, children }) {
  const { halos, grain } = AMBIANCES[ambiance] ?? AMBIANCES.aurora;

  // Sections paires teintées (la 1re section après le hero reste blanche)
  const tinted = position % 2 === 0;
  // Halos sur les sections teintées, la première et la dernière (formulaire)
  const withHalos = halos && (tinted || position === 1 || isLast);
  // Côté des halos : alterne gauche / droite d'une section à l'autre
  const mirrored = position % 4 >= 2;

  return (
    <div className={`relative isolate ${tinted ? "bg-tinted" : ""} ${grain && tinted ? "grain" : ""}`}>
      {withHalos && (
        <div aria-hidden="true">
          <span
            className={`halo halo-brand -top-1/4 ${mirrored ? "-right-[20%]" : "-left-[20%]"}`}
          />
          <span
            className={`halo halo-accent -bottom-1/4 ${mirrored ? "-left-[15%]" : "-right-[15%]"}`}
          />
        </div>
      )}
      {children}
    </div>
  );
}
