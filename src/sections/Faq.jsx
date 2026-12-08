import FaqList from "../components/FaqList";
import siteConfig from "../config/site.config";

export default function Faq() {
  const { faq } = siteConfig;
  if (!faq?.items?.length) return null;

  return (
    <section id="faq" className="scroll-mt-24 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2>{faq.title}</h2>
        <div className="mt-12">
          <FaqList items={faq.items} />
        </div>
      </div>
    </section>
  );
}
