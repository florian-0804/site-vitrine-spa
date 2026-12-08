import { useState } from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";
import siteConfig from "../config/site.config";
import { useHydrated } from "../utils/useHydrated";
import { buildEmailParams } from "../utils/emailParams";
import { trackEvent } from "../utils/analytics";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

if (import.meta.env.DEV && !(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)) {
  console.warn("[Contact] Identifiants EmailJS manquants : copiez .env.example en .env et complétez-le.");
}

const inputClass =
  "w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition";

export default function Contact() {
  const { contact, footer } = siteConfig;

  const initialFormData = Object.fromEntries(contact.fields.map((field) => [field.name, ""]));

  const [formData, setFormData] = useState(initialFormData);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState(null);
  const hydrated = useHydrated();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Champ invisible rempli = robot : on fait semblant que tout s'est bien passé
    if (honeypot) {
      setStatus("success");
      return;
    }

    setStatus("loading");
    try {
      // Bibliothèque chargée seulement à l'envoi : page plus légère
      const { default: emailjs } = await import("@emailjs/browser");
      const params = buildEmailParams({ fields: contact.fields, formData, siteConfig });
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
      setStatus("success");
      trackEvent("Formulaire de contact");
      setFormData(initialFormData);
      setConsent(false);
    } catch (error) {
      console.error("Erreur EmailJS :", error);
      setStatus("error");
    }
  };

  const renderField = (field) => {
    const commonProps = {
      id: `contact-${field.name}`,
      name: field.name,
      value: formData[field.name] ?? "",
      onChange: handleChange,
      required: field.required ?? false,
      autoComplete: field.autoComplete,
      "aria-describedby": field.help ? `contact-${field.name}-help` : undefined,
      className: inputClass,
    };

    let control;
    if (field.type === "textarea") {
      control = <textarea {...commonProps} placeholder={field.placeholder} rows={field.rows ?? 5} />;
    } else if (field.type === "select") {
      control = (
        <select {...commonProps}>
          <option value="">Sélectionnez une option</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    } else {
      control = (
        <input
          {...commonProps}
          type={field.type ?? "text"}
          placeholder={field.placeholder}
          {...(field.type === "date" && hydrated && { min: new Date().toISOString().slice(0, 10) })}
        />
      );
    }

    return (
      <div key={field.name} className="flex flex-col gap-2">
        <label htmlFor={commonProps.id} className="font-medium text-gray-700">
          {field.label}
          {field.required && (
            <span aria-hidden="true" className="text-red-600">
              {" "}*
            </span>
          )}
        </label>
        {control}
        {field.help && (
          <p id={`contact-${field.name}-help`} className="text-sm text-gray-500">
            {field.help}
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 px-6">
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        <h2>{contact.title}</h2>
        <p className="mt-4 text-gray-700 text-center">{contact.description}</p>

        {contact.notice && (
          <div role="note" className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <FaExclamationTriangle aria-hidden="true" className="mt-0.5 shrink-0 text-amber-600" />
            <p>
              {contact.notice.title && <strong className="block mb-1">{contact.notice.title}</strong>}
              {contact.notice.text}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="surface bg-white rounded-2xl p-6 md:p-8 shadow-lg flex flex-col gap-4">
          {contact.fields.map(renderField)}

          {/* Anti-spam : champ invisible pour les humains */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor="contact-website">Ne pas remplir</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-gray-600">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1 h-4 w-4 accent-primary"
            />
            <span>
              {contact.consentLabel}{" "}
              <Link to={footer.legalLinks.privacy.path} className="text-primary-dark underline">
                En savoir plus
              </Link>
            </span>
          </label>

          <p className="text-xs text-gray-500">
            <span aria-hidden="true" className="text-red-600">*</span> Champs obligatoires
          </p>

          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary-dark shadow-lg shadow-primary/30 transition disabled:opacity-50"
          >
            {status === "loading" ? contact.submitButton.loadingLabel : contact.submitButton.label}
          </button>
        </form>

        <div aria-live="polite" className="text-center font-medium">
          {status === "success" && <p className="text-green-700">{contact.feedback.success}</p>}
          {status === "error" && <p className="text-red-700">{contact.feedback.error}</p>}
        </div>
      </div>
    </section>
  );
}
