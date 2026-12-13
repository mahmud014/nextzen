import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Coupon } from "@/lib/models";
import { seedCatalog } from "@/lib/server-catalog";

export async function POST(req: Request) {
  const { code, subtotal } = await req.json().catch(() => ({}));
  const c = String(code ?? "").trim().toUpperCase();
  const sub = Number(subtotal ?? 0);
  try {
    await seedCatalog();
    await connectDB();
    const doc = await Coupon.findOne({ code: c, active: true });
    if (!doc) return NextResponse.json({ valid: false, error: "Invalid coupon code" });
    const x = doc.toObject();
    if (sub < (x.minSubtotal ?? 0)) {
      return NextResponse.json({
        valid: false,
        error: `This coupon needs a minimum order of ৳${x.minSubtotal}`,
      });
    }
    const discount =
      x.type === "percent" ? Math.round((sub * x.value) / 100) : Math.min(x.value, sub);
    return NextResponse.json({ valid: true, code: c, type: x.type, value: x.value, discount });
  } catch {
    if (c === "WELCOME10") {
      return NextResponse.json({ valid: true, code: c, type: "percent", value: 10, discount: Math.round(sub * 0.1) });
    }
    return NextResponse.json({ valid: false, error: "Invalid coupon code" });
  }
}
