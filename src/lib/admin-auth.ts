import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "irfansbe_admin_session";

function getCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "irfansbe@2026",
  };
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `${process.env.ADMIN_PASSWORD || "irfansbe@2026"}-session-key`
  );
}

function signPayload(payload: string): string {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expected = getCredentials();
  return safeEqual(username.trim(), expected.username) && safeEqual(password, expected.password);
}

export function createAdminSessionToken(username: string): string {
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = `${username}:${expiresAt}`;
  const signature = signPayload(payload);
  return Buffer.from(`${payload}:${signature}`).toString("base64url");
}

export function verifyAdminSessionToken(token: string | undefined): { valid: boolean; username?: string } {
  if (!token) return { valid: false };
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return { valid: false };
    const [username, expiresStr, signature] = parts;
    const expiresAt = Number(expiresStr);
    if (!username || !Number.isFinite(expiresAt) || Date.now() > expiresAt) {
      return { valid: false };
    }
    const expectedSig = signPayload(`${username}:${expiresStr}`);
    if (!safeEqual(signature, expectedSig)) return { valid: false };
    return { valid: true, username };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession(): Promise<{ authenticated: boolean; username?: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const check = verifyAdminSessionToken(token);
  return {
    authenticated: check.valid,
    username: check.username,
  };
}
