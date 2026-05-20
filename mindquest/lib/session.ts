import { cookies } from "next/headers";
import { getIronSession, SessionOptions } from "iron-session";

export type SessionData = {
  userId?: number;
};

const password =
  process.env.SESSION_PASSWORD ??
  "dev-only-insecure-session-password-change-me-please-32chars";

export const sessionOptions: SessionOptions = {
  cookieName: "mindquest_session",
  password,
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  },
};

export async function getSession() {
  return getIronSession<SessionData>(cookies(), sessionOptions);
}

export async function requireUserId(): Promise<number | null> {
  const s = await getSession();
  return s.userId ?? null;
}
