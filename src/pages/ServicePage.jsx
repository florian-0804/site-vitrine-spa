import { Link, useNavigate } from "react-router-dom";
import { BsFillTelephoneFill } from "react-icons/bs";
import { PiCheckCircleFill } from "react-icons/pi";
import PageBackdrop from "../components/PageBackdrop";
import FaqList from "../components/FaqList";
import Picture from "../components/Picture";
import siteConfig from "../config/site.config";
import { servicePages } from "../utils/servicePages";
import { toTelHref } from "../utils/phone";
import { usePageTitle } from "../utils/usePageTitle";
import { useTheme } from "../utils/themeStore";

const primaryButton =
  "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:bg-primary-dark transition";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 font-semibold hover:border-primary hover:text-primary-dark transition";

/** Titre de bloc aligné à gauche (sans le soulignement centré des sections de l'accueil). */
const BlockTitle = ({ children }) => (
  <h2 className="!text-2xl md:!text-3xl !text-left before:!hidden !mb-6">{children}</h2>
);

/** Page dédiée à un service (preset artisan) : contenu dans `services.items[].page`. */
export default function ServicePage({ serviceId }) {
  const { company, cta, booking } = siteConfig;
  const services = servicePages(siteConfig);
  const service = services.find((item) => item.id === serviceId);
  const { page } = service;
  const others = services.filter((item) => item.id !== serviceId);
  const { background } = useTheme();
  const navigate = useNavigate();

  usePageTitle(page.seoTitle ?? `${page.title} — ${company.name}`);

  // Bouton devis : lien de réservation externe, sinon formulaire de contact de l'accueil
  const quoteLabel = page.quoteLabel ?? "Demander un devis";
  const quoteButton = (className) =>
    booking?.url ? (
      <a href={booking.url} target="_blank" rel="noopener noreferrer" className={className}>
        {quoteLabel}
      </a>
    ) : (
      <a
        href={`/#${cta.contactAnchor}`}
        onClick={(event) => {
          event.preventDefault();
          navigate("/", { state: { scrollTo: cta.contactAnchor } });
        }}
        className={className}
      >
        {quoteLabel}
      </a>
    );

  const phoneButton = (className) =>
    company.phone && (
      <a href={toTelHref(company.phone)} className={className}>
        <BsFillTelephoneFill aria-hidden="true" /> {company.phone}
      </a>
    );

  const hasPricing = page.pricing?.items?.length > 0;
  const hasFaq = page.faq?.length > 0;

  return (
    <div className="relative isolate overflow-hidden">
      <PageBackdrop ambiance={background} count={4} />

      <div className="max-w-6xl mx-auto px-6 pt-10 pb-20">
        {/* Fil d'Ariane */}
        <nav aria-label="Fil d'Ariane" className="text-sm text-gray-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="hover:text-primary-dark hover:underline">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <a
                href="/#services"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("/", { state: { scrollTo: "services" } });
                }}
                className="hover:text-primary-dark hover:underline"
              >
                {siteConfig.services.title}
              </a>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="font-medium text-gray-800">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* En-tête */}
        <header className="mt-6 grid gap-10 md:grid-cols-[1.15fr_0.85fr] items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">{page.title}</h1>
            <p className="mt-5 text-lg text-gray-600 leading-relaxed">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {phoneButton(primaryButton)}
              {quoteButton(secondaryButton)}
            </div>
            {page.highlights?.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {page.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm text-gray-700 shadow-sm ring-1 ring-black/5">
                    <PiCheckCircleFill aria-hidden="true" className="text-primary" /> {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {page.image && (
            <Picture
              src={page.image}
              alt={page.imageAlt ?? ""}
              sizes="(min-width: 768px) 480px, 100vw"
              className="media w-full h-64 md:h-96 object-cover rounded-2xl shadow-xl"
            />
          )}
        </header>

        {/* Prestations */}
        {page.offers?.items?.length > 0 && (
          <section className="mt-20">
            <BlockTitle>{page.offers.title ?? "Nos prestations"}</BlockTitle>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.offers.items.map((offer) => (
                <div key={offer.title} className="surface rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
                  <h3 className="font-semibold text-gray-900">{offer.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{offer.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Étapes */}
        {page.steps?.items?.length > 0 && (
          <section className="mt-20">
            <BlockTitle>{page.steps.title ?? "Comment ça se passe"}</BlockTitle>
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.items.map((step, index) => (
                <li key={step.title} className="surface rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
                  <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white font-bold">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-semibold text-gray-900">
                    <span className="sr-only">Étape {index + 1} : </span>
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-gray-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Tarifs + FAQ */}
        {(hasPricing || hasFaq) && (
          <div className={`mt-20 grid gap-12 ${hasPricing && hasFaq ? "lg:grid-cols-2" : ""}`}>
            {hasPricing && (
              <section>
                <BlockTitle>{page.pricing.title ?? "Tarifs indicatifs"}</BlockTitle>
                <div className="surface rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
                  <ul className="divide-y divide-gray-100">
                    {page.pricing.items.map((item) => (
                      <li key={item.name} className="flex items-baseline gap-3 py-3">
                        <span className="text-gray-800">{item.name}</span>
                        <span aria-hidden="true" className="flex-1 border-b border-dotted border-gray-300" />
                        <span className="font-semibold text-gray-900 whitespace-nowrap">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                  {page.pricing.note && <p className="mt-4 text-sm text-gray-500">{page.pricing.note}</p>}
                </div>
              </section>
            )}
            {hasFaq && (
              <section>
                <BlockTitle>Questions fréquentes</BlockTitle>
                <FaqList items={page.faq} compact />
              </section>
            )}
          </div>
        )}

        {/* Autres services */}
        {others.length > 0 && (
          <section className="mt-20">
            <BlockTitle>Nos autres services</BlockTitle>
            <ul className="flex flex-wrap gap-3">
              {others.map((other) => {
                const Icon = other.icon;
                return (
                  <li key={other.id}>
                    <Link
                      to={other.path}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-gray-800 shadow-sm ring-1 ring-black/5 hover:ring-primary hover:text-primary-dark transition"
                    >
                      {Icon && <Icon aria-hidden="true" className="text-primary" />}
                      {other.title}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Appel à l'action final */}
        <section className="mt-20 rounded-3xl bg-primary px-8 py-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-primary/20">
          <h2 className="!m-0 !text-2xl md:!text-3xl !text-left !text-white before:!hidden">
            {page.ctaTitle ?? "Un projet ? Parlons-en."}
          </h2>
          <div className="flex flex-wrap gap-3">
            {phoneButton(
              "inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-primary-dark font-semibold hover:bg-gray-100 transition"
            )}
            {quoteButton(
              "inline-flex items-center px-6 py-3 rounded-lg border border-white/60 font-semibold hover:bg-white/10 transition"
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
