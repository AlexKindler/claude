import { getDb, UserRow, CompletionRow } from "./db";
import { findLesson } from "./curriculum/world1";
import { xpFor } from "./curriculum/types";

const MAX_SHIELDS = 2;

function todayString(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function yesterdayString(today: string): string {
  const d = new Date(today + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

export type ProgressState = {
  userId: number;
  email: string;
  xp: number;
  level: number;
  xpInLevel: number;
  xpToNextLevel: number;
  streak: number;
  shields: number;
  reminderTime: string | null;
  completions: { lessonId: string; stars: number; xpAwarded: number }[];
};

export function levelFromXp(xp: number): {
  level: number;
  xpInLevel: number;
  xpToNextLevel: number;
} {
  // Simple curve: each level needs 100 + 20*(level-1) XP cumulatively.
  let level = 1;
  let needed = 100;
  let remaining = xp;
  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = 100 + 20 * (level - 1);
  }
  return { level, xpInLevel: remaining, xpToNextLevel: needed };
}

export function getProgress(userId: number): ProgressState | null {
  const db = getDb();
  const u = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as
    | UserRow
    | undefined;
  if (!u) return null;
  const completions = db
    .prepare(
      "SELECT lesson_id, stars, xp_awarded FROM lesson_completions WHERE user_id = ? ORDER BY completed_at ASC",
    )
    .all(userId) as {
    lesson_id: string;
    stars: number;
    xp_awarded: number;
  }[];

  const lv = levelFromXp(u.xp);

  return {
    userId: u.id,
    email: u.email,
    xp: u.xp,
    level: lv.level,
    xpInLevel: lv.xpInLevel,
    xpToNextLevel: lv.xpToNextLevel,
    streak: u.streak_days,
    shields: u.shields,
    reminderTime: u.reminder_time,
    completions: completions.map((c) => ({
      lessonId: c.lesson_id,
      stars: c.stars,
      xpAwarded: c.xp_awarded,
    })),
  };
}

export type CompleteResult = {
  xpAwarded: number;
  stars: number;
  streak: number;
  shields: number;
  totalXp: number;
  shieldConsumed: boolean;
  shieldGranted: boolean;
  alreadyCompleted: boolean;
};

export function completeLesson(
  userId: number,
  lessonId: string,
  correctRatio: number,
): CompleteResult | { error: string } {
  const lesson = findLesson(lessonId);
  if (!lesson) return { error: "Unknown lesson." };
  const db = getDb();
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as
    | UserRow
    | undefined;
  if (!user) return { error: "User not found." };

  // Stars: 3 = 100% correct, 2 = >=70%, 1 = anything below.
  const stars = correctRatio >= 0.99 ? 3 : correctRatio >= 0.7 ? 2 : 1;
  const xpAwarded = xpFor(lesson);

  const today = todayString();
  const yesterday = yesterdayString(today);

  const tx = db.transaction(() => {
    const existing = db
      .prepare(
        "SELECT * FROM lesson_completions WHERE user_id = ? AND lesson_id = ?",
      )
      .get(userId, lessonId) as CompletionRow | undefined;

    let alreadyCompleted = false;
    let actualXp = xpAwarded;
    let actualStars = stars;
    if (existing) {
      // Replay credit: keep best stars, award no additional XP.
      alreadyCompleted = true;
      actualXp = 0;
      actualStars = Math.max(existing.stars, stars);
      db.prepare(
        "UPDATE lesson_completions SET stars = ? WHERE id = ?",
      ).run(actualStars, existing.id);
    } else {
      db.prepare(
        "INSERT INTO lesson_completions (user_id, lesson_id, stars, xp_awarded, completed_at) VALUES (?, ?, ?, ?, ?)",
      ).run(userId, lessonId, actualStars, actualXp, Date.now());
    }

    // Streak math.
    let newStreak = user.streak_days;
    let newShields = user.shields;
    let shieldConsumed = false;
    if (user.last_streak_date === today) {
      // Already counted today. No streak change.
    } else if (user.last_streak_date === yesterday) {
      newStreak = user.streak_days + 1;
    } else if (user.last_streak_date == null) {
      newStreak = 1;
    } else {
      // Gap of 2+ days.
      if (user.shields > 0) {
        newShields = user.shields - 1;
        shieldConsumed = true;
        newStreak = user.streak_days + 1;
      } else {
        newStreak = 1;
      }
    }

    // Shield grant.
    let shieldGranted = false;
    if (lesson.grantsShield && !alreadyCompleted && newShields < MAX_SHIELDS) {
      newShields = Math.min(MAX_SHIELDS, newShields + 1);
      shieldGranted = true;
    }

    const newXp = user.xp + actualXp;
    db.prepare(
      `UPDATE users SET xp = ?, streak_days = ?, last_streak_date = ?, shields = ?
       WHERE id = ?`,
    ).run(newXp, newStreak, today, newShields, userId);

    return {
      xpAwarded: actualXp,
      stars: actualStars,
      streak: newStreak,
      shields: newShields,
      totalXp: newXp,
      shieldConsumed,
      shieldGranted,
      alreadyCompleted,
    } as CompleteResult;
  });

  return tx();
}

export function setReminderTime(userId: number, time: string) {
  const db = getDb();
  // Validate HH:MM 24h format.
  if (!/^\d{2}:\d{2}$/.test(time)) return { error: "Bad time format" };
  db.prepare("UPDATE users SET reminder_time = ? WHERE id = ?").run(
    time,
    userId,
  );
  return { ok: true };
}

export type EmergencyContact = { id: number; name: string; phone: string };

export function listContacts(userId: number): EmergencyContact[] {
  const db = getDb();
  return db
    .prepare(
      "SELECT id, name, phone FROM emergency_contacts WHERE user_id = ? ORDER BY id ASC",
    )
    .all(userId) as EmergencyContact[];
}

export function setContacts(
  userId: number,
  contacts: { name: string; phone: string }[],
) {
  const db = getDb();
  const sliced = contacts.slice(0, 3);
  const tx = db.transaction(() => {
    db.prepare("DELETE FROM emergency_contacts WHERE user_id = ?").run(userId);
    const ins = db.prepare(
      "INSERT INTO emergency_contacts (user_id, name, phone) VALUES (?, ?, ?)",
    );
    for (const c of sliced) {
      const name = c.name.trim();
      const phone = c.phone.trim();
      if (!name || !phone) continue;
      ins.run(userId, name, phone);
    }
  });
  tx();
  return listContacts(userId);
}
