"use client";
import { useMemo, useState } from "react";
import clsx from "clsx";
import type { EmotionDragDropExercise } from "@/lib/curriculum/types";

type Props = {
  exercise: EmotionDragDropExercise;
  onDone: (correct: boolean) => void;
};

// Drag-and-drop emotion labeling (PRD Req 7.2.3).
// HTML5 DnD on desktop, tap-to-place fallback for touch.
export default function EmotionDragDrop({ exercise, onDone }: Props) {
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const unplaced = exercise.items.filter((it) => !placements[it.id]);
  const allPlaced = unplaced.length === 0;

  const correctCount = useMemo(
    () =>
      exercise.items.filter((it) => placements[it.id] === it.bucketId).length,
    [placements, exercise.items],
  );
  const correctRatio = correctCount / exercise.items.length;
  const allCorrect = correctCount === exercise.items.length;

  function place(itemId: string, bucketId: string) {
    setPlacements((p) => ({ ...p, [itemId]: bucketId }));
    setSelectedItem(null);
  }

  function unplace(itemId: string) {
    setPlacements((p) => {
      const next = { ...p };
      delete next[itemId];
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-ink-900">{exercise.prompt}</h2>

      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">
          Items {selectedItem && "(tap a bucket to place)"}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {unplaced.map((it) => (
            <button
              key={it.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", it.id)}
              onClick={() =>
                setSelectedItem((cur) => (cur === it.id ? null : it.id))
              }
              className={clsx(
                "cursor-grab rounded-full border-2 px-3 py-1 text-sm",
                selectedItem === it.id
                  ? "border-sage-500 bg-sage-100"
                  : "border-ink-300 bg-white hover:border-sage-400",
              )}
            >
              {it.label}
            </button>
          ))}
          {unplaced.length === 0 && (
            <div className="text-sm text-ink-500">All placed.</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {exercise.buckets.map((b) => {
          const placedItems = exercise.items.filter(
            (it) => placements[it.id] === b.id,
          );
          return (
            <div
              key={b.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain");
                if (id) place(id, b.id);
              }}
              onClick={() => {
                if (selectedItem) place(selectedItem, b.id);
              }}
              className={clsx(
                "min-h-[80px] rounded-xl border-2 border-dashed p-2 text-sm transition",
                selectedItem
                  ? "border-sage-400 bg-sage-50"
                  : "border-ink-100 bg-white",
              )}
            >
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-500">
                {b.label}
              </div>
              <div className="flex flex-wrap gap-1">
                {placedItems.map((it) => {
                  const isCorrect = it.bucketId === b.id;
                  return (
                    <button
                      key={it.id}
                      disabled={submitted}
                      onClick={(e) => {
                        e.stopPropagation();
                        unplace(it.id);
                      }}
                      className={clsx(
                        "rounded-full border px-2 py-0.5 text-xs",
                        submitted
                          ? isCorrect
                            ? "border-sage-500 bg-sage-100 text-sage-800"
                            : "border-red-400 bg-red-50 text-red-700"
                          : "border-sage-300 bg-white",
                      )}
                    >
                      {it.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {submitted && (
        <div className="rounded-xl bg-sage-50 px-4 py-3 text-sm text-sage-900">
          <div className="font-semibold">
            {correctCount} of {exercise.items.length} correct.
            {allCorrect ? " Perfect." : " Tap an item to move it, or continue."}
          </div>
        </div>
      )}

      {!submitted ? (
        <button
          className="btn-primary self-end"
          disabled={!allPlaced}
          onClick={() => setSubmitted(true)}
        >
          Check
        </button>
      ) : (
        <button
          className="btn-primary self-end"
          onClick={() => onDone(correctRatio >= 0.75)}
        >
          Continue
        </button>
      )}
    </div>
  );
}
