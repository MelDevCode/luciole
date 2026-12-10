/* /api/listes
   GET  → { lists: [{ id, name, items }], status: { key: "sais" }, notes: { key: "…" } }
   POST { id?, name, items? } → the new list (id: the browser may choose it, a UUID) */
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/traduire/store";
import { loadAll, createList } from "@/lib/vocab/store";

export async function GET() {
  try {
    const user = await currentUser();
    return NextResponse.json(await loadAll(user.id));
  } catch (err) {
    console.error("[listes]", err);
    return NextResponse.json({ error: "Impossible de charger les listes." }, { status: 500 });
  }
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  try {
    const user = await currentUser();
    const list = await createList(user.id, { id: body.id, name: body.name, items: Array.isArray(body.items) ? body.items.slice(0, 500) : [] });
    return NextResponse.json({ list }, { status: 201 });
  } catch (err) {
    console.error("[listes]", err);
    return NextResponse.json({ error: "Impossible de créer la liste." }, { status: 500 });
  }
}
