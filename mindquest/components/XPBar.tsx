type Props = {
  level: number;
  xpInLevel: number;
  xpToNextLevel: number;
  totalXp: number;
};

export default function XPBar({
  level,
  xpInLevel,
  xpToNextLevel,
  totalXp,
}: Props) {
  const pct = Math.min(100, Math.round((xpInLevel / xpToNextLevel) * 100));
  return (
    <div className="rounded-2xl bg-white px-4 py-3 shadow-soft">
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider text-ink-500">
            Level
          </span>
          <span className="ml-2 text-lg font-bold text-ink-900">{level}</span>
        </div>
        <div className="text-xs text-ink-500">{totalXp} XP total</div>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-sage-500 transition-all"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={xpInLevel}
          aria-valuemin={0}
          aria-valuemax={xpToNextLevel}
        />
      </div>
      <div className="mt-1 text-right text-xs text-ink-500">
        {xpInLevel} / {xpToNextLevel} XP to level {level + 1}
      </div>
    </div>
  );
}
