/* PUT /api/marques  { key, status?, note? }
   "Je sais / À revoir" (status) and my note for one word. */
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/traduire/store";
import { setMark } from "@/lib/vocab/store";

export async function PUT(request) {
  const body = await request.json().catch(() => ({}));
  if (typeof body.key !== "string" || !body.key.trim()) return NextResponse.json({ error: "Mot manquant." }, { status: 400 });
  const user = await currentUser();
  await setMark(user.id, body.key.slice(0, 500), { status: body.status, note: body.note });
  return new NextResponse(null, { status: 204 });
}
