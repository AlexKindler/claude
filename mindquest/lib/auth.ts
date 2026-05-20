import bcrypt from "bcryptjs";
import { getDb, UserRow } from "./db";

export type AuthResult =
  | { ok: true; userId: number }
  | { ok: false; error: string };

export function signup(email: string, password: string): AuthResult {
  const trimmed = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed)) {
    return { ok: false, error: "Please enter a valid email." };
  }
  if (password.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters." };
  }
  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(trimmed) as { id: number } | undefined;
  if (existing) return { ok: false, error: "Email already in use." };
  const hash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare(
      "INSERT INTO users (email, password_hash, created_at) VALUES (?, ?, ?)",
    )
    .run(trimmed, hash, Date.now());
  return { ok: true, userId: Number(info.lastInsertRowid) };
}

export function login(email: string, password: string): AuthResult {
  const trimmed = email.trim().toLowerCase();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(trimmed) as UserRow | undefined;
  if (!row) return { ok: false, error: "Invalid email or password." };
  if (!bcrypt.compareSync(password, row.password_hash)) {
    return { ok: false, error: "Invalid email or password." };
  }
  return { ok: true, userId: row.id };
}

export function getUser(userId: number): UserRow | null {
  const db = getDb();
  return (
    (db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as
      | UserRow
      | undefined) ?? null
  );
}
