import Link from "next/link";
import { SageSvg } from "@/components/SageBubble";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center px-6 pt-12 text-center">
      <SageSvg size={140} />
      <h1 className="mt-6 text-3xl font-bold text-ink-900">
        Small daily practice.
        <br /> A calmer mind.
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-700">
        MindQuest teaches evidence-based mental health skills (CBT, DBT,
        mindfulness) through 3–5 minute lessons. No subscription needed to start.
      </p>

      <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
        <Link href="/sample" className="btn-primary">
          Try a sample lesson
        </Link>
        <Link href="/login" className="btn-secondary">
          I already have an account
        </Link>
      </div>

      <div className="mt-10 w-full max-w-sm space-y-3 text-left">
        <Feature
          emoji="🌱"
          title="Learn skills, not just feelings"
          body="Tools from cognitive behavioral therapy, distress tolerance, and mindfulness."
        />
        <Feature
          emoji="🔥"
          title="Streaks that respect you"
          body="Mindfulness Shields protect your streak on hard days — no guilt trips."
        />
        <Feature
          emoji="♡"
          title="Crisis support, always one tap away"
          body="The Support button is on every screen — including this one."
        />
      </div>

      <div className="mt-10 max-w-sm rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-900">
        <strong>Important.</strong> MindQuest is an educational tool. It does not
        diagnose, treat, or replace care from a licensed professional. If you are
        in crisis, please use the Support button or call 988 (US).
      </div>
    </div>
  );
}

function Feature({
  emoji,
  title,
  body,
}: {
  emoji: string;
  title: string;
  body: string;
}) {
  return (
    <div className="card flex gap-3">
      <div aria-hidden className="text-2xl">{emoji}</div>
      <div>
        <div className="font-semibold text-ink-900">{title}</div>
        <div className="mt-0.5 text-xs text-ink-700">{body}</div>
      </div>
    </div>
  );
}
