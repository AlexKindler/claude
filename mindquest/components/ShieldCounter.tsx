export default function ShieldCounter({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-soft"
      title="Mindfulness Shields protect your streak on hard days"
    >
      <span aria-hidden className="text-xl">🛡</span>
      <div className="flex flex-col leading-tight">
        <span className="text-xs uppercase tracking-wider text-ink-500">
          Shields
        </span>
        <span className="text-lg font-bold text-ink-900">{count}/2</span>
      </div>
    </div>
  );
}
