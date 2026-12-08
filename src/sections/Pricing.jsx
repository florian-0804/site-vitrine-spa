import siteConfig from "../config/site.config";

/** Grille de tarifs (coiffeur, institut…) ou carte (restaurant). */
export default function Pricing() {
  const { pricing } = siteConfig;
  if (!pricing?.categories?.length) return null;

  return (
    <section id="pricing" className="scroll-mt-24 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2>{pricing.title}</h2>
        {pricing.description && (
          <p className="mt-10 text-center text-gray-600 text-lg max-w-2xl mx-auto">
            {pricing.description}
          </p>
        )}

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricing.categories.map((category) => (
            <div key={category.id} className="surface bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h3 className="text-xl font-bold text-primary-dark mb-4">{category.title}</h3>
              <ul className="divide-y divide-gray-100">
                {category.items.map((item) => (
                  <li key={item.name} className="py-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-medium text-gray-900">{item.name}</span>
                      <span aria-hidden="true" className="flex-1 border-b border-dotted border-gray-300" />
                      <span className="font-semibold text-gray-900 whitespace-nowrap">{item.price}</span>
                    </div>
                    {item.description && (
                      <p className="mt-1 text-sm text-gray-500">{item.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {pricing.note && (
          <p className="mt-10 text-center text-gray-700 font-medium">{pricing.note}</p>
        )}
      </div>
    </section>
  );
}
