/* POST /api/traduire/check → is this exact request already in the cache?
   Database only, never DeepL: the page asks while you type, to show
   "déjà traduit · 0 caractère" before you click.
   body: { text, source, target, formality }   answer: { hit: { id, times } | null } */
import { NextResponse } from "next/server";
import { invalidRequest } from "@/lib/traduire/langs";
import { currentUser, findCached } from "@/lib/traduire/store";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const req = { text: typeof body.text === "string" ? body.text.trim() : "", source: body.source,
                target: body.target, formality: body.formality ?? "default" };
  if (invalidRequest(req)) return NextResponse.json({ hit: null });
  try {
    const user = await currentUser();
    const row = await findCached(user.id, req);
    return NextResponse.json({ hit: row ? { id: row.id, times: row.timesRequested } : null });
  } catch (err) {
    console.error("[traduire/check]", err);
    return NextResponse.json({ hit: null });
  }
}
