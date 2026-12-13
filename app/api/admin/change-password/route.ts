import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { Setting } from "@/lib/models";
import { requireAdmin } from "@/lib/admin-auth";

export async function POST(req: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }
  const { current, next } = await req.json().catch(() => ({}));
  if (!next || String(next).length < 8) {
    return NextResponse.json({ error: "New password must be at least 8 characters" }, { status: 400 });
  }
  await connectDB();
  const row = await Setting.findOne({ key: "adminPasswordHash" });
  const hash = row?.toObject().value;
  let ok = false;
  if (hash) {
    ok = await bcrypt.compare(String(current ?? ""), String(hash));
  } else {
    ok = Boolean(process.env.ADMIN_PASSWORD) && current === process.env.ADMIN_PASSWORD;
  }
  if (!ok) {
    return NextResponse.json({ error: "Current password is wrong" }, { status: 401 });
  }
  const newHash = await bcrypt.hash(String(next), 10);
  await Setting.findOneAndUpdate(
    { key: "adminPasswordHash" },
    { key: "adminPasswordHash", value: newHash },
    { upsert: true }
  );
  return NextResponse.json({ ok: true });
}
