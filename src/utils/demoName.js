/**
 * Démos : « Votre nom ici ». Remplace à l'écran le nom fictif de la démo (« Martin Plomberie »)
 * par celui que tape le prospect dans le panneau « Personnaliser » : en-tête, textes, légendes,
 * pied de page, titre de l'onglet…
 *
 * Fonctionne sur le texte déjà affiché (les textes des métiers sont écrits avec le nom à l'avance),
 * et suit les changements de page grâce à un MutationObserver. Rien n'est modifié dans la
 * configuration : effacer le nom remet le texte d'origine. Utilisé uniquement par DemoPanel.
 */

const originals = new WeakMap(); // nœud texte → texte d'origine
const written = new WeakMap(); // nœud texte → dernier texte écrit par nous
let current = { from: "", to: "" };
let observer = null;

const SKIP = "[data-demo-panel], script, style, textarea, input, select, code";

function processText(node) {
  if (!current.from || node.parentElement?.closest(SKIP)) return;

  // Texte changé depuis notre dernier passage (React, changement de page) : c'est le nouvel original
  if (written.has(node) && written.get(node) !== node.nodeValue) {
    originals.delete(node);
    written.delete(node);
  }

  const original = originals.get(node) ?? node.nodeValue;
  if (!original.includes(current.from)) return;
  originals.set(node, original);

  const next = current.to ? original.split(current.from).join(current.to) : original;
  if (node.nodeValue !== next) node.nodeValue = next;
  written.set(node, next);
}

function walk(root) {
  if (root.nodeType === Node.TEXT_NODE) return processText(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) processText(walker.currentNode);
}

function startObserver() {
  if (observer || typeof MutationObserver === "undefined") return;
  observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "characterData") processText(mutation.target);
      else mutation.addedNodes.forEach(walk);
    }
  });
  // documentElement : le corps de page ET le <title> de l'onglet
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
}

/** Affiche `to` à la place de `from` partout sur la page ; `to` vide = texte d'origine. */
export function setDemoName(from, to) {
  if (typeof document === "undefined" || !from) return;
  current = { from, to: (to ?? "").trim() };
  startObserver();
  walk(document.documentElement);
}
