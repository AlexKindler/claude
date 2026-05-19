import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUserId } from "@/lib/session";
import { listContacts, setContacts } from "@/lib/progress";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ contacts: listContacts(userId) });
}

const schema = z.object({
  contacts: z
    .array(z.object({ name: z.string().max(80), phone: z.string().max(30) }))
    .max(3),
});

export async function PUT(req: Request) {
  const userId = await requireUserId();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "bad request" }, { status: 400 });
  return NextResponse.json({ contacts: setContacts(userId, parsed.data.contacts) });
}
