/* Luciole · Vocabulaire: one shape for every "item" (a word or a phrase),
   wherever it comes from: the A1 data, the Dictionnaire, later the translator.
     { fr, base, en, ipa, t, g, img, icon, audio, conj, ex, exIpa, exEn, src, from }
   An item is identified by its French text (key). Safe on server and browser. */
import { DAY_ICONS } from "./dayIcons";

const AUDIO_PREFIX = "https://upload.wikimedia.org/wikipedia/commons/";

export const MAX_ITEM_CHARS = 500;   // a list item is a practice card: a phrase, not a whole text

export const itemKey = item => item.fr;

// "un acteur · une actrice" → "un acteur, une actrice" (what the voice reads)
export const sayText = item => item.fr.replace(/ · /g, ", ");

export const audioUrl = item =>
  !item.audio ? "" : /^https?:/.test(item.audio) ? item.audio : AUDIO_PREFIX + item.audio;

// The verb whose conjugation page to open: "se marier" → "marier", "s'amuser" → "amuser"
export const conjHref = item => `/dictionnaire/conjugaison/${encodeURIComponent(item.base.replace(/^(se |s')/, ""))}`;

export const iconSrc = item => (item.icon ? `/img/vocab/${item.icon}.png` : "");

/* Vocabulary icons that have a day ("jour") drawing; the list lives in dayIcons.js. */
const HAS_DAY = new Set(DAY_ICONS);
// "a1/bus" → "/img/vocab/jour/a1/bus.png", or "" when there's no day drawing
export const dayIconOf = icon => (icon && HAS_DAY.has(icon) ? `/img/vocab/jour/${icon}.png` : "");
export const dayIconSrc = item => dayIconOf(item.icon);

/* A dictionary result (what /api/dictionnaire returns) → an item for a list */
export function itemFromDictionary(e) {
  const article = e.g === "mf" && !e.art ? "" : e.art || "";
  const ipaArt = { "le ": "lə ", "la ": "la ", "l'": "l" }[article];
  const startsVowel = /^[aeiouyɛɔœøəɑ]/.test(e.ipa || "");
  const withArticle = article === "les " ? (startsVowel ? "le.z‿" : "le ") : ipaArt ?? "";
  return {
    fr: article + e.fr, base: e.fr, en: e.senses?.[0]?.text || "",
    ipa: e.ipa ? withArticle + e.ipa : "", t: e.pos || "", g: e.g || "",
    audio: e.audio || "", conj: !!e.verb, from: "dictionnaire",
  };
}
