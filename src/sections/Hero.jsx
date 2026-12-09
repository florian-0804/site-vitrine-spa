import { Fragment } from "react";
import { Link } from "react-router-dom";
import siteConfig from "../config/site.config";
import { scrollToSection } from "../utils/scrollToSection";

// Image transparente de 1 pixel (aucune requête réseau)
const EMPTY_IMAGE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const buttonStyles = {
  primary:
    "px-8 py-3 rounded-lg bg-primary hover:bg-primary-dark transition font-semibold shadow-lg shadow-primary/30",
  secondary: "px-8 py-3 rounded-lg border border-white/30 backdrop-blur-sm hover:bg-white/10 transition",
};

/** Bouton qui défile vers une section (`target`) ou ouvre un lien (`href`). */
function HeroButton({ button, variant }) {
  if (!button) return null;

  if (button.href?.startsWith("/")) {
    return (
      <Link to={button.href} className={buttonStyles[variant]}>
        {button.label}
      </Link>
    );
  }

  if (button.href) {
    const external = /^https?:/.test(button.href);
    return (
      <a
        href={button.href}
        className={buttonStyles[variant]}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {button.label}
      </a>
    );
  }

  return (
    <a
      href={`#${button.target}`}
      onClick={(event) => {
        event.preventDefault();
        scrollToSection(button.target);
      }}
      className={buttonStyles[variant]}
    >
      {button.label}
    </a>
  );
}

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section id="hero" className="relative pt-24 pb-16 min-h-[70vh] flex items-center overflow-hidden bg-gray-950 text-white">
      {/* Image de fond */}
      {hero.backgroundImage && (
        <img
          src={hero.backgroundImage}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
      )}

      {/* Dégradé aux couleurs de la marque */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-gray-950/60" />
      <div aria-hidden="true" className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary/30 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-20 px-6 md:px-10 w-full">
        {/* Texte */}
        <div className="flex flex-col justify-center">
          {hero.badge && (
            <p className="w-fit mb-6 px-4 py-1 text-sm rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              {hero.badge}
            </p>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            {hero.title.map((line, index) => (
              <Fragment key={index}>
                {index > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-xl">{hero.description}</p>

          <div className="flex flex-wrap gap-4 mt-8">
            <HeroButton button={hero.primaryButton} variant="primary" />
            <HeroButton button={hero.secondaryButton} variant="secondary" />
          </div>
        </div>

        {/* Carte image */}
        {hero.image && (
          <div className="hidden md:flex items-center justify-center">
            <figure className="relative w-full max-w-md rounded-2xl overflow-hidden border border-white/20 bg-white/5 shadow-2xl">
              {/* Carte masquée sur mobile : la source vide évite au téléphone de télécharger la photo */}
              <picture>
                <source media="(max-width: 767px)" srcSet={EMPTY_IMAGE} />
                <img src={hero.image} alt={hero.imageAlt} className="w-full h-[420px] object-cover" />
              </picture>
              {hero.imageCaption && (
                <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-black/50 backdrop-blur-sm text-sm">
                  {hero.imageCaption}
                </figcaption>
              )}
            </figure>
          </div>
        )}
      </div>
    </section>
  );
}
