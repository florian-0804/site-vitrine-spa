import siteConfig from "../config/site.config";
import { useHydrated } from "../utils/useHydrated";

const DAY_NAMES = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const formatSlot = ([start, end]) => `${start.replace(":", "h")} – ${end.replace(":", "h")}`;

// 1 = lundi … 7 = dimanche
const isoDay = (date) => ((date.getDay() + 6) % 7) + 1;

function getOpenStatus(days, now = new Date()) {
  const today = days.find((d) => d.day === isoDay(now));
  const minutes = now.getHours() * 60 + now.getMinutes();
  const open = today?.slots.some(([s, e]) => minutes >= toMinutes(s) && minutes < toMinutes(e));
  return { open: Boolean(open), todayIndex: isoDay(now) };
}

export default function Hours() {
  const { hours } = siteConfig;
  const hydrated = useHydrated();
  if (!hours?.days) return null;

  // L'heure n'est connue que dans le navigateur (pas au moment du pré-rendu)
  const { open, todayIndex } = hydrated ? getOpenStatus(hours.days) : { open: false, todayIndex: null };

  return (
    <section id="hours" className="scroll-mt-24 py-20 px-6">
      <div className="max-w-xl mx-auto">
        <h2>{hours.title}</h2>

        <div className="surface mt-12 bg-white rounded-2xl shadow-lg p-6 md:p-8">
          {hydrated && (
          <p
            className={`mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
              open ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${open ? "bg-green-500" : "bg-gray-400"}`}
            />
            {open ? "Ouvert en ce moment" : "Fermé en ce moment"}
          </p>
          )}

          <dl className="divide-y divide-gray-100">
            {hours.days.map(({ day, slots }) => {
              const isToday = day === todayIndex;
              return (
                <div
                  key={day}
                  className={`flex justify-between gap-4 py-3 ${isToday ? "font-semibold text-primary-dark" : "text-gray-700"}`}
                >
                  <dt>
                    {DAY_NAMES[day - 1]}
                    {isToday && <span className="sr-only"> (aujourd'hui)</span>}
                  </dt>
                  <dd className="text-right">
                    {slots.length === 0 ? (
                      <span className="text-gray-400">Fermé</span>
                    ) : (
                      slots.map(formatSlot).join(" · ")
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>

          {hours.note && <p className="mt-6 text-sm text-gray-500">{hours.note}</p>}
        </div>
      </div>
    </section>
  );
}
