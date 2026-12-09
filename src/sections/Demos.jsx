import { PiArrowUpRightBold, PiPaletteFill } from "react-icons/pi";
import siteConfig from "../config/site.config";
import Picture from "../components/Picture";

/** Démos en ligne par métier (vitrine du créateur de sites). */
export default function Demos() {
  const { demos } = siteConfig;
  if (!demos?.items?.length) return null;

  return (
    <section id="demos" className="scroll-mt-24 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2>{demos.title}</h2>
          {demos.description && <p className="mt-10 text-gray-600 text-lg">{demos.description}</p>}
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {demos.items.map((demo) => (
            <li key={demo.id}>
              <a
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="Démo"
                data-analytics-label={demo.title}
                className="surface group block h-full rounded-2xl bg-white shadow-lg ring-1 ring-black/5 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <Picture
                    src={demo.image}
                    alt={`Aperçu de la démo ${demo.title}`}
                    sizes="(min-width: 1152px) 560px, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition duration-500 motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{demo.title}</h3>
                      {demo.subtitle && <p className="text-sm text-gray-500 mt-0.5">{demo.subtitle}</p>}
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary-light text-primary-dark text-sm font-semibold px-3 py-1.5 group-hover:bg-primary group-hover:text-white transition">
                      Voir la démo <PiArrowUpRightBold aria-hidden="true" />
                    </span>
                  </div>
                  {demo.highlights?.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {demo.highlights.map((item) => (
                        <li key={item} className="text-xs rounded-full border border-gray-200 px-2.5 py-1 text-gray-600">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className="sr-only">(ouvre un nouvel onglet)</span>
              </a>
            </li>
          ))}
        </ul>

        {demos.tip && (
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-gray-600">
            <PiPaletteFill aria-hidden="true" className="text-primary text-xl shrink-0" />
            {demos.tip}
          </p>
        )}
      </div>
    </section>
  );
}
