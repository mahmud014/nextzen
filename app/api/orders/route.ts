import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Order, User } from "@/lib/models";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";

function serialize(o: Record<string, unknown>) {
  return {
    id: o.orderId,
    email: o.email,
    date: (o.createdAt as Date)?.toISOString?.() ?? new Date().toISOString(),
    items: o.items,
    subtotal: o.subtotal,
    discount: o.discount ?? 0,
    coupon: o.coupon ?? "",
    delivery: o.delivery,
    total: o.total,
    payment: o.payment,
    status: o.status,
    name: o.name,
    phone: o.phone,
    address: o.address,
    pointsEarned: o.pointsEarned ?? 0,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectDB();
    let orderId = String(body.id ?? "").toUpperCase();
    if (!orderId || (await Order.exists({ orderId }))) {
      for (let i = 0; i < 5; i++) {
        orderId = `NZ-${Math.floor(100000 + Math.random() * 900000)}`;
        if (!(await Order.exists({ orderId }))) break;
      }
    }
    const pointsEarned = Math.floor((body.total ?? 0) / 10);
    const order = await Order.create({
      orderId,
      email: String(body.email ?? "guest").toLowerCase(),
      items: body.items ?? [],
      subtotal: body.subtotal ?? 0,
      discount: body.discount ?? 0,
      coupon: body.coupon ?? "",
      delivery: body.delivery ?? 0,
      total: body.total ?? 0,
      payment: body.payment ?? "Cash on Delivery",
      name: body.name ?? "",
      phone: body.phone ?? "",
      address: body.address ?? "",
      status: "Processing",
      pointsEarned,
    });
    if (order.email !== "guest" && pointsEarned > 0) {
      await User.updateOne(
        { email: order.email },
        { $inc: { points: pointsEarned } }
      );
    }
    return NextResponse.json({ order: serialize(order.toObject()) });
  } catch {
    return NextResponse.json({ error: "Could not save order." }, { status: 500 });
  }
}

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session) return NextResponse.json({ orders: [] });
  try {
    await connectDB();
    const filter =
      session.role === "admin" ? {} : { email: session.email };
    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(100);
    return NextResponse.json({
      orders: orders.map((o) => serialize(o.toObject())),
    });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}
