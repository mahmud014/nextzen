import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";

export async function PUT(req: Request) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  try {
    await connectDB();
    const update: Record<string, unknown> = {};
    if (b.name) update.name = String(b.name);
    if (b.phone) update.phone = String(b.phone);
    if (b.address !== undefined) update["profile.address"] = String(b.address);
    if (b.city !== undefined) update["profile.city"] = String(b.city);
    const user = await User.findOneAndUpdate({ email: session.email }, update, { new: true });
    if (!user) return NextResponse.json({ error: "Account not found" }, { status: 404 });
    return NextResponse.json({
      ok: true,
      name: user.name,
      phone: user.phone ?? "",
      address: user.profile?.address ?? "",
      city: user.profile?.city ?? "",
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
