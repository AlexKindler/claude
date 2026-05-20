# MindQuest (MVP web prototype)

A Duolingo-style gamified mental health learning app, built from the
`Product_Requirements_Document_PRD.md` provided with this task.

This is a **deliberately narrowed** prototype: it implements the core habit
loop (Cue → Routine → Reward) end-to-end with a real backend, so the
gamification mechanics can be evaluated in a browser. See `Scope` below.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS for styling
- SQLite via `better-sqlite3` for persistence (file at `data/mindquest.sqlite`)
- `iron-session` cookies, `bcryptjs` for password hashing
- `zod` for request validation

## Getting started

```bash
cd mindquest
npm install        # ~30 s; native build for better-sqlite3
npm run dev        # http://localhost:3000
```

For production-ish use, set `SESSION_PASSWORD` (>=32 chars) in the environment
before starting the server. A weak dev-only fallback is hard-coded.

## What's implemented (PRD § references)

- **Onboarding** — sample lesson playable without an account (Req 7.1.1),
  signup, daily reminder time picker (Req 7.1.3), educational-not-treatment
  disclosure throughout (Req 7.1.4)
- **Skill tree + lesson engine** — World 1 with 12 lessons (Req 7.2.1, 7.2.5).
  All five required exercise formats: multiple choice, cognitive-reframing
  fill-in-the-blank, drag-and-drop emotion labeling, breathing timer with
  visual cue, and audio-guided meditation (Req 7.2.3). Every lesson ends with a
  Real Life Application prompt (Req 7.2.4).
- **Streaks, XP, Shields** — daily streak, XP awards (10/20/30 by lesson
  difficulty), level curve, and Mindfulness Shields with a max of 2 (Req 7.3.1
  – 7.3.5).
- **Sage mascot** — SVG character with greeting / milestone copy bank,
  surfaced on home, lesson intros, and milestones (Req 7.5.1).
- **Crisis Support** — persistent Support button on every screen (Req 7.6.1),
  988 + Crisis Text Line + space for 3 personal emergency contacts (Req 7.6.2),
  saved to the database.
- **Content warnings** — lesson 7 (grief) requires acknowledgment before
  proceeding (Req 7.6.4).

## What's out of scope (and why)

Per the planning step, this MVP is "deeper but narrower":

- Mood tracking, journaling, CBT thought-record (Req 7.4) — not in this slice.
- Wellbeing assessment with GAD-7/PHQ-9 framing (Req 7.1.2).
- Worlds 2–6 of the curriculum (only World 1 is authored).
- Real push notifications (Req 7.5.2) — the reminder time is stored, but a
  web app cannot send native pushes.
- Leaderboards, premium tier, payments, B2B Teams (§6.2, §12).
- HIPAA/GDPR posture (§11.3), CDN, A/B testing infra, analytics (§10).
- WCAG 2.1 AA certification (Req 10.1.3) — basic a11y followed, not audited.

## Known compromises

- **Audio content is a placeholder.** `public/audio/meditation-placeholder.wav`
  is 5 seconds of silence. Real clinician-authored audio is out of scope. The
  player surfaces a "Demo audio — final content authored by clinicians" label.
- **Clinical accuracy.** World 1 copy uses well-established CBT/mindfulness
  concepts but has **not** been reviewed by a Clinical Advisory Board
  (PRD §11.4). Do not ship as-is.
- **Streak rule narrower than the PRD.** Req 7.3.2 says streak can be
  maintained by lesson **or** mood check-in **or** journal entry. With mood
  and journaling out of scope here, only lesson completion counts.

## Database

SQLite, auto-migrated on first request to `data/mindquest.sqlite`. Three
tables: `users`, `lesson_completions`, `emergency_contacts`. Inspect with:

```bash
sqlite3 data/mindquest.sqlite ".schema"
```

## Manual verification

See the verification checklist in
`/root/.claude/plans/spicy-meandering-tide.md`.
