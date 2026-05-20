"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import SageBubble from "@/components/SageBubble";

const SUGGESTIONS = ["07:30", "12:30", "18:00", "21:00"];

export default function ReminderPage() {
  const router = useRouter();
  const [time, setTime] = useState("21:00");
  const [submitting, setSubmitting] = useState(false);

  async function save(t: string) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/progress/reminder", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ time: t }),
      });
      if (res.ok) router.push("/home");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6 p-6 pt-10">
      <SageBubble message="When should I check in with you each day? Pick a moment that fits your routine." />
      <h1 className="text-xl font-bold text-ink-900">Your daily moment</h1>

      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setTime(s)}
            className={
              s === time
                ? "rounded-full bg-sage-500 px-4 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-ink-300 bg-white px-4 py-2 text-sm font-semibold text-ink-700"
            }
          >
            {s}
          </button>
        ))}
      </div>

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium text-ink-700">Or pick any time</span>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="rounded-xl border border-ink-100 bg-white px-3 py-2 outline-none focus:border-sage-500"
        />
      </label>

      <button
        className="btn-primary"
        onClick={() => save(time)}
        disabled={submitting}
      >
        {submitting ? "Saving…" : "Save and continue"}
      </button>

      <button
        className="btn-ghost"
        onClick={() => router.push("/home")}
      >
        Skip for now
      </button>

      <div className="text-[11px] leading-relaxed text-ink-500">
        Note: web prototype — this saves your preferred time but cannot send a
        real push notification. A native build would handle that part.
      </div>
    </div>
  );
}
