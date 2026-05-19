import Link from "next/link";
import clsx from "clsx";
import MasteryStars from "./MasteryStars";

type State = "locked" | "available" | "completed";

type Props = {
  title: string;
  index: number;
  state: State;
  stars?: number;
  href?: string;
  sensitive?: boolean;
};

export default function SkillTreeNode({
  title,
  index,
  state,
  stars,
  href,
  sensitive,
}: Props) {
  const inner = (
    <div
      className={clsx(
        "flex items-center gap-4 rounded-2xl border p-4 transition",
        state === "completed" &&
          "border-sage-300 bg-sage-50 hover:bg-sage-100",
        state === "available" &&
          "border-sage-400 bg-white shadow-soft hover:-translate-y-0.5",
        state === "locked" && "border-ink-100 bg-ink-100/40 opacity-60",
      )}
    >
      <div
        className={clsx(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold",
          state === "completed" && "bg-sage-500 text-white",
          state === "available" && "bg-sage-100 text-sage-700",
          state === "locked" && "bg-ink-300 text-white",
        )}
      >
        {state === "completed" ? "✓" : state === "locked" ? "🔒" : index}
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-ink-900">{title}</span>
          {sensitive && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
              Sensitive
            </span>
          )}
        </div>
        {state === "completed" && stars != null && (
          <div className="mt-1 text-sm">
            <MasteryStars stars={stars} />
          </div>
        )}
        {state === "available" && (
          <div className="mt-1 text-xs text-sage-700">Tap to start</div>
        )}
        {state === "locked" && (
          <div className="mt-1 text-xs text-ink-500">
            Finish the previous lesson to unlock
          </div>
        )}
      </div>
    </div>
  );

  if (state === "locked" || !href) return inner;
  return (
    <Link href={href} className="block">
      {inner}
    </Link>
  );
}
