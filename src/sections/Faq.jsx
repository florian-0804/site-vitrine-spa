import { useId, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import siteConfig from "../config/site.config";

export default function Faq() {
  const { faq } = siteConfig;
  const [openId, setOpenId] = useState(null);
  const baseId = useId();

  if (!faq?.items?.length) return null;

  return (
    <section id="faq" className="scroll-mt-24 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2>{faq.title}</h2>

        <div className="mt-12 flex flex-col gap-4">
          {faq.items.map((item) => {
            const open = openId === item.id;
            const panelId = `${baseId}-${item.id}`;

            return (
              <div key={item.id} className={`rounded-2xl shadow-md transition ${open ? "bg-primary-light" : "bg-white"}`}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="w-full flex justify-between items-center gap-4 p-6 text-left text-lg md:text-xl font-semibold"
                  >
                    {item.question}
                    <FaChevronDown
                      aria-hidden="true"
                      className={`shrink-0 transition-transform ${open ? "rotate-180 text-primary" : "text-gray-400"}`}
                    />
                  </button>
                </h3>
                <div id={panelId} hidden={!open} className="px-6 pb-6 text-gray-700">
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
