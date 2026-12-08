/**
 * Mise en forme des réponses du questionnaire client pour EmailJS
 * (même template que le formulaire de contact : {{subject}}, {{{summary_html}}}…).
 */
import { questionnaireSteps, METIERS } from "../config/questionnaire";
import { COLORS, AMBIANCES } from "../config/palette";
import { escapeHtml } from "./emailParams";

/** Questions visibles d'une étape selon les réponses déjà données. */
export const visibleFields = (step, answers) => step.fields.filter((field) => !field.when || field.when(answers));

const labelOf = (options, value) => options?.find((option) => option.value === value)?.label ?? value;

/** Réponse lisible (libellé des choix, nom de la couleur…). */
export function displayAnswer(field, value) {
  if (value == null || value === "" || (Array.isArray(value) && value.length === 0)) return "";
  switch (field.type) {
    case "choice":
    case "select":
      return labelOf(field.options, value);
    case "multi":
      return value.map((v) => labelOf(field.options, v)).join(", ");
    case "color": {
      const named = COLORS.find((color) => color.value.toLowerCase() === value.toLowerCase());
      return named ? `${named.name} (${value})` : value;
    }
    case "ambiance":
      return labelOf(AMBIANCES, value);
    default:
      return String(value).trim();
  }
}

const PRESETS = ["artisan", "coiffeur", "restaurant", "psychologue"];
const LEGAL_FORMS = {
  micro: "Micro-entreprise",
  liberal: "Entreprise individuelle (profession libérale)",
  eurl: "EURL",
  sarl: "SARL",
  sas: "SAS",
  association: "Association",
};

/** Bloc à coller dans src/clients/<nom>/client.js pour créer la démo du client. */
export function buildClientSnippet(a) {
  const s = (value) => JSON.stringify(value ?? "");
  const preset = PRESETS.includes(a.metier) ? a.metier : "artisan";
  const lines = [
    `  preset: ${s(preset)},${PRESETS.includes(a.metier) ? "" : " // activité : " + (a.metierAutre || "autre")}`,
    `  theme: { ${[a.couleur && `primary: ${s(a.couleur)}`, a.ambiance && `background: ${s(a.ambiance)}`].filter(Boolean).join(", ")} },`,
    `  company: {`,
    `    name: ${s(a.entreprise)},`,
    `    phone: ${s(a.telephone)},`,
    `    mail: ${s(a.email)},`,
    `    description: ${s(a.specialite)},`,
    `  },`,
    a.metier === "psychologue" && `  practitioner: { name: ${s(a.praticien || a.contactNom)} },`,
    `  address: { street: ${s(a.adresse)}, zip: ${s(a.codePostal)}, city: ${s(a.ville)} },`,
    `  coordinates: { latitude: 0, longitude: 0 }, // ← à compléter (clic droit sur Google Maps)`,
    `  social: { facebook: ${s(a.facebook)}, instagram: ${s(a.instagram)}, linkedin: "" },`,
    `  legal: {`,
    `    form: ${s(LEGAL_FORMS[a.formeJuridique] ?? "")},`,
    `    capital: ${s(a.capital)},`,
    `    siret: ${s(a.siret)},`,
    `    vat: ${s(a.tva)},`,
    `    director: ${s(a.contactNom)},`,
    a.metier === "psychologue" && `    registrationNumber: ${s(a.numeroPro)},`,
    `  },`,
    a.reservation && `  overrides: { booking: { url: ${s(a.reservation)} } },`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function buildQuestionnaireEmail({ answers, siteConfig }) {
  const sections = questionnaireSteps
    .map((step) => ({
      title: step.title,
      rows: visibleFields(step, answers)
        .map((field) => ({ label: field.label, value: displayAnswer(field, answers[field.name]) }))
        .filter((row) => row.value),
    }))
    .filter((section) => section.rows.length);

  const snippet = buildClientSnippet(answers);
  const cell = "border-bottom:1px solid #eee;padding:8px;vertical-align:top";

  const summaryHtml =
    sections
      .map(
        ({ title, rows }) =>
          `<h3 style="font-family:Arial,sans-serif;font-size:15px;color:#111;margin:22px 0 6px">${escapeHtml(title)}</h3>` +
          `<table cellspacing="0" style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:14px">${rows
            .map(
              ({ label, value }) =>
                `<tr><td style="${cell};color:#666;width:38%"><strong>${escapeHtml(label)}</strong></td>` +
                `<td style="${cell};color:#111">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`
            )
            .join("")}</table>`
      )
      .join("") +
    `<h3 style="font-family:Arial,sans-serif;font-size:15px;color:#111;margin:26px 0 6px">Bloc pour client.js</h3>` +
    `<pre style="background:#f4f4f5;border-radius:8px;padding:12px;font-size:12px;white-space:pre-wrap">${escapeHtml(snippet)}</pre>`;

  const summaryText =
    sections
      .map(({ title, rows }) => `== ${title} ==\n` + rows.map(({ label, value }) => `${label} : ${value}`).join("\n"))
      .join("\n\n") + `\n\n== Bloc pour client.js ==\n${snippet}`;

  const metier = answers.metier === "autre" ? answers.metierAutre : labelOf(METIERS, answers.metier);

  return {
    subject: `Questionnaire client — ${answers.entreprise} (${metier})`,
    form_title: "Questionnaire client",
    site_name: siteConfig.company.name,
    site_url: siteConfig.siteUrl ?? "",
    from_name: answers.contactNom ?? "",
    reply_to: answers.email ?? "",
    name: answers.contactNom ?? "",
    email: answers.email ?? "",
    phone: answers.telephone ?? "",
    sent_at: new Date().toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" }),
    summary_html: summaryHtml,
    summary_text: summaryText,
  };
}
