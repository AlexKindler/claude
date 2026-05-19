import { NextResponse } from "next/server";
import { z } from "zod";
import { signup } from "@/lib/auth";
import { getSession } from "@/lib/session";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Email and 8+ character password required." },
      { status: 400 },
    );
  }
  const result = signup(parsed.data.email, parsed.data.password);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
  const session = await getSession();
  session.userId = result.userId;
  await session.save();
  return NextResponse.json({ ok: true });
}
