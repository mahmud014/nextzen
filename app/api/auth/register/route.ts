import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { signToken, SESSION_COOKIE, cookieOptions } from "@/lib/jwt";

export async function POST(req: Request) {
  try {
    const { name, email, phone, password } = await req.json();
    const cleanEmail = String(email ?? "").trim().toLowerCase();
    if (!name?.trim() || !cleanEmail || !password || password.length < 8) {
      return NextResponse.json(
        { error: "Name, email and a password of at least 8 characters are required." },
        { status: 400 }
      );
    }
    await connectDB();
    const exists = await User.findOne({ email: cleanEmail });
    if (exists) {
      return NextResponse.json(
        { error: "This email is already registered. Please log in instead." },
        { status: 409 }
      );
    }
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      phone: String(phone ?? "").trim(),
      passwordHash: await bcrypt.hash(password, 10),
      role: "customer",
      points: 150, // signup bonus
    });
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
