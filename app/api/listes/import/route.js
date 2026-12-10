/* POST /api/listes/import  { lists, status, notes }
   The one-time move of what the browser had saved (localStorage).
   Does nothing if the database already has lists or marks for this user. */
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/traduire/store";
import { importFromBrowser } from "@/lib/vocab/store";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const user = await currentUser();
  const result = await importFromBrowser(user.id, {
    lists: Array.isArray(body.lists) ? body.lists : [],
    status: body.status && typeof body.status === "object" ? body.status : {},
    notes: body.notes && typeof body.notes === "object" ? body.notes : {},
  });
  return NextResponse.json(result);
}
