export default function MasteryStars({ stars }: { stars: number }) {
  const full = Math.max(0, Math.min(3, stars));
  return (
    <span aria-label={`${full} of 3 stars`} className="text-amber-500">
      {"★".repeat(full)}
      <span className="text-ink-300">{"★".repeat(3 - full)}</span>
    </span>
  );
}
