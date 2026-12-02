/** Numéro "06 00 01 02 03" → "tel:+33600010203" (format international pour les mobiles) */
export const toTelHref = (phone) => {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("0") ? `+33${digits.slice(1)}` : digits}`;
};
