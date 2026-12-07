/**
 * Prépare les variables envoyées à EmailJS, quel que soit le métier.
 *
 * Le template EmailJS est UNIQUE pour tous les sites : il affiche simplement
 * {{subject}}, {{{summary_html}}} (ou {{summary_text}}), {{from_name}}, {{reply_to}}…
 * Le détail des champs (qui change selon le métier) est mis en forme ici.
 * Voir emailjs/README.md pour le template à copier dans EmailJS.
 */

export const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** "2026-12-24" → "24/12/2026" */
const formatDate = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
};

/** Valeur lisible d'un champ : libellé de l'option pour une liste, date au format français… */
function displayValue(field, rawValue) {
  const value = String(rawValue ?? "").trim();
  if (!value) return "";
  if (field.type === "select") {
    return field.options?.find((option) => option.value === value)?.label ?? value;
  }
  if (field.type === "date") return formatDate(value);
  return value;
}

export function buildEmailParams({ fields, formData, siteConfig }) {
  const { company, contact, siteUrl } = siteConfig;

  // Une ligne par champ rempli, dans l'ordre du formulaire
  const rows = fields
    .map((field) => ({ label: field.label, value: displayValue(field, formData[field.name]) }))
    .filter((row) => row.value);

  const summaryText = rows.map(({ label, value }) => `${label} : ${value}`).join("\n");

  const summaryHtml = `<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ({ label, value }) =>
        `<tr><td style="border-bottom:1px solid #eee;color:#666;white-space:nowrap;vertical-align:top;width:1%"><strong>${escapeHtml(
          label
        )}</strong></td><td style="border-bottom:1px solid #eee;color:#111">${escapeHtml(value).replace(
          /\n/g,
          "<br>"
        )}</td></tr>`
    )
    .join("")}</table>`;

  return {
    // Champs bruts (name, phone, email, message…) : toujours disponibles dans le template
    ...formData,

    // Variables communes à tous les métiers
    subject: `${contact.emailSubject ?? "Nouveau message"} — ${company.name}`,
    form_title: contact.title,
    site_name: company.name,
    site_url: siteUrl ?? "",
    from_name: formData.name ?? "",
    reply_to: formData.email ?? "",
    sent_at: new Date().toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" }),
    summary_text: summaryText,
    summary_html: summaryHtml,
  };
}
