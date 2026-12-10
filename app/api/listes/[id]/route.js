/* /api/listes/:id
   PATCH  { name } → rename
   DELETE          → delete the list and its items */
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/traduire/store";
import { renameList, deleteList } from "@/lib/vocab/store";

const notFound = () => NextResponse.json({ error: "Liste introuvable." }, { status: 404 });

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const user = await currentUser();
  const list = await renameList(user.id, id, body.name);
  return list ? NextResponse.json({ list: { id: list.id, name: list.name } }) : notFound();
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const user = await currentUser();
  return (await deleteList(user.id, id)) ? new NextResponse(null, { status: 204 }) : notFound();
}
