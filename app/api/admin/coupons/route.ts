import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Coupon } from "@/lib/models";
import { seedCatalog } from "@/lib/server-catalog";
import { requireAdmin } from "@/lib/admin-auth";

const ser = (x: Record<string, unknown>) => ({
  code: x.code, type: x.type, value: x.value,
  minSubtotal: x.minSubtotal ?? 0, active: x.active ?? true,
});

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  await seedCatalog();
  await connectDB();
  const rows = await Coupon.find({}).sort({ createdAt: 1 });
  return NextResponse.json({ coupons: rows.map((r) => ser(r.toObject())) });
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const code = String(b.code ?? "").trim().toUpperCase();
  if (!code || !Number(b.value)) {
    return NextResponse.json({ error: "Code and value required" }, { status: 400 });
  }
  await connectDB();
  if (await Coupon.findOne({ code })) {
    return NextResponse.json({ error: "Coupon already exists" }, { status: 409 });
  }
  const doc = await Coupon.create({
    code,
    type: b.type === "fixed" ? "fixed" : "percent",
    value: Number(b.value),
    minSubtotal: Number(b.minSubtotal ?? 0),
    active: b.active !== false,
  });
  return NextResponse.json({ coupon: ser(doc.toObject()) });
}

export async function PUT(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const code = String(b.code ?? "").trim().toUpperCase();
  if (!code) return NextResponse.json({ error: "code required" }, { status: 400 });
  await connectDB();
  const { code: _c, ...rest } = b;
  const doc = await Coupon.findOneAndUpdate({ code }, rest, { new: true });
  if (!doc) return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
  return NextResponse.json({ coupon: ser(doc.toObject()) });
}

export async function DELETE(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const { code } = await req.json().catch(() => ({}));
  await connectDB();
  await Coupon.deleteOne({ code: String(code ?? "").toUpperCase() });
  return NextResponse.json({ ok: true });
}
