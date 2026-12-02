import Card from "../components/Card";
import siteConfig from "../config/site.config";

export default function Guarantees() {
  const { guarantees } = siteConfig;

  return (
    <section id="guarantees" className="scroll-mt-24 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2>{guarantees.title}</h2>
          {guarantees.description && <p className="mt-10 text-gray-600 text-lg">{guarantees.description}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {guarantees.items.map((item) => (
            <Card key={item.id} Icon={item.icon} title={item.title} description={item.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
