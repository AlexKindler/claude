import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "mindquest.sqlite");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  migrate(db);
  _db = db;
  return db;
}

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      reminder_time TEXT,
      xp INTEGER NOT NULL DEFAULT 0,
      streak_days INTEGER NOT NULL DEFAULT 0,
      last_streak_date TEXT,
      shields INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS lesson_completions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      stars INTEGER NOT NULL,
      xp_awarded INTEGER NOT NULL,
      completed_at INTEGER NOT NULL,
      UNIQUE(user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS emergency_contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      phone TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_completions_user ON lesson_completions(user_id);
    CREATE INDEX IF NOT EXISTS idx_contacts_user ON emergency_contacts(user_id);
  `);
}

export type UserRow = {
  id: number;
  email: string;
  password_hash: string;
  created_at: number;
  reminder_time: string | null;
  xp: number;
  streak_days: number;
  last_streak_date: string | null;
  shields: number;
};

export type CompletionRow = {
  id: number;
  user_id: number;
  lesson_id: string;
  stars: number;
  xp_awarded: number;
  completed_at: number;
};
