import { Link } from "react-router-dom";
import siteConfig from "../config/site.config";

/** Étapes numérotées (« Comment ça se passe »). */
export default function Steps() {
  const { steps } = siteConfig;
  if (!steps?.items?.length) return null;

  return (
    <section id="steps" className="scroll-mt-24 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2>{steps.title}</h2>
          {steps.description && <p className="mt-10 text-gray-600 text-lg">{steps.description}</p>}
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.items.map((step, index) => (
            <li key={step.id} className="surface relative rounded-2xl bg-white p-7 shadow-lg ring-1 ring-black/5">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white text-lg font-bold shadow-md shadow-primary/30"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                <span className="sr-only">Étape {index + 1} : </span>
                {step.title}
              </h3>
              {step.duration && <p className="mt-1 text-sm font-medium text-primary-dark">{step.duration}</p>}
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>

        {steps.cta && (
          <div className="mt-12 text-center">
            <Link
              to={steps.cta.href}
              className="inline-block px-8 py-3 rounded-lg bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:bg-primary-dark transition"
            >
              {steps.cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
