/* /api/listes/:id/items
   POST   { item }     → add a word or phrase (gets its IPA here if it has none)
   DELETE ?key=la+pomme → remove it from the list */
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/traduire/store";
import { addItem, removeItem } from "@/lib/vocab/store";

export async function POST(request, { params }) {
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const user = await currentUser();
  const item = await addItem(user.id, id, body.item);
  return item ? NextResponse.json({ item }, { status: 201 })
    : NextResponse.json({ error: "Liste introuvable ou mot vide." }, { status: 400 });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const key = new URL(request.url).searchParams.get("key") ?? "";
  const user = await currentUser();
  return (await removeItem(user.id, id, key)) ? new NextResponse(null, { status: 204 })
    : NextResponse.json({ error: "Liste introuvable." }, { status: 404 });
}
