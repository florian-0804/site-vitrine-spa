import { Link } from "react-router-dom";
import { PiCheckCircleFill } from "react-icons/pi";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";

/**
 * Offre principale mise en avant (prix « à partir de », contenu inclus, bouton d'action),
 * puis, si `offer.followUp` est renseigné, les formules après la mise en ligne.
 */
export default function Offer() {
  const { offer } = siteConfig;
  if (!offer?.plan) return null;
  const { plan } = offer;

  return (
    <section id="offer" className="scroll-mt-24 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2>{offer.title}</h2>
          {offer.description && <p className="mt-10 text-gray-600 text-lg">{offer.description}</p>}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-[1.4fr_1fr] items-stretch">
          {/* Formule */}
          <div className="surface relative rounded-3xl bg-white p-8 md:p-10 shadow-xl ring-1 ring-black/5">
            {plan.badge && (
              <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow">
                {plan.badge}
              </span>
            )}
            <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
            {plan.summary && <p className="mt-2 text-gray-600">{plan.summary}</p>}

            <p className="mt-6 flex items-baseline gap-2 text-gray-900">
              {plan.pricePrefix && <span className="text-gray-500">{plan.pricePrefix}</span>}
              <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
              {plan.priceSuffix && <span className="text-gray-500">{plan.priceSuffix}</span>}
            </p>
            {plan.priceNote && <p className="mt-2 text-sm text-gray-500">{plan.priceNote}</p>}

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-gray-700">
                  <PiCheckCircleFill aria-hidden="true" className="mt-0.5 shrink-0 text-xl text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {plan.cta && (
              <Link
                to={plan.cta.href}
                className="mt-10 block w-full text-center px-8 py-3.5 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:bg-primary-dark transition"
              >
                {plan.cta.label}
              </Link>
            )}
          </div>

          {/* Encart complémentaire */}
          {offer.aside && (
            <div className="rounded-3xl bg-gray-900 text-white p-8 md:p-10 flex flex-col">
              <h3 className="text-xl font-bold">{offer.aside.title}</h3>
              <p className="mt-4 text-gray-300 leading-relaxed">{offer.aside.text}</p>
              {offer.aside.items?.length > 0 && (
                <ul className="mt-6 space-y-2 text-gray-200">
                  {offer.aside.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {offer.aside.cta && (
                <a
                  href={`#${offer.aside.cta.target}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(offer.aside.cta.target);
                  }}
                  className="mt-auto pt-8 font-semibold underline underline-offset-4 decoration-white/40 hover:decoration-white"
                >
                  {offer.aside.cta.label}
                </a>
              )}
            </div>
          )}
        </div>

        {offer.followUp?.options?.length > 0 && <FollowUp followUp={offer.followUp} />}
      </div>
    </section>
  );
}

/** « Et après la mise en ligne ? » : formules au choix (autonomie, maintenance…). */
function FollowUp({ followUp }) {
  return (
    <div className="mt-20">
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{followUp.title}</h3>
        {followUp.description && <p className="mt-4 text-gray-600 text-lg">{followUp.description}</p>}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 items-stretch">
        {followUp.options.map((option) => (
          <div
            key={option.name}
            className={`surface relative rounded-3xl bg-white p-8 shadow-lg ring-1 flex flex-col ${
              option.highlighted ? "ring-2 ring-primary" : "ring-black/5"
            }`}
          >
            {option.badge && (
              <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow">
                {option.badge}
              </span>
            )}
            <h4 className="text-xl font-bold text-gray-900">{option.name}</h4>
            {option.summary && <p className="mt-1 text-gray-600">{option.summary}</p>}

            <p className="mt-5 flex flex-wrap items-baseline gap-2 text-gray-900">
              <span className="text-4xl font-bold tracking-tight">{option.price}</span>
              {option.priceSuffix && <span className="text-gray-500">{option.priceSuffix}</span>}
            </p>
            {option.priceNote && <p className="mt-1 text-sm text-gray-500">{option.priceNote}</p>}

            <ul className="mt-6 space-y-3">
              {option.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-gray-700">
                  <PiCheckCircleFill aria-hidden="true" className="mt-0.5 shrink-0 text-xl text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {followUp.note && <p className="mt-6 text-center text-sm text-gray-500">{followUp.note}</p>}
    </div>
  );
}
