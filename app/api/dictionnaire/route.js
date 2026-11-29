/* =========================================================
   Luciole's first backend route: GET /api/dictionnaire
   A Route Handler runs on the server (your laptop's Node process), never in
   the browser. It reads the 16 MB dictionary from disk and sends back only
   the results, as JSON.

     /api/dictionnaire?q=apple&lang=auto          → search result
     /api/dictionnaire?q=fen&lang=auto&type=suggest → autocomplete suggestions

   Try it in the browser: http://localhost:3000/api/dictionnaire?q=pomme
   ========================================================= */
import { search, suggest } from "@/lib/dictionnaire/engine";

const LANGS = new Set(["auto", "en", "fr"]);

export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const q = (params.get("q") || "").slice(0, 60);            // never trust input: cap its length
  const lang = LANGS.has(params.get("lang")) ? params.get("lang") : "auto";

  if (params.get("type") === "suggest") {
    return Response.json({ suggestions: suggest(q, lang) });
  }
  return Response.json(search(q, lang));
}
