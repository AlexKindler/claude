import { NextResponse } from "next/server";
import { requireUserId } from "@/lib/session";
import { getProgress } from "@/lib/progress";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const state = getProgress(userId);
  if (!state) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(state);
}
