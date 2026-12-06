/* POST /api/traduire  → translate a text (cache first, DeepL only if needed)
   body: { text, source, target, formality, context?, force? }
   answer: { translation, cached, billed }

   force: true = "Retraduire": ask DeepL again even if it's in the cache
   (e.g. with a new context). That one IS billed.                         */
import { NextResponse } from "next/server";
import { invalidRequest } from "@/lib/traduire/langs";
import { translate, DeepLError } from "@/lib/traduire/deepl";
import { currentUser, findCached, touch, saveTranslation, replaceTranslation, withIpa } from "@/lib/traduire/store";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const req = {
    text: typeof body.text === "string" ? body.text.trim() : "",
    source: body.source, target: body.target, formality: body.formality ?? "default",
    context: typeof body.context === "string" ? body.context.slice(0, 1000) : "",
  };
  const problem = invalidRequest(req);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });

  try {
    const user = await currentUser();
    const cached = await findCached(user.id, req);

    // 1. In the cache and not forced: free
    if (cached && !body.force) {
      return NextResponse.json({ translation: await withIpa(await touch(cached.id)), cached: true, billed: 0 });
    }

    // 2. Ask DeepL (billed)
    const result = await translate(req);
    const translation = cached
      ? await replaceTranslation(cached.id, req, result)
      : await saveTranslation(user.id, req, result);
    // 3. the IPA of the French side, saved with it (free)
    return NextResponse.json({ translation: await withIpa(translation), cached: false, billed: result.billed });
  } catch (err) {
    if (err instanceof DeepLError) return NextResponse.json({ error: err.message }, { status: err.status });
    console.error("[traduire]", err);
    return NextResponse.json({ error: "Erreur du serveur (base de données ?)." }, { status: 500 });
  }
}
