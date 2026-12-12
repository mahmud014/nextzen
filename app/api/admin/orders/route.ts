import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models";
import { verifyToken, SESSION_COOKIE } from "@/lib/jwt";

const STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];

export async function PATCH(req: Request) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }
  try {
    const { id, status } = await req.json();
    if (!id || !STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    await connectDB();
    const updated = await Order.findOneAndUpdate(
      { orderId: id },
      { status },
      { new: true }
    );
    if (!updated) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, id, status });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
