import { notFound, redirect } from "next/navigation";
import { requireUserId } from "@/lib/session";
import { findLesson } from "@/lib/curriculum/world1";
import LessonRunner from "@/components/LessonRunner";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: { id: string };
}) {
  const userId = await requireUserId();
  if (!userId) redirect("/login");
  const lesson = findLesson(params.id);
  if (!lesson) notFound();
  return <LessonRunner lesson={lesson} mode="authed" />;
}
