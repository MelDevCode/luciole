/* Which A1 words can be drawn but still have no icon?
   Run:  node scripts/vocab-icons-todo.mjs
   Prints them in groups of 8 (the sheets in docs/image-prompts.md hold 24),
   ready to paste after the icon prompt in docs/image-prompts.md.
   (Node may warn "MODULE_TYPELESS_PACKAGE_JSON": harmless, ignore it.)  */
import { COLLECTIONS } from "../lib/vocab/data.js";

const todo = [];
const seen = new Set();
for (const c of COLLECTIONS) for (const s of c.sections) for (const w of s.words) {
  if (w.img && !w.icon && !seen.has(w.fr)) { seen.add(w.fr); todo.push(`${w.fr} (${w.en})`); }
}
console.log(`${todo.length} words need an icon → ${Math.ceil(todo.length / 8)} sheets of 8\n`);
for (let i = 0; i < todo.length; i += 8) {
  console.log(`Sheet ${i / 8 + 1}:`);
  todo.slice(i, i + 8).forEach((w, n) => console.log(`  ${n + 1}. ${w}`));
  console.log();
}
