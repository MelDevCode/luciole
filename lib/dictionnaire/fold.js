/* "Fenêtre" → "fenetre", "cœur" → "coeur": for accent-insensitive search.
   Shared by the server engine and the browser (it has no data, so it's safe in both). */
export function fold(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/œ/g, "oe").replace(/æ/g, "ae").toLowerCase();
}
