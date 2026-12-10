import "server-only";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  createSessionToken,
  isValidSessionToken,
} from "@/lib/admin-session";

export {
  ADMIN_COOKIE,
  createSessionToken,
  isValidSessionToken,
  verifyAdminPassword,
} from "@/lib/admin-session";

export async function createAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return isValidSessionToken(cookieStore.get(ADMIN_COOKIE)?.value);
}
