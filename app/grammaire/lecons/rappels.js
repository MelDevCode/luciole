/* Rappels · spaced repetition for the grammar lessons (saved in the browser).
   After a recall, the next one is due in 1, 3, 7, 21, then 60 days (the gaps widen
   each time you remember; « À revoir » starts again at 1 day).                      */
const KEY = "luciole.grammaire.rappels";
export const STEPS = [1, 3, 7, 21, 60];

const today = () => new Date().toISOString().slice(0, 10);
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

export function loadRappels() {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function save(all) { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* private mode: nothing to keep */ } }

/** remembered: true → next step; false → back to the start */
export function recordRecall(id, remembered) {
  const all = loadRappels();
  const step = remembered ? Math.min((all[id]?.step ?? -1) + 1, STEPS.length - 1) : 0;
  all[id] = { step, due: addDays(STEPS[step]), last: today() };
  save(all);
  return all[id];
}

export const isDue = r => r && r.due <= today();
