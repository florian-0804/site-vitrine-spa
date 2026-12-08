import Card from "../components/Card";
import siteConfig from "../config/site.config";
import { servicePages } from "../utils/servicePages";

// Services qui ont leur propre page (preset artisan, désactivable)
const pagePaths = Object.fromEntries(servicePages(siteConfig).map((service) => [service.id, service.path]));

export default function Services() {
  const { services } = siteConfig;
  // 4 cartes → 2 x 2 puis 4 colonnes ; sinon 3 colonnes (évite une carte seule sur sa ligne)
  const columns = services.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <section id="services" className="scroll-mt-24 py-24 text-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <h2>{services.title}</h2>

        <div className={`mt-12 grid sm:grid-cols-2 ${columns} gap-8`}>
          {services.items.map((service) => (
            <Card
              key={service.id}
              Icon={service.icon}
              title={service.title}
              description={service.description}
              link={pagePaths[service.id] && { to: pagePaths[service.id] }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
