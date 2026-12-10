import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "vanila_admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "571214";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ?? "vanila-admin-session-v1";

function sign(value: string) {
  return createHmac("sha256", SESSION_SECRET).update(value).digest("hex");
}

export function verifyAdminPassword(password: string) {
  const left = Buffer.from(password);
  const right = Buffer.from(ADMIN_PASSWORD);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function createSessionToken() {
  const payload = `admin:${Date.now()}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidSessionToken(token?: string | null) {
  if (!token) return false;
  const separator = token.lastIndexOf(".");
  if (separator <= 0) return false;
  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  const expected = sign(payload);
  try {
    const left = Buffer.from(signature);
    const right = Buffer.from(expected);
    if (left.length !== right.length) return false;
    return timingSafeEqual(left, right) && payload.startsWith("admin:");
  } catch {
    return false;
  }
}
