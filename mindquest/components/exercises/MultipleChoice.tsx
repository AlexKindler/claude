"use client";
import { useState } from "react";
import clsx from "clsx";
import type { MultipleChoiceExercise } from "@/lib/curriculum/types";

type Props = {
  exercise: MultipleChoiceExercise;
  onDone: (correct: boolean) => void;
};

export default function MultipleChoice({ exercise, onDone }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const correct = picked === exercise.correctIndex;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-ink-900">{exercise.prompt}</h2>
      <div className="flex flex-col gap-2">
        {exercise.options.map((opt, i) => {
          const isPicked = picked === i;
          const showResult = submitted && isPicked;
          return (
            <button
              key={i}
              disabled={submitted}
              onClick={() => setPicked(i)}
              className={clsx(
                "rounded-xl border-2 px-4 py-3 text-left text-sm transition",
                !submitted && isPicked && "border-sage-500 bg-sage-50",
                !submitted && !isPicked && "border-ink-100 bg-white hover:border-sage-300",
                showResult && correct && "border-sage-500 bg-sage-100 text-sage-800",
                showResult && !correct && "border-red-400 bg-red-50 text-red-700",
                submitted && !isPicked && "opacity-60",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {submitted && (
        <div
          className={clsx(
            "rounded-xl px-4 py-3 text-sm",
            correct ? "bg-sage-50 text-sage-800" : "bg-amber-50 text-amber-900",
          )}
        >
          <div className="font-semibold">
            {correct ? "Nicely done." : "Not quite — and that's okay."}
          </div>
          {exercise.feedback && <div className="mt-1">{exercise.feedback}</div>}
          {!correct && (
            <div className="mt-1">
              The most accurate answer was: <em>{exercise.options[exercise.correctIndex]}</em>
            </div>
          )}
        </div>
      )}
      {!submitted ? (
        <button
          className="btn-primary self-end"
          disabled={picked == null}
          onClick={() => setSubmitted(true)}
        >
          Check
        </button>
      ) : (
        <button className="btn-primary self-end" onClick={() => onDone(correct)}>
          Continue
        </button>
      )}
    </div>
  );
}
