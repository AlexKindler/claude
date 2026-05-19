import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUserId } from "@/lib/session";
import { setReminderTime } from "@/lib/progress";

const schema = z.object({ time: z.string().regex(/^\d{2}:\d{2}$/) });

export async function PUT(req: Request) {
  const userId = await requireUserId();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "bad request" }, { status: 400 });
  const r = setReminderTime(userId, parsed.data.time);
  if ("error" in r) return NextResponse.json(r, { status: 400 });
  return NextResponse.json({ ok: true });
}
