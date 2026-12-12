"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getOrders, type Order } from "@/lib/orders";
import { getSession } from "@/lib/auth";

const taka = (n: number) => `৳ ${n.toLocaleString("en-IN")}`;

export default function DashboardOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setOrders([]);
      return;
    }
    setOrders(getOrders(session.email));
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.orders) && data.orders.length > 0) {
          setOrders(data.orders);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div
      className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between"
      data-purpose="recent-orders-card"
    >
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Recent Orders</h3>
            <p className="text-xs text-slate-500">
              Track and monitor your latest tech purchases
            </p>
          </div>
          <Link
            className="text-xs font-bold text-brand hover:underline flex items-center gap-1"
            href="/order-tracking"
          >
            View All ({orders?.length ?? 0})
          </Link>
        </div>

        <div className="divide-y divide-slate-100 mt-2">
          {orders === null ? (
            <p className="py-6 text-sm text-slate-400">Loading your orders…</p>
          ) : orders.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-500">
                No orders yet — your purchases will appear here.
              </p>
              <Link
                href="/shop"
                className="inline-block mt-3 bg-brand hover:bg-brand-hover text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            orders.slice(0, 5).map((o) => (
              <div
                key={o.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 p-2 rounded-xl transition"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    #{o.id.slice(-2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        Order #{o.id}
                      </span>
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                        {o.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {o.items.reduce((a, i) => a + i.qty, 0)} Items •{" "}
                      {new Date(o.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}{" "}
                      • {o.items[0]?.name}
                    </p>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
                  <span className="text-sm font-extrabold text-slate-900">
                    {taka(o.total)}
                  </span>
                  <Link
                    className="text-xs text-brand font-bold hover:underline"
                    href="/order-tracking"
                  >
                    Track Package →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="pt-4 mt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
        <span>Orders are saved to your account when you check out.</span>
        <Link className="font-semibold text-slate-700 hover:text-brand" href="/order-tracking">
          Order Tracking
        </Link>
      </div>
    </div>
  );
}
