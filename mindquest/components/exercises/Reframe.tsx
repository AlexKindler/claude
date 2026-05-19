"use client";
import { useMemo, useState } from "react";
import type { ReframeExercise } from "@/lib/curriculum/types";

type Props = {
  exercise: ReframeExercise;
  onDone: (correct: boolean) => void;
};

// Reframe = fill-in-the-blank cognitive reframing (PRD Req 7.2.3).
// Accepts any answer the user is willing to commit to;
// "correctness" here is whether they used any of the suggested anchor words,
// but the user can always advance — this is a reflective, not gatekeeping, exercise.
export default function Reframe({ exercise, onDone }: Props) {
  const blanks = useMemo(
    () => exercise.template.split("____").length - 1,
    [exercise.template],
  );
  const [values, setValues] = useState<string[]>(Array(blanks).fill(""));
  const [submitted, setSubmitted] = useState(false);

  const filled = values.every((v) => v.trim().length > 0);
  const combined = values.join(" ").toLowerCase();
  const usedAnchor = exercise.acceptableAnswers.some((a) =>
    combined.includes(a.toLowerCase()),
  );

  const segments = exercise.template.split("____");

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-ink-900">{exercise.prompt}</h2>
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <div className="text-xs font-semibold uppercase tracking-wider">
          Unhelpful thought
        </div>
        <div className="mt-1 italic">"{exercise.unhelpfulThought}"</div>
      </div>

      <div className="rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm leading-7 text-ink-900">
        {segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < segments.length - 1 && (
              <input
                type="text"
                disabled={submitted}
                value={values[i] ?? ""}
                onChange={(e) => {
                  const next = values.slice();
                  next[i] = e.target.value;
                  setValues(next);
                }}
                placeholder="…"
                className="mx-1 inline-block w-32 rounded border-b-2 border-sage-400 bg-sage-50 px-1 align-baseline outline-none focus:border-sage-600 disabled:opacity-70"
              />
            )}
          </span>
        ))}
      </div>

      {submitted && (
        <div className="rounded-xl bg-sage-50 px-4 py-3 text-sm text-sage-900">
          <div className="font-semibold">
            {usedAnchor ? "That's a thoughtful reframe." : "Thanks for trying that on."}
          </div>
          <div className="mt-1">
            One option: <em>{exercise.example}</em>
          </div>
        </div>
      )}

      {!submitted ? (
        <button
          className="btn-primary self-end"
          disabled={!filled}
          onClick={() => setSubmitted(true)}
        >
          Submit
        </button>
      ) : (
        <button className="btn-primary self-end" onClick={() => onDone(usedAnchor)}>
          Continue
        </button>
      )}
    </div>
  );
}
