"use client";
import Link from "next/link";

// Persistent crisis support entry point (PRD Req 7.6.1).
// Mounted in the root layout so it appears on every screen.
export default function SupportButton() {
  return (
    <Link
      href="/support"
      aria-label="Crisis and support resources"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-sage-700 shadow-soft ring-1 ring-sage-200 hover:bg-sage-50"
    >
      <span aria-hidden className="text-base">♡</span>
      Support
    </Link>
  );
}
