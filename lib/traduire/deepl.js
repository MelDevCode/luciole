/* Luciole · the ONLY file that talks to DeepL. Server only.
   "server-only" makes the build fail if a "use client" file ever imports
   this, so the key in DEEPL_API_KEY can't leak to the browser.

   Free keys end in ":fx" and use api-free.deepl.com; paid keys use api.deepl.com.
   DEEPL_API_URL (optional) points somewhere else, e.g. a fake server for tests. */
import "server-only";
import { langOf } from "./langs";

function config() {
  const key = process.env.DEEPL_API_KEY;
  if (!key) throw new DeepLError("DEEPL_API_KEY manque dans .env.local.", 500);
  const base = process.env.DEEPL_API_URL || (key.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com");
  return { key, base };
}

export class DeepLError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

// DeepL's error codes → a message for the page
const ERRORS = {
  403: "Clé DeepL refusée : vérifie DEEPL_API_KEY.",
  429: "Trop de demandes d'un coup : réessaie dans un instant.",
  456: "Crédit DeepL épuisé.",
};

async function call(path, init) {
  const { key, base } = config();
  let res;
  try {
    res = await fetch(base + path, {
      ...init,
      headers: { Authorization: `DeepL-Auth-Key ${key}`, "Content-Type": "application/json" },
      cache: "no-store",
    });
  } catch {
    throw new DeepLError("Impossible de joindre DeepL (connexion ?).", 502);
  }
  if (!res.ok) throw new DeepLError(ERRORS[res.status] ?? `DeepL a répondu ${res.status}.`, res.status === 456 ? 402 : 502);
  return res.json();
}

/** Translate one text. Returns { text, billed }. This is the call that costs characters. */
export async function translate({ text, source, target, formality, context }) {
  const body = {
    text: [text],
    source_lang: source.toUpperCase(),
    target_lang: langOf(target).deepl,
    show_billed_characters: true,
  };
  // "prefer_" = use it when the language supports it, ignore it otherwise (no error)
  if (formality !== "default") body.formality = `prefer_${formality}`;
  if (context?.trim()) body.context = context.trim();          // helps DeepL, never billed

  const data = await call("/v2/translate", { method: "POST", body: JSON.stringify(body) });
  const t = data.translations?.[0];
  if (!t) throw new DeepLError("Réponse DeepL inattendue.", 502);
  return { text: t.text, billed: t.billed_characters ?? text.length };
}

/** How much of the credit is used. Free: this call costs nothing. */
export async function usage() {
  const d = await call("/v2/usage", { method: "GET" });
  return { count: d.character_count, limit: d.character_limit };
}
