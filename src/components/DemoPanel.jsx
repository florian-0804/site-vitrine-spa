import { useEffect, useId, useState } from "react";
import { PiPaletteFill, PiXBold, PiCheckBold, PiWarningFill } from "react-icons/pi";
import { themeStore, useTheme } from "../utils/themeStore";

/**
 * Panneau « Personnaliser » : visible uniquement sur les démos (VITE_DEMO=true) et en local.
 * Le prospect essaie des couleurs et des ambiances, puis vous envoie le lien :
 * ses choix sont dans l'adresse (?couleur=…&ambiance=…).
 */

const COLORS = [
  { name: "Bleu", value: "#2563EB" },
  { name: "Bleu nuit", value: "#1E3A8A" },
  { name: "Sarcelle", value: "#0F766E" },
  { name: "Vert sauge", value: "#4F7F6B" },
  { name: "Vert forêt", value: "#166534" },
  { name: "Prune", value: "#9D3D6B" },
  { name: "Violet", value: "#6D28D9" },
  { name: "Framboise", value: "#BE123C" },
  { name: "Terracotta", value: "#B4462B" },
  { name: "Ocre", value: "#A16207" },
  { name: "Taupe", value: "#78665A" },
  { name: "Ardoise", value: "#334155" },
];

const AMBIANCES = [
  { value: "doux", label: "Doux", description: "Teinte légère et uniforme" },
  { value: "aurora", label: "Aurora", description: "Halos de couleur diffus" },
  { value: "papier", label: "Papier", description: "Halos + grain façon papier" },
];

const HEX = /^#[0-9a-f]{6}$/i;

/** Contraste entre la couleur et le blanc (texte des boutons). 4,5 = minimum recommandé. */
function contrastWithWhite(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05);
}

/** Écrit les choix dans l'adresse de la page, sans recharger ni perturber la navigation. */
function syncUrl({ primary, background }) {
  const url = new URL(window.location.href);
  const { initial } = themeStore;
  const set = (key, value, defaultValue) =>
    value && value.toLowerCase() !== String(defaultValue).toLowerCase()
      ? url.searchParams.set(key, value.replace("#", ""))
      : url.searchParams.delete(key);
  set("couleur", primary, initial.primary);
  set("ambiance", background, initial.background);
  window.history.replaceState(window.history.state, "", url);
}

export default function DemoPanel() {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(null);
  const panelId = useId();

  // Au chargement : on applique les choix présents dans l'adresse (lien envoyé par le prospect)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const couleur = `#${params.get("couleur") ?? ""}`;
    const ambiance = params.get("ambiance");
    const patch = {};
    if (HEX.test(couleur)) patch.primary = couleur;
    if (AMBIANCES.some((a) => a.value === ambiance)) patch.background = ambiance;
    if (Object.keys(patch).length) themeStore.set(patch);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const update = (patch) => {
    themeStore.set(patch);
    syncUrl(themeStore.get());
    setCopied(null);
  };

  const reset = () => {
    themeStore.reset();
    syncUrl(themeStore.get());
    setCopied(null);
  };

  const copy = async (what, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
    } catch {
      window.prompt("Copiez ce texte :", text);
    }
  };

  const primary = theme.primary ?? "#2563EB";
  const lowContrast = HEX.test(primary) && contrastWithWhite(primary) < 4.5;
  const snippet = `theme: { primary: "${primary.toUpperCase()}", background: "${theme.background}" },`;

  return (
    <div className="fixed left-4 bottom-20 md:bottom-6 z-50 print:hidden">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Personnaliser la démo"
          className="mb-3 w-[min(22rem,calc(100vw-2rem))] max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl ring-1 ring-black/5 p-5 text-sm text-gray-700"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-bold text-base text-gray-900">Personnaliser la démo</p>
              <p className="text-xs text-gray-500">Essayez, le site change en direct.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 -m-1.5 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              aria-label="Fermer le panneau"
            >
              <PiXBold aria-hidden="true" />
            </button>
          </div>

          {/* Couleur */}
          <fieldset>
            <legend className="font-semibold text-gray-900 mb-2">Couleur principale</legend>
            <div className="grid grid-cols-6 gap-2">
              {COLORS.map((color) => {
                const selected = primary.toLowerCase() === color.value.toLowerCase();
                return (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => update({ primary: color.value })}
                    title={color.name}
                    aria-label={color.name}
                    aria-pressed={selected}
                    className={`aspect-square rounded-full flex items-center justify-center text-white transition-transform hover:scale-110 ${
                      selected ? "ring-2 ring-offset-2 ring-gray-900" : ""
                    }`}
                    style={{ backgroundColor: color.value }}
                  >
                    {selected && <PiCheckBold aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            <label className="mt-3 flex items-center gap-3 cursor-pointer">
              <input
                type="color"
                value={HEX.test(primary) ? primary : "#2563EB"}
                onChange={(event) => update({ primary: event.target.value })}
                className="h-8 w-10 cursor-pointer rounded border border-gray-300 bg-white p-0.5"
              />
              <span>Autre couleur…</span>
            </label>
            {lowContrast && (
              <p className="mt-2 flex gap-2 text-xs text-amber-700">
                <PiWarningFill aria-hidden="true" className="shrink-0 mt-0.5" />
                Couleur assez claire : le texte blanc des boutons sera moins lisible.
              </p>
            )}
          </fieldset>

          {/* Ambiance */}
          <fieldset className="mt-5">
            <legend className="font-semibold text-gray-900 mb-2">Ambiance du fond</legend>
            <div className="grid grid-cols-3 gap-2">
              {AMBIANCES.map((ambiance) => {
                const selected = theme.background === ambiance.value;
                return (
                  <button
                    key={ambiance.value}
                    type="button"
                    onClick={() => update({ background: ambiance.value })}
                    aria-pressed={selected}
                    className={`rounded-xl border px-2 py-2.5 text-center transition-colors ${
                      selected
                        ? "border-primary bg-primary-light text-primary-dark font-semibold"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <span className="block">{ambiance.label}</span>
                    <span className="block text-[11px] leading-tight text-gray-500 font-normal mt-0.5">
                      {ambiance.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Partage */}
          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => copy("lien", window.location.href)}
              className="w-full rounded-xl bg-primary text-white font-semibold py-2.5 hover:bg-primary-dark"
            >
              {copied === "lien" ? "Lien copié ✓" : "Copier le lien avec mes choix"}
            </button>
            <button type="button" onClick={reset} className="w-full rounded-xl py-2 text-gray-600 hover:bg-gray-100">
              Revenir aux réglages d'origine
            </button>
          </div>

          {/* Pour le développeur */}
          <details className="mt-4 border-t border-gray-100 pt-3">
            <summary className="cursor-pointer text-xs text-gray-500">Code pour client.js</summary>
            <div className="mt-2 flex items-center gap-2">
              <code className="flex-1 rounded-lg bg-gray-100 px-2 py-1.5 text-[11px] text-gray-800 break-all">{snippet}</code>
              <button
                type="button"
                onClick={() => copy("code", snippet)}
                className="shrink-0 rounded-lg border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50"
              >
                {copied === "code" ? "Copié ✓" : "Copier"}
              </button>
            </div>
          </details>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex items-center gap-2 rounded-full bg-gray-900 text-white pl-3.5 pr-4 py-2.5 shadow-lg font-semibold text-sm hover:bg-gray-800"
      >
        <PiPaletteFill aria-hidden="true" className="text-lg" />
        Personnaliser
      </button>
    </div>
  );
}
