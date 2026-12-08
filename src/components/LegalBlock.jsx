import PageBackdrop from "./PageBackdrop";
import { useTheme } from "../utils/themeStore";

/** Bloc de contenu des pages légales. */
export default function LegalBlock({ icon: Icon, title, children }) {
  return (
    <section className="surface bg-white rounded-2xl shadow-lg p-6 space-y-2 text-gray-700">
      <h2 className="!text-xl !text-left !mb-4 before:!hidden flex items-center gap-2 font-semibold !text-primary-dark">
        {Icon && <Icon aria-hidden="true" />} {title}
      </h2>
      {children}
    </section>
  );
}

export function LegalPage({ title, children }) {
  const { background } = useTheme();
  return (
    <div className="relative isolate overflow-hidden py-20 px-6">
      <PageBackdrop ambiance={background} count={3} />
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-8">{title}</h1>
        {children}
      </div>
    </div>
  );
}
