/* /api/traduire/<id>
   GET    → the translation and its saved segments (free: database only)
   PUT    → save the alignment. body: { segments: [{ sourceText, targetText, edited }], manual }
   DELETE → delete the translation (its segments go with it: ON DELETE CASCADE) */
import { NextResponse } from "next/server";
import { currentUser, getTranslation, saveSegments, deleteTranslation, withIpa } from "@/lib/traduire/store";

const notFound = () => NextResponse.json({ error: "Traduction introuvable." }, { status: 404 });
const UUID = /^[0-9a-f-]{36}$/i;

export async function GET(_request, { params }) {
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const user = await currentUser();
  const t = await withIpa(await getTranslation(user.id, id));   // older translations get their IPA now
  return t ? NextResponse.json({ translation: t }) : notFound();
}

export async function PUT(request, { params }) {
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const body = await request.json().catch(() => ({}));
  const list = Array.isArray(body.segments) ? body.segments : null;
  const ok = list && list.length <= 500 && list.every(s =>
    typeof s?.sourceText === "string" && typeof s?.targetText === "string" &&
    s.sourceText.length + s.targetText.length < 20000);
  if (!ok) return NextResponse.json({ error: "Segments invalides." }, { status: 400 });

  const user = await currentUser();
  if (!(await getTranslation(user.id, id))) return notFound();
  const saved = await saveSegments(id, list, !!body.manual);
  return NextResponse.json({ segments: saved });
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const user = await currentUser();
  return (await deleteTranslation(user.id, id)) ? NextResponse.json({ ok: true }) : notFound();
}
