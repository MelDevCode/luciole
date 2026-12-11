/* /api/listes/:id/items
   POST   { item }     → add a word or phrase (gets its IPA here if it has none)
   PATCH  ?key=la+pomme { en } → change its translation
   DELETE ?key=la+pomme → remove it from the list */
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/traduire/store";
import { addItem, updateItem, removeItem } from "@/lib/vocab/store";

export async function POST(request, { params }) {
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const user = await currentUser();
  const item = await addItem(user.id, id, body.item);
  return item ? NextResponse.json({ item }, { status: 201 })
    : NextResponse.json({ error: "Liste introuvable ou mot vide." }, { status: 400 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const key = new URL(request.url).searchParams.get("key") ?? "";
  const body = await request.json().catch(() => ({}));
  const user = await currentUser();
  const item = await updateItem(user.id, id, key, { en: body.en });
  return item ? NextResponse.json({ item })
    : NextResponse.json({ error: "Liste ou mot introuvable." }, { status: 404 });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const key = new URL(request.url).searchParams.get("key") ?? "";
  const user = await currentUser();
  return (await removeItem(user.id, id, key)) ? new NextResponse(null, { status: 204 })
    : NextResponse.json({ error: "Liste introuvable." }, { status: 404 });
}
