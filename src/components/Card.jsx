import { Link } from "react-router-dom";

/** Carte (service, garantie…). `link` facultatif : { to, label } → lien « En savoir plus ». */
export default function Card({ Icon, title, description, link }) {
  return (
    <div className="surface relative bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition motion-reduce:hover:translate-y-0 flex flex-col">
      {Icon && (
        <span className="card-icon mx-auto mb-4">
          <Icon aria-hidden="true" className="text-4xl text-primary" />
        </span>
      )}
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
      {link && (
        <Link
          to={link.to}
          className="mt-5 mx-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-dark hover:underline underline-offset-4 after:absolute after:inset-0"
        >
          {link.label ?? "En savoir plus"} <span aria-hidden="true">→</span>
          <span className="sr-only"> : {title}</span>
        </Link>
      )}
    </div>
  );
}
