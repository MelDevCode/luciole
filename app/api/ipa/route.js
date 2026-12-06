/* POST /api/ipa  { text } → the transcription (lib/ipa/transcribe.js)
   Free and local: no outside service, just Luciole's dictionary and rules. */
import { NextResponse } from "next/server";
import { transcribe, MAX_IPA_CHARS } from "@/lib/ipa/transcribe";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const text = typeof body.text === "string" ? body.text : "";
  if (!text.trim()) return NextResponse.json({ error: "Texte vide." }, { status: 400 });
  if (text.length > MAX_IPA_CHARS) return NextResponse.json({ error: `Texte trop long (maximum ${MAX_IPA_CHARS} caractères).` }, { status: 400 });
  return NextResponse.json(transcribe(text));
}
