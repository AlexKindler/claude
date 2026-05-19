import { redirect } from "next/navigation";
import Link from "next/link";
import { requireUserId } from "@/lib/session";
import { getProgress } from "@/lib/progress";
import { world1 } from "@/lib/curriculum/world1";
import StreakBadge from "@/components/StreakBadge";
import XPBar from "@/components/XPBar";
import ShieldCounter from "@/components/ShieldCounter";
import SkillTreeNode from "@/components/SkillTreeNode";
import SageBubble from "@/components/SageBubble";
import { pickGreeting, sageMilestone } from "@/lib/sage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const userId = await requireUserId();
  if (!userId) redirect("/login");
  const progress = getProgress(userId);
  if (!progress) redirect("/login");

  const completedById = new Map(progress.completions.map((c) => [c.lessonId, c]));
  const completedCount = progress.completions.length;
  const totalLessons = world1.lessons.length;
  const worldComplete = completedCount >= totalLessons;

  // Sage line — adapts to milestones.
  let sageLine = pickGreeting(progress.streak + progress.xp);
  if (worldComplete) sageLine = sageMilestone.worldComplete;
  else if (progress.streak >= 30) sageLine = sageMilestone.streak30;
  else if (progress.streak >= 7) sageLine = sageMilestone.streak7;
  else if (progress.streak >= 3) sageLine = sageMilestone.streak3;
  else if (completedCount === 1) sageLine = sageMilestone.firstLesson;

  return (
    <div className="flex flex-col gap-6 p-5 pt-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink-900">MindQuest</h1>
        <form action="/api/auth/logout" method="post">
          <button className="text-xs font-semibold text-ink-500 hover:text-ink-700">
            Log out
          </button>
        </form>
      </header>

      <div className="grid grid-cols-3 gap-2">
        <StreakBadge days={progress.streak} />
        <XPBar
          level={progress.level}
          xpInLevel={progress.xpInLevel}
          xpToNextLevel={progress.xpToNextLevel}
          totalXp={progress.xp}
        />
        <ShieldCounter count={progress.shields} />
      </div>

      <SageBubble message={sageLine} />

      <section>
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-sage-700">
              World 1 · {world1.framework}
            </div>
            <h2 className="text-xl font-bold text-ink-900">{world1.title}</h2>
          </div>
          <div className="text-xs text-ink-500">
            {completedCount} / {totalLessons}
          </div>
        </div>
        <p className="mt-1 text-sm text-ink-700">{world1.description}</p>

        <div className="mt-4 flex flex-col gap-2">
          {world1.lessons.map((lesson, i) => {
            const comp = completedById.get(lesson.id);
            const prevDone =
              i === 0 || completedById.has(world1.lessons[i - 1]!.id);
            const state: "completed" | "available" | "locked" = comp
              ? "completed"
              : prevDone
                ? "available"
                : "locked";
            return (
              <SkillTreeNode
                key={lesson.id}
                title={lesson.title}
                index={lesson.index}
                state={state}
                stars={comp?.stars}
                sensitive={lesson.sensitive}
                href={`/lesson/${lesson.id}`}
              />
            );
          })}
        </div>
      </section>

      <div className="rounded-2xl bg-sage-50 px-4 py-3 text-xs text-sage-900">
        <strong>Today's reminder:</strong>{" "}
        {progress.reminderTime
          ? `Sage will nudge you around ${progress.reminderTime}.`
          : "You haven't set a daily reminder yet."}{" "}
        <Link href="/reminder" className="font-semibold underline">
          Change
        </Link>
      </div>
    </div>
  );
}
