import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";

// --- Demo credentials -------------------------------------------------
// Swap for real hashed-password + DB lookup once the backend is live.
// (Eesha: move these to env vars — ADMIN_USERNAME / ADMIN_PASSWORD — before deploying.)
const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "lotus-admin-2026";
const SESSION_COOKIE = "lotus_admin_session";
const SESSION_VALUE = "authenticated"; // demo-only static session token

export const loginAdmin = createServerFn({ method: "POST" })
  .validator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    if (data.username !== ADMIN_USERNAME || data.password !== ADMIN_PASSWORD) {
      return { success: false as const, error: "Invalid username or password." };
    }
    setCookie(SESSION_COOKIE, SESSION_VALUE, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
    });
    return { success: true as const };
  });

export const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  deleteCookie(SESSION_COOKIE, { path: "/" });
  return { success: true as const };
});

export const checkAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const cookie = getCookie(SESSION_COOKIE);
  return { authenticated: cookie === SESSION_VALUE };
});

/** Throws if the current request doesn't have a valid admin session. Call at the top of every mutating server fn. */
export const assertAdmin = createServerOnlyFn(() => {
  const cookie = getCookie(SESSION_COOKIE);
  if (cookie !== SESSION_VALUE) {
    throw new Error("Not authenticated");
  }
});
