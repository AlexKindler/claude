"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Lesson, Exercise } from "@/lib/curriculum/types";
import MultipleChoice from "./exercises/MultipleChoice";
import Reframe from "./exercises/Reframe";
import EmotionDragDrop from "./exercises/EmotionDragDrop";
import BreathingTimer from "./exercises/BreathingTimer";
import AudioMeditation from "./exercises/AudioMeditation";
import SageBubble from "./SageBubble";

type Props = {
  lesson: Lesson;
  // If null, this is the sample (no-account) lesson; we skip the API call.
  mode: "authed" | "sample";
};

type Stage = "warning" | "intro" | "exercise" | "outro";

export default function LessonRunner({ lesson, mode }: Props) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>(
    lesson.sensitive ? "warning" : "intro",
  );
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    xpAwarded: number;
    stars: number;
    streak: number;
    shields: number;
    shieldGranted: boolean;
    shieldConsumed: boolean;
    alreadyCompleted: boolean;
  } | null>(null);

  const total = lesson.exercises.length;
  const current: Exercise | undefined = lesson.exercises[exerciseIdx];

  async function handleExerciseDone(correct: boolean) {
    const nextCorrect = correct ? correctCount + 1 : correctCount;
    setCorrectCount(nextCorrect);
    const nextIdx = exerciseIdx + 1;
    if (nextIdx >= total) {
      // Last exercise finished — submit completion.
      const ratio = nextCorrect / total;
      if (mode === "authed") {
        setSubmitting(true);
        try {
          const res = await fetch("/api/progress/complete", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ lessonId: lesson.id, correctRatio: ratio }),
          });
          if (res.ok) {
            const r = await res.json();
            setResult(r);
          }
        } finally {
          setSubmitting(false);
        }
      } else {
        // Sample mode: synthesize a fake result.
        setResult({
          xpAwarded: 10,
          stars: ratio >= 0.99 ? 3 : ratio >= 0.7 ? 2 : 1,
          streak: 1,
          shields: 0,
          shieldGranted: false,
          shieldConsumed: false,
          alreadyCompleted: false,
        });
      }
      setStage("outro");
    } else {
      setExerciseIdx(nextIdx);
    }
  }

  if (stage === "warning") {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-4 p-6">
        <div className="card border-amber-300 bg-amber-50">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Content note
          </div>
          <h1 className="mt-1 text-lg font-bold text-amber-900">
            Before you begin
          </h1>
          <p className="mt-2 text-sm text-amber-900">{lesson.contentWarning}</p>
        </div>
        <div className="flex justify-between gap-2">
          <button className="btn-secondary" onClick={() => router.back()}>
            Maybe later
          </button>
          <button className="btn-primary" onClick={() => setStage("intro")}>
            I'm ready
          </button>
        </div>
      </div>
    );
  }

  if (stage === "intro") {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-6 p-6">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-sage-700">
            Lesson {lesson.index}
          </div>
          <h1 className="mt-1 text-2xl font-bold text-ink-900">{lesson.title}</h1>
        </div>
        <SageBubble message={lesson.intro} size="lg" />
        <button className="btn-primary" onClick={() => setStage("exercise")}>
          Let's begin
        </button>
      </div>
    );
  }

  if (stage === "exercise" && current) {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-4 p-6">
        <ProgressDots total={total} index={exerciseIdx} />
        <ExerciseSwitch exercise={current} onDone={handleExerciseDone} />
      </div>
    );
  }

  // Outro
  return (
    <div className="mx-auto flex max-w-md flex-col gap-5 p-6">
      <div className="card text-center">
        <div className="text-4xl">✨</div>
        <h2 className="mt-2 text-xl font-bold text-ink-900">
          Lesson complete
        </h2>
        {submitting && (
          <div className="mt-1 text-xs text-ink-500">Saving your progress…</div>
        )}
        {result && (
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <RewardTile label="XP" value={`+${result.xpAwarded}`} />
            <RewardTile label="Stars" value={"★".repeat(result.stars)} />
            <RewardTile
              label="Streak"
              value={`${result.streak}d`}
            />
          </div>
        )}
        {result?.shieldGranted && (
          <div className="mt-3 rounded-xl bg-sage-50 px-3 py-2 text-xs text-sage-800">
            🛡 You earned a Mindfulness Shield.
          </div>
        )}
        {result?.shieldConsumed && (
          <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">
            🛡 A Mindfulness Shield protected your streak.
          </div>
        )}
        {result?.alreadyCompleted && (
          <div className="mt-3 rounded-xl bg-ink-100 px-3 py-2 text-xs text-ink-700">
            Replay credit — no extra XP this time.
          </div>
        )}
      </div>

      <SageBubble
        message={`Real life application: ${lesson.realLifeApplication}`}
        size="md"
      />

      {mode === "sample" ? (
        <div className="flex flex-col gap-2">
          <button
            className="btn-primary"
            onClick={() => router.push("/signup")}
          >
            Save my progress
          </button>
          <button className="btn-ghost" onClick={() => router.push("/")}>
            Back to home
          </button>
        </div>
      ) : (
        <button className="btn-primary" onClick={() => router.push("/home")}>
          Back to home
        </button>
      )}
    </div>
  );
}

function ExerciseSwitch({
  exercise,
  onDone,
}: {
  exercise: Exercise;
  onDone: (correct: boolean) => void;
}) {
  switch (exercise.kind) {
    case "mc":
      return <MultipleChoice exercise={exercise} onDone={onDone} />;
    case "reframe":
      return <Reframe exercise={exercise} onDone={onDone} />;
    case "dragdrop":
      return <EmotionDragDrop exercise={exercise} onDone={onDone} />;
    case "breathing":
      return <BreathingTimer exercise={exercise} onDone={onDone} />;
    case "audio":
      return <AudioMeditation exercise={exercise} onDone={onDone} />;
  }
}

function ProgressDots({ total, index }: { total: number; index: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={
            i < index
              ? "h-1.5 flex-1 rounded-full bg-sage-500"
              : i === index
                ? "h-1.5 flex-1 rounded-full bg-sage-300"
                : "h-1.5 flex-1 rounded-full bg-ink-100"
          }
        />
      ))}
    </div>
  );
}

function RewardTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-sage-50 px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-sage-700">
        {label}
      </div>
      <div className="mt-0.5 text-base font-bold text-sage-900">{value}</div>
    </div>
  );
}
