/* Server helper: a grammar example as a Les mots item (French + IPA + English, opens the word panel). */
import { transcribe } from "@/lib/ipa/transcribe";

export const plain = fr => fr.replace(/[{}]/g, "");
export const ipaOf = fr => { try { return transcribe(plain(fr).replace(/ ?↗$/, "")).ipa; } catch { return ""; } };

export function exampleItem(e, key, { title, verb } = {}) {
  return {
    fr: plain(e.fr), mark: e.fr, ipa: ipaOf(e.fr), en: e.en, t: "phrase", from: "grammaire",
    src: title ? `Grammaire · ${title}` : "Grammaire", ...(verb ? { base: verb, conj: true } : {}), key,
  };
}
