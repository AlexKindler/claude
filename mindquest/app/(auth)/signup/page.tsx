"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SageBubble from "@/components/SageBubble";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? "Something went wrong.");
        return;
      }
      router.push("/reminder");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6 p-6 pt-10">
      <SageBubble message="Save your progress so your streak and lessons stay with you. Just an email — no spam, ever." />

      <h1 className="text-2xl font-bold text-ink-900">Create your account</h1>

      <form className="flex flex-col gap-3" onSubmit={onSubmit}>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink-700">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-ink-100 bg-white px-3 py-2 outline-none focus:border-sage-500"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink-700">Password</span>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-ink-100 bg-white px-3 py-2 outline-none focus:border-sage-500"
          />
          <span className="text-xs text-ink-500">At least 8 characters.</span>
        </label>
        {error && (
          <div className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}
        <button className="btn-primary" disabled={submitting}>
          {submitting ? "Creating…" : "Create account"}
        </button>
      </form>

      <div className="text-center text-sm text-ink-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-sage-700">
          Log in
        </Link>
      </div>

      <div className="rounded-2xl bg-amber-50 px-4 py-3 text-[11px] leading-relaxed text-amber-900">
        By creating an account you confirm you're 13 or older and understand that
        MindQuest is educational, not a medical or therapeutic service.
      </div>
    </div>
  );
}
