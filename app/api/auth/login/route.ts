import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User, Setting } from "@/lib/models";
import { signToken, SESSION_COOKIE, cookieOptions } from "@/lib/jwt";

const ADMIN_EMAIL = "admin@nextzen.com.bd";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const digits = (s: string) => s.replace(/\D/g, "");

export async function POST(req: Request) {
  try {
    const { identifier, password } = await req.json();
    const id = String(identifier ?? "").trim().toLowerCase();
    const fail = () =>
      NextResponse.json(
        { error: "Invalid email/mobile or password. Please try again." },
        { status: 401 }
      );

    // Store admin: DB-set password (changed from admin panel) wins,
    // otherwise the ADMIN_PASSWORD env value.
    let adminOk = false;
    if (id === ADMIN_EMAIL) {
      try {
        await connectDB();
        const row = await Setting.findOne({ key: "adminPasswordHash" });
        const hash = row?.toObject().value;
        if (hash) adminOk = await bcrypt.compare(String(password ?? ""), String(hash));
      } catch {}
      if (!adminOk && ADMIN_PASSWORD && password === ADMIN_PASSWORD) {
        // env password only works until a DB password is set
        try {
          const row = await Setting.findOne({ key: "adminPasswordHash" });
          adminOk = !row?.toObject().value;
        } catch {
          adminOk = true;
        }
      }
    }
    if (adminOk) {
      const session = { name: "Store Admin", email: ADMIN_EMAIL, role: "admin" as const };
      const token = await signToken(session);
      const res = NextResponse.json({ session, points: 0 });
      res.cookies.set(SESSION_COOKIE, token, cookieOptions);
      return res;
    }

    await connectDB();
    let user = await User.findOne({ email: id });
    if (!user && digits(id).length >= 10) {
      const all = await User.find({}, "name email phone passwordHash role points");
      user = all.find((u) => digits(u.phone ?? "") === digits(id)) ?? null;
    }
    if (!user) return fail();
    const ok = await bcrypt.compare(String(password ?? ""), user.passwordHash);
    if (!ok) return fail();

    const session = { name: user.name, email: user.email, role: user.role };
    const token = await signToken(session);
    const res = NextResponse.json({ session, points: user.points });
    res.cookies.set(SESSION_COOKIE, token, cookieOptions);
    return res;
  } catch {
    return NextResponse.json(
      { error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
