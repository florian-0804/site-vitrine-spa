import { useId, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

/** Liste de questions/réponses dépliables (FAQ de l'accueil et des pages de service). */
export default function FaqList({ items, compact = false }) {
  const [openId, setOpenId] = useState(null);
  const baseId = useId();

  return (
    <div className={`flex flex-col ${compact ? "gap-3" : "gap-4"}`}>
      {items.map((item) => {
        const open = openId === item.id;
        const panelId = `${baseId}-${item.id}`;

        return (
          <div key={item.id} className={`surface rounded-2xl shadow-md transition ${open ? "surface-open bg-primary-light" : "bg-white"}`}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                aria-expanded={open}
                aria-controls={panelId}
                className={`w-full flex justify-between items-center gap-4 text-left font-semibold ${
                  compact ? "p-4 text-base" : "p-6 text-lg md:text-xl"
                }`}
              >
                {item.question}
                <FaChevronDown
                  aria-hidden="true"
                  className={`shrink-0 transition-transform ${open ? "rotate-180 text-primary" : "text-gray-400"}`}
                />
              </button>
            </h3>
            <div id={panelId} hidden={!open} className={`${compact ? "px-4 pb-4" : "px-6 pb-6"} text-gray-700`}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
