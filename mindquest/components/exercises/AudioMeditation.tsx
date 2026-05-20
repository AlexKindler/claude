"use client";
import { useEffect, useRef, useState } from "react";
import type { AudioExercise } from "@/lib/curriculum/types";

type Props = {
  exercise: AudioExercise;
  onDone: (correct: boolean) => void;
};

// Audio-guided meditation (PRD Req 7.2.3).
// Uses a placeholder audio file shipped in public/audio/.
// Reflection prompt at the end serves as Sage's debrief.
export default function AudioMeditation({ exercise, onDone }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [reflected, setReflected] = useState("");
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => setElapsed(Math.floor(el.currentTime));
    const onEnd = () => {
      setPlaying(false);
      setFinished(true);
    };
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnd);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnd);
    };
  }, []);

  function toggle() {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().catch(() => {});
      setPlaying(true);
    }
  }

  function fmt(s: number) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, "0")}`;
  }

  const pct = Math.min(
    100,
    Math.round((elapsed / Math.max(1, exercise.durationSec)) * 100),
  );

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-ink-900">{exercise.prompt}</h2>

      <div className="rounded-2xl bg-gradient-to-br from-sage-100 to-sage-300 p-6 text-center shadow-soft">
        <div className="text-xs uppercase tracking-wider text-sage-800">
          Guided meditation
        </div>
        <div className="mt-1 text-sm text-sage-900">
          ~{Math.round(exercise.durationSec / 60)} min · placeholder audio
        </div>

        <button
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
          className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl text-sage-700 shadow-soft hover:bg-sage-50"
        >
          {playing ? "⏸" : "▶"}
        </button>

        <div className="mt-4 flex items-center justify-between text-xs text-sage-900">
          <span>{fmt(elapsed)}</span>
          <span>{fmt(exercise.durationSec)}</span>
        </div>
        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/60">
          <div
            className="h-full bg-sage-700 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>

        <audio
          ref={audioRef}
          src={exercise.audioSrc}
          preload="metadata"
        />
        <div className="mt-3 text-[10px] uppercase tracking-wider text-sage-900/70">
          Demo audio — final content authored by clinicians
        </div>
      </div>

      <div>
        <label
          htmlFor="reflection"
          className="text-sm font-semibold text-ink-900"
        >
          {exercise.reflectionPrompt}
        </label>
        <textarea
          id="reflection"
          value={reflected}
          onChange={(e) => setReflected(e.target.value)}
          rows={3}
          placeholder="A few words is plenty…"
          className="mt-1 w-full rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm outline-none focus:border-sage-500"
        />
      </div>

      <button
        className="btn-primary self-end"
        disabled={!finished && elapsed < 5 && reflected.trim().length < 3}
        onClick={() => onDone(true)}
      >
        Continue
      </button>
    </div>
  );
}
