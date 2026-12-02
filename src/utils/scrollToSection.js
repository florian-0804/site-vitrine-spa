const HEADER_OFFSET = 80; // hauteur du header fixe

export const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (!element) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

  window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
};
