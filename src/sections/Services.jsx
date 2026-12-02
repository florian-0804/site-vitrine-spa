import Card from "../components/Card";
import siteConfig from "../config/site.config";

export default function Services() {
  const { services } = siteConfig;

  return (
    <section id="services" className="scroll-mt-24 py-24 text-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <h2>{services.title}</h2>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.items.map((service) => (
            <Card key={service.id} Icon={service.icon} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
