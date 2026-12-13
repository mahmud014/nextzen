import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";

export async function POST(req: Request) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { current, next } = await req.json().catch(() => ({}));
  if (!next || String(next).length < 8) {
    return NextResponse.json({ error: "New password must be at least 8 characters" }, { status: 400 });
  }
  try {
    await connectDB();
    const user = await User.findOne({ email: session.email });
    if (!user) return NextResponse.json({ error: "Account not found" }, { status: 404 });
    const ok = await bcrypt.compare(String(current ?? ""), user.passwordHash);
    if (!ok) return NextResponse.json({ error: "Current password is wrong" }, { status: 401 });
    user.passwordHash = await bcrypt.hash(String(next), 10);
    await user.save();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
