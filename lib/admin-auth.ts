import { cookies } from "next/headers";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";

export async function requireAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  return session && session.role === "admin" ? session : null;
}
