// Mascot copy bank — Sage is warm, non-judgmental, never guilt-inducing.
// Per PRD Req 7.5.2 — notifications never use guilt-inducing or anxiety-provoking language.

export const sageGreetings = [
  "Welcome back. Glad you stopped by.",
  "One small moment for your mind today.",
  "Whatever today brought, you showed up. That counts.",
  "Take it slow. We'll go at your pace.",
  "Five minutes for you. Let's go.",
];

export const sageEncouragement = [
  "Nicely done.",
  "Look at that — a small win.",
  "Your future self thanks you.",
  "That's exactly the kind of practice that adds up.",
  "Quietly proud of you.",
];

export const sageMilestone = {
  streak3: "Three days in a row. A habit is forming.",
  streak7: "A full week — that's real momentum.",
  streak30: "Thirty days. You've changed something.",
  worldComplete: "World 1 complete. You've built a foundation to stand on.",
  firstLesson: "Your first lesson is done. The hardest part is starting.",
};

export function pickGreeting(seed: number): string {
  return sageGreetings[seed % sageGreetings.length];
}

export function pickEncouragement(seed: number): string {
  return sageEncouragement[seed % sageEncouragement.length];
}
