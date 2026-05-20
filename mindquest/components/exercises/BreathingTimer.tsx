"use client";
import { useEffect, useRef, useState } from "react";
import type { BreathingExercise } from "@/lib/curriculum/types";

type Props = {
  exercise: BreathingExercise;
  onDone: (correct: boolean) => void;
};

type Phase = "idle" | "inhale" | "hold" | "exhale" | "holdEmpty" | "done";

// Breathing exercise timer with visual cue (PRD Req 7.2.3).
// A growing/shrinking circle plus phase label and countdown.
export default function BreathingTimer({ exercise, onDone }: Props) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [cycle, setCycle] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  function start() {
    setCycle(1);
    runPhase("inhale", 1);
  }

  function runPhase(p: Phase, currentCycle: number) {
    if (intervalRef.current) clearInterval(intervalRef.current);
    let duration = 0;
    if (p === "inhale") duration = exercise.inhale;
    if (p === "hold") duration = exercise.hold;
    if (p === "exhale") duration = exercise.exhale;
    if (p === "holdEmpty") duration = exercise.holdEmpty;
    if (duration === 0) {
      next(p, currentCycle);
      return;
    }
    setPhase(p);
    setSecondsLeft(duration);
    let remaining = duration;
    intervalRef.current = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        next(p, currentCycle);
      } else {
        setSecondsLeft(remaining);
      }
    }, 1000);
  }

  function next(current: Phase, currentCycle: number) {
    if (current === "inhale") return runPhase("hold", currentCycle);
    if (current === "hold") return runPhase("exhale", currentCycle);
    if (current === "exhale") return runPhase("holdEmpty", currentCycle);
    if (current === "holdEmpty") {
      if (currentCycle >= exercise.cycles) {
        setPhase("done");
        return;
      }
      const nextCycle = currentCycle + 1;
      setCycle(nextCycle);
      return runPhase("inhale", nextCycle);
    }
  }

  const isExpanded = phase === "inhale" || phase === "hold";
  const phaseLabel =
    phase === "inhale"
      ? "Inhale"
      : phase === "hold"
        ? "Hold"
        : phase === "exhale"
          ? "Exhale"
          : phase === "holdEmpty"
            ? "Hold"
            : phase === "done"
              ? "Done"
              : "";

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="self-start text-lg font-semibold text-ink-900">
        {exercise.prompt}
      </h2>

      <div className="relative my-8 flex h-64 w-64 items-center justify-center">
        <div
          className="absolute h-64 w-64 rounded-full bg-sage-100"
          style={{ opacity: 0.4 }}
        />
        <div
          className="flex items-center justify-center rounded-full bg-sage-500 text-white shadow-soft"
          style={{
            width: isExpanded ? "16rem" : "9rem",
            height: isExpanded ? "16rem" : "9rem",
            transition: `width ${
              phase === "inhale" ? exercise.inhale : exercise.exhale
            }s ease-in-out, height ${
              phase === "inhale" ? exercise.inhale : exercise.exhale
            }s ease-in-out`,
          }}
        >
          <div className="text-center">
            <div className="text-2xl font-bold">{phaseLabel}</div>
            {phase !== "idle" && phase !== "done" && (
              <div className="mt-1 text-lg">{secondsLeft}</div>
            )}
          </div>
        </div>
      </div>

      <div className="text-sm text-ink-500">
        {phase === "idle" && "Find a comfortable position. When you're ready, begin."}
        {phase !== "idle" &&
          phase !== "done" &&
          `Cycle ${cycle} of ${exercise.cycles}`}
        {phase === "done" && "Nicely done. Notice how your body feels now."}
      </div>

      {phase === "idle" && (
        <button className="btn-primary" onClick={start}>
          Begin
        </button>
      )}
      {phase === "done" && (
        <button className="btn-primary" onClick={() => onDone(true)}>
          Continue
        </button>
      )}
      {phase !== "idle" && phase !== "done" && (
        <button
          className="btn-ghost"
          onClick={() => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setPhase("done");
          }}
        >
          End early
        </button>
      )}
    </div>
  );
}
