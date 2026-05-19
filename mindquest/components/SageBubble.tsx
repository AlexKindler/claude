type Props = {
  message: string;
  size?: "sm" | "md" | "lg";
};

// Sage mascot — a simple, friendly SVG character (a leafy sprite).
// Per PRD §6.2 the mascot humanizes prompts and provides non-judgmental presence.
export default function SageBubble({ message, size = "md" }: Props) {
  const dim = size === "sm" ? 56 : size === "lg" ? 120 : 84;
  return (
    <div className="flex items-start gap-3">
      <SageSvg size={dim} />
      <div className="card max-w-md flex-1 rounded-2xl bg-white px-4 py-3 text-ink-900">
        <div className="text-[10px] uppercase tracking-wider text-sage-600">
          Sage
        </div>
        <div className="mt-0.5 text-sm leading-relaxed">{message}</div>
      </div>
    </div>
  );
}

export function SageSvg({ size = 84 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Sage mascot"
      className="shrink-0"
    >
      <defs>
        <radialGradient id="sageBody" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#bcdfcd" />
          <stop offset="100%" stopColor="#5faa86" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="88" rx="22" ry="4" fill="#0f1418" opacity="0.08" />
      {/* leaf wings */}
      <path
        d="M20 55 Q5 40 22 30 Q30 38 28 52 Z"
        fill="#8fc7ac"
      />
      <path
        d="M80 55 Q95 40 78 30 Q70 38 72 52 Z"
        fill="#8fc7ac"
      />
      {/* body */}
      <circle cx="50" cy="55" r="28" fill="url(#sageBody)" />
      {/* leaf sprout */}
      <path
        d="M50 28 Q44 18 50 12 Q56 18 50 28 Z"
        fill="#3f8e68"
      />
      {/* eyes */}
      <circle cx="42" cy="55" r="3" fill="#0f1418" />
      <circle cx="58" cy="55" r="3" fill="#0f1418" />
      <circle cx="43" cy="54" r="0.8" fill="#fff" />
      <circle cx="59" cy="54" r="0.8" fill="#fff" />
      {/* smile */}
      <path
        d="M44 64 Q50 70 56 64"
        stroke="#0f1418"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {/* cheek blush */}
      <circle cx="38" cy="62" r="2.5" fill="#f5a8a8" opacity="0.6" />
      <circle cx="62" cy="62" r="2.5" fill="#f5a8a8" opacity="0.6" />
    </svg>
  );
}
