/* Shows IPA with Luciole's colours:
     ‿ liaison      → cyan  (.lz)   e.g. vu.z‿a.ve
     ⁀ enchaînement → pink  (.enc)  e.g. i.l⁀a
   The consonant just before the mark is coloured with it.
   Usage: <Ipa text="vu.z‿a.ve" />  → /vu.z‿a.ve/ (slashes added unless slashes={false})
   decorative: hidden from screen readers (inside a button, where IPA symbols
   would be read out as noise; the button says the word instead)

   In plain JS we built an HTML string and used innerHTML. In React we return
   real elements instead: safer (no HTML injection) and React can update it.  */
const LINK = /(\.?[a-zʁʒʃɲ]?[‿⁀])/g;

export default function Ipa({ text, slashes = true, className = "", decorative = false }) {
  if (!text) return null;
  const parts = text.split(LINK).filter(Boolean);
  return (
    <span className={className || undefined} aria-hidden={decorative || undefined}>
      {slashes && "/"}
      {parts.map((part, i) =>
        part.endsWith("‿") ? <span key={i} className="lz">{part}</span>
        : part.endsWith("⁀") ? <span key={i} className="enc">{part}</span>
        : part
      )}
      {slashes && "/"}
    </span>
  );
}
