import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ session: null });
  const session = await verifyToken(token);
  if (!session) return NextResponse.json({ session: null });
  let points = 0;
  let phone = "";
  let createdAt: string | null = null;
  let name = session.name;
  let address = "";
  let city = "";
  try {
    await connectDB();
    const user = await User.findOne({ email: session.email });
    if (user) {
      points = user.points;
      phone = user.phone ?? "";
      createdAt = user.createdAt?.toISOString() ?? null;
      name = user.name;
      address = user.profile?.address ?? "";
      city = user.profile?.city ?? "";
    }
  } catch { /* DB optional for session read */ }
  return NextResponse.json({ session: { ...session, name }, points, phone, createdAt, address, city });
}
