import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Order, User } from "@/lib/models";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }
  try {
    await connectDB();
    const [orders, customers] = await Promise.all([
      Order.find({}).sort({ createdAt: -1 }).limit(200),
      User.find({}, "name email phone points role createdAt profile")
        .sort({ createdAt: -1 })
        .limit(200),
    ]);
    return NextResponse.json({
      orders: orders.map((o) => {
        const x = o.toObject();
        return {
          id: x.orderId,
          email: x.email,
          date: x.createdAt?.toISOString() ?? "",
          items: x.items,
          subtotal: x.subtotal,
          discount: x.discount ?? 0,
          coupon: x.coupon ?? "",
          delivery: x.delivery,
          total: x.total,
          payment: x.payment,
          status: x.status,
          name: x.name,
          phone: x.phone,
          address: x.address,
          pointsEarned: x.pointsEarned ?? 0,
        };
      }),
      customers: customers.map((u) => {
        const x = u.toObject();
        return {
          name: x.name,
          email: x.email,
          phone: x.phone ?? "",
          points: x.points ?? 0,
          role: x.role,
          createdAt: x.createdAt?.toISOString() ?? "",
          address: x.profile?.address ?? "",
          city: x.profile?.city ?? "",
        };
      }),
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
