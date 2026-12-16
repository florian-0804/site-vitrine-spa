import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PiCheckBold, PiCheckCircleFill, PiArrowLeftBold, PiArrowRightBold, PiFloppyDiskFill } from "react-icons/pi";
import PageBackdrop from "../components/PageBackdrop";
import siteConfig from "../config/site.config";
import { questionnaireSteps, METIERS } from "../config/questionnaire";
import { COLORS, AMBIANCES, normalizeAmbiance } from "../config/palette";
import { visibleFields, buildQuestionnaireEmail } from "../utils/questionnaireEmail";
import { usePageTitle } from "../utils/usePageTitle";
import { useTheme } from "../utils/themeStore";
import { trackEvent } from "../utils/analytics";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const STORAGE_KEY = "questionnaire-client-v1";
const inputClass =
  "w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition aria-[invalid=true]:border-red-500";
const pillClass =
  "cursor-pointer select-none rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2";

/**
 * Choix faits sur une démo (bouton « Ça me plaît, je me lance » du panneau « Personnaliser ») :
 * ?metier=artisan&entreprise=…&couleur=1F3A5F&ambiance=ludique → réponses pré-remplies.
 */
function answersFromDemo(search) {
  const params = new URLSearchParams(search);
  const fromDemo = {};
  const metier = params.get("metier");
  if (METIERS.some((option) => option.value === metier)) fromDemo.metier = metier;
  const entreprise = params.get("entreprise")?.trim().slice(0, 60);
  if (entreprise) fromDemo.entreprise = entreprise;
  const couleur = `#${params.get("couleur") ?? ""}`;
  if (/^#[0-9a-f]{6}$/i.test(couleur)) fromDemo.couleur = couleur.toUpperCase();
  const ambiance = params.get("ambiance");
  if (ambiance && AMBIANCES.some((option) => option.value === normalizeAmbiance(ambiance))) {
    fromDemo.ambiance = normalizeAmbiance(ambiance);
  }
  return fromDemo;
}

const isEmpty = (value) => value == null || value === "" || (Array.isArray(value) && value.length === 0);

/** Une question du questionnaire. */
function Field({ field, value, error, onChange }) {
  const id = `q-${field.name}`;
  const describedBy = [field.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const required = field.required && (
    <span aria-hidden="true" className="text-red-600">
      {" "}*
    </span>
  );

  const groupTypes = ["choice", "multi", "color", "ambiance"];
  const isGroup = groupTypes.includes(field.type);

  let control;
  if (field.type === "textarea") {
    control = (
      <textarea
        id={id}
        rows={field.rows ?? 4}
        value={value ?? ""}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={inputClass}
      />
    );
  } else if (field.type === "select") {
    control = (
      <select
        id={id}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={inputClass}
      >
        <option value="">Sélectionnez…</option>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (field.type === "choice" || field.type === "multi") {
    const multiple = field.type === "multi";
    const selected = multiple ? (value ?? []) : value;
    control = (
      <div className="flex flex-wrap gap-2">
        {field.options.map((option) => (
          <label key={option.value} className={pillClass}>
            <input
              type={multiple ? "checkbox" : "radio"}
              name={field.name}
              value={option.value}
              checked={multiple ? selected.includes(option.value) : selected === option.value}
              onChange={() =>
                onChange(
                  multiple
                    ? selected.includes(option.value)
                      ? selected.filter((v) => v !== option.value)
                      : [...selected, option.value]
                    : option.value
                )
              }
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    );
  } else if (field.type === "color") {
    control = (
      <div className="flex flex-wrap items-center gap-2.5">
        {COLORS.map((color) => (
          <label
            key={color.value}
            title={color.name}
            className="relative h-10 w-10 cursor-pointer rounded-full transition hover:scale-110 has-[:checked]:ring-2 has-[:checked]:ring-gray-900 has-[:checked]:ring-offset-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2"
            style={{ backgroundColor: color.value }}
          >
            <input
              type="radio"
              name={field.name}
              value={color.value}
              checked={value === color.value}
              onChange={() => onChange(color.value)}
              className="sr-only"
            />
            <span className="sr-only">{color.name}</span>
            {value === color.value && (
              <PiCheckBold aria-hidden="true" className="absolute inset-0 m-auto text-white" />
            )}
          </label>
        ))}
        {/* Couleur libre (choisie sur une démo) : sa propre pastille, cochée */}
        {value && !COLORS.some((color) => color.value.toLowerCase() === value.toLowerCase()) && (
          <label
            title="Couleur choisie sur la démo"
            className="relative h-10 w-10 cursor-pointer rounded-full ring-2 ring-gray-900 ring-offset-2"
            style={{ backgroundColor: value }}
          >
            <input type="radio" name={field.name} value={value} checked onChange={() => onChange(value)} className="sr-only" />
            <span className="sr-only">Couleur choisie sur la démo</span>
            <PiCheckBold aria-hidden="true" className="absolute inset-0 m-auto text-white" />
          </label>
        )}
        <label className={pillClass}>
          <input type="radio" name={field.name} value="" checked={!value} onChange={() => onChange("")} className="sr-only" />
          Je vous laisse proposer
        </label>
      </div>
    );
  } else if (field.type === "ambiance") {
    control = (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {AMBIANCES.map((ambiance) => (
          <label
            key={ambiance.value}
            className="cursor-pointer rounded-xl border border-gray-300 bg-white p-3 text-center transition hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary-light has-[:checked]:text-primary-dark has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary"
          >
            <input
              type="radio"
              name={field.name}
              value={ambiance.value}
              checked={value === ambiance.value}
              onChange={() => onChange(ambiance.value)}
              className="sr-only"
            />
            <span className="block font-semibold">{ambiance.label}</span>
            {ambiance.badge && (
              <span className="mt-1 inline-block rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-white">
                {ambiance.badge}
              </span>
            )}
            <span className="block text-xs text-gray-500 mt-0.5">{ambiance.description}</span>
          </label>
        ))}
      </div>
    );
  } else {
    const htmlType = { email: "email", tel: "tel" }[field.type] ?? "text";
    control = (
      <input
        id={id}
        name={field.name}
        type={htmlType}
        inputMode={field.type === "url" ? "url" : undefined}
        autoComplete={field.autoComplete}
        value={value ?? ""}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={inputClass}
      />
    );
  }

  const label = (
    <>
      {field.label}
      {required}
    </>
  );

  return (
    <div className={`flex flex-col gap-2 ${field.half ? "" : "sm:col-span-2"}`}>
      {isGroup ? (
        <fieldset aria-describedby={describedBy} aria-invalid={Boolean(error)} className="flex flex-col gap-2">
          <legend className="font-medium text-gray-800 mb-2">{label}</legend>
          {control}
        </fieldset>
      ) : (
        <>
          <label htmlFor={id} className="font-medium text-gray-800">
            {label}
          </label>
          {control}
        </>
      )}
      {field.help && (
        <p id={`${id}-help`} className="text-sm text-gray-500">
          {field.help}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Questionnaire() {
  const { questionnaire, company, footer } = siteConfig;
  const { background } = useTheme();
  usePageTitle(`${questionnaire.title} — ${company.name}`);

  const [answers, setAnswers] = useState({});
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState(null);
  const [restored, setRestored] = useState(false);
  const [fromDemo, setFromDemo] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const topRef = useRef(null);
  const formRef = useRef(null);

  // Reprise : les réponses sont gardées sur l'appareil du client
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved?.answers) {
        setAnswers(saved.answers);
        setStepIndex(Math.min(saved.step ?? 0, questionnaireSteps.length - 1));
        setRestored(Object.keys(saved.answers).length > 0);
      }
    } catch {
      /* stockage indisponible : on continue sans */
    }

    // Arrivée depuis une démo : ses choix complètent (et priment sur) les réponses retrouvées
    const demoAnswers = answersFromDemo(window.location.search);
    if (Object.keys(demoAnswers).length) {
      setAnswers((previous) => ({ ...previous, ...demoAnswers }));
      setFromDemo(true);
      // On retire les paramètres de l'adresse : un rechargement ne réécrit pas les réponses modifiées
      window.history.replaceState(window.history.state, "", window.location.pathname);
    }
    setLoaded(true);
  }, []);

  // Sauvegarde à chaque réponse (seulement après la relecture, pour ne rien écraser)
  useEffect(() => {
    if (!loaded || status === "success") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step: stepIndex }));
    } catch {
      /* navigation privée… */
    }
  }, [answers, stepIndex, status, loaded]);

  const step = questionnaireSteps[stepIndex];
  const fields = visibleFields(step, answers);
  const isLast = stepIndex === questionnaireSteps.length - 1;

  const setAnswer = (name, value) => {
    setAnswers((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const goTo = (index) => {
    setStepIndex(index);
    setErrors({});
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const validate = () => {
    const found = {};
    for (const field of fields) {
      const value = answers[field.name];
      if (field.required && isEmpty(value)) found[field.name] = "Ce champ est obligatoire.";
      else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        found[field.name] = "Adresse e-mail invalide.";
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const element = formRef.current?.querySelector(`#q-${first}, [name="${first}"]`);
      element?.focus();
      element?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return !first;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    if (!isLast) return goTo(stepIndex + 1);

    if (honeypot) return setStatus("success");
    setStatus("loading");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, buildQuestionnaireEmail({ answers, siteConfig }), {
        publicKey: PUBLIC_KEY,
      });
      setStatus("success");
      trackEvent("Questionnaire envoyé", { metier: answers.metier });
      localStorage.removeItem(STORAGE_KEY);
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      console.error("Erreur EmailJS :", error);
      setStatus("error");
    }
  };

  const reset = () => {
    if (!window.confirm("Effacer toutes vos réponses et recommencer ?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setAnswers({});
    setRestored(false);
    goTo(0);
  };

  return (
    <div className="relative isolate overflow-hidden py-16 md:py-20 px-4 sm:px-6">
      <PageBackdrop ambiance={background} count={3} />

      <div ref={topRef} className="max-w-2xl mx-auto scroll-mt-24">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-gray-900">{questionnaire.title}</h1>
        {questionnaire.intro && <p className="mt-4 text-center text-gray-600 text-lg">{questionnaire.intro}</p>}

        {status === "success" ? (
          <div role="status" className="surface mt-10 rounded-2xl bg-white p-8 md:p-10 shadow-lg text-center">
            <PiCheckCircleFill aria-hidden="true" className="mx-auto text-6xl text-primary" />
            <h2 className="!mt-4 !text-2xl before:!hidden">{questionnaire.successTitle}</h2>
            <p className="mt-4 text-gray-600">{questionnaire.successText}</p>
            <Link
              to="/"
              className="mt-8 inline-block px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition"
            >
              Retour à l'accueil
            </Link>
          </div>
        ) : (
          <>
            {/* Progression */}
            <div className="mt-10">
              <ol className="flex gap-1.5" aria-label="Progression">
                {questionnaireSteps.map((s, index) => (
                  <li key={s.id} className="flex-1">
                    <button
                      type="button"
                      onClick={() => index < stepIndex && goTo(index)}
                      disabled={index >= stepIndex}
                      aria-current={index === stepIndex ? "step" : undefined}
                      aria-label={`Étape ${index + 1} : ${s.title}${index < stepIndex ? " (terminée)" : ""}`}
                      className={`block h-2 w-full rounded-full transition ${
                        index <= stepIndex ? "bg-primary" : "bg-primary/15"
                      } ${index < stepIndex ? "cursor-pointer hover:opacity-70" : "cursor-default"}`}
                    />
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-sm font-semibold text-primary-dark">
                Étape {stepIndex + 1} sur {questionnaireSteps.length} — {step.title}
              </p>
            </div>

            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              className="surface mt-5 rounded-2xl bg-white p-6 md:p-8 shadow-lg"
            >
              <h2 className="!text-2xl !text-left before:!hidden !m-0">{step.title}</h2>
              {step.intro && <p className="mt-2 text-gray-600">{step.intro}</p>}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    value={answers[field.name]}
                    error={errors[field.name]}
                    onChange={(value) => setAnswer(field.name, value)}
                  />
                ))}
              </div>

              {isLast && (
                <>
                  <div aria-hidden="true" className="absolute -left-[9999px]">
                    <label htmlFor="q-website">Ne pas remplir</label>
                    <input
                      id="q-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <label className="mt-6 flex items-start gap-3 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <span>
                      {questionnaire.consentLabel}{" "}
                      <Link to={footer.legalLinks.privacy.path} className="text-primary-dark underline">
                        En savoir plus
                      </Link>
                    </span>
                  </label>
                </>
              )}

              <p className="mt-6 text-xs text-gray-500">
                <span aria-hidden="true" className="text-red-600">*</span> Champs obligatoires
              </p>

              <div className="mt-6 flex items-center justify-between gap-4">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => goTo(stepIndex - 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <PiArrowLeftBold aria-hidden="true" /> Retour
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={status === "loading" || (isLast && !consent)}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark transition disabled:opacity-50"
                >
                  {isLast ? (status === "loading" ? "Envoi…" : "Envoyer mes réponses") : "Continuer"}
                  {!isLast && <PiArrowRightBold aria-hidden="true" />}
                </button>
              </div>

              <div aria-live="polite">
                {status === "error" && (
                  <p className="mt-4 text-center font-medium text-red-700">
                    L'envoi n'a pas fonctionné. Vos réponses sont conservées : réessayez dans un instant ou écrivez-moi à{" "}
                    <a href={`mailto:${company.mail}`} className="underline">
                      {company.mail}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>

            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-gray-500">
              <PiFloppyDiskFill aria-hidden="true" />
              {fromDemo
                ? "Vos choix faits sur la démo sont déjà remplis (métier, nom, couleur, ambiance)."
                : restored
                  ? "Vos réponses précédentes ont été retrouvées."
                  : "Vos réponses sont enregistrées sur cet appareil au fur et à mesure."}
              <button type="button" onClick={reset} className="underline hover:text-gray-800">
                Tout effacer
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
