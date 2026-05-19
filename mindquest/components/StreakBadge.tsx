export default function StreakBadge({ days }: { days: number }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-soft">
      <span aria-hidden className="text-xl">🔥</span>
      <div className="flex flex-col leading-tight">
        <span className="text-xs uppercase tracking-wider text-ink-500">
          Streak
        </span>
        <span className="text-lg font-bold text-ink-900">
          {days} {days === 1 ? "day" : "days"}
        </span>
      </div>
    </div>
  );
}
