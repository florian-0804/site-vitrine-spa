import Carrousel from "../components/Carrousel";
import siteConfig from "../config/site.config";

export default function Portfolio() {
  const { portfolio } = siteConfig;

  return (
    <section id="portfolio" className="scroll-mt-24 py-24 px-6">
      <h2>{portfolio.title}</h2>

      <div className="mt-12">
        <Carrousel
          items={portfolio.items}
          renderItem={(item) => (
            <figure className="media relative w-full h-full rounded-2xl overflow-hidden border border-gray-200 shadow-xl group">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
              />
              {item.caption && (
                <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-white/70 backdrop-blur-sm text-sm text-gray-800">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          )}
        />
      </div>
    </section>
  );
}
