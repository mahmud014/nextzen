import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Setting } from "@/lib/models";
import { getSettings } from "@/lib/server-catalog";
import { requireAdmin } from "@/lib/admin-auth";

export async function PUT(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  await connectDB();
  for (const [key, value] of Object.entries(b)) {
    await Setting.findOneAndUpdate({ key }, { key, value }, { upsert: true });
  }
  return NextResponse.json({ settings: await getSettings() });
}
