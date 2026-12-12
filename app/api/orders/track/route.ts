import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id")?.trim().toUpperCase();
  if (!id) return NextResponse.json({ order: null });
  try {
    await connectDB();
    const o = await Order.findOne({ orderId: id });
    if (!o) return NextResponse.json({ order: null });
    const obj = o.toObject();
    return NextResponse.json({
      order: {
        id: obj.orderId,
        email: obj.email,
        date: obj.createdAt?.toISOString() ?? "",
        items: obj.items,
        subtotal: obj.subtotal,
        discount: obj.discount ?? 0,
        delivery: obj.delivery,
        total: obj.total,
        payment: obj.payment,
        status: obj.status,
        name: obj.name,
        phone: obj.phone,
        address: obj.address,
        pointsEarned: obj.pointsEarned ?? 0,
      },
    });
  } catch {
    return NextResponse.json({ order: null });
  }
}
