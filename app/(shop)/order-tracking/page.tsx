"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { findOrder, getOrders, type Order } from "@/lib/orders";
import { getSession } from "@/lib/auth";
import { useCurrency } from "@/lib/currency";

const STEPS = [
  "Order Placed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function stepIndex(status: string): number {
  const i = STEPS.indexOf(status);
  return i === -1 ? 1 : i;
}

function fmtDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }) + " at " + d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function OrderTrackingPage() {
  const { format } = useCurrency();
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [mine, setMine] = useState<Order[]>([]);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const session = getSession();
    if (session) {
      setEmail(session.email);
      const orders = getOrders(session.email);
      setMine(orders);
      if (orders.length > 0) setOrder(orders[0]);
    }
  }, []);

  const track = async (raw?: string) => {
    const found = findOrder(raw ?? query);
    if (found) {
      setError("");
      setOrder(found);
      return;
    }
    try {
      const id = (raw ?? query).trim().toUpperCase().replace(/^#/, "");
      const res = await fetch(`/api/orders/track?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (data.order) {
        setError("");
        setOrder(data.order);
        return;
      }
    } catch { /* fall through */ }
    setOrder(null);
    setError(
      "Order not found. Please check the order ID from your confirmation page (e.g. NZ-123456)."
    );
  };

  const current = order ? stepIndex(order.status) : 0;

  return (
    <main className="max-w-[1100px] mx-auto w-full px-4 py-6 flex-1">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Track Order</span>
      </nav>

      <h1 className="text-2xl font-black text-gray-900 tracking-tight mb-5">
        Track Your Order
      </h1>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-6">
        <label className="text-xs font-bold text-gray-900 block mb-2">
          Enter your Order ID
        </label>
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && track()}
            placeholder="e.g. NZ-123456"
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand"
          />
          <button
            onClick={() => track()}
            className="bg-brand hover:bg-brand-hover text-white text-sm font-bold px-6 rounded-lg transition-colors"
          >
            Track
          </button>
        </div>
        {error && (
          <p className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
            {error}
          </p>
        )}
        {mine.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
              Your orders ({email})
            </p>
            <div className="flex flex-wrap gap-2">
              {mine.map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    setQuery(o.id);
                    setError("");
                    setOrder(o);
                  }}
                  className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-colors ${
                    order?.id === o.id
                      ? "bg-brand text-white border-brand"
                      : "bg-white text-gray-700 border-gray-200 hover:border-brand hover:text-brand"
                  }`}
                >
                  #{o.id} • {format(o.total)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {order ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-gray-100">
            <div>
              <h2 className="text-xl font-black text-gray-900">
                Order #{order.id}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Placed on {fmtDate(order.date)} • Payment: {order.payment} •
                Deliver to: {order.name}, {order.address}
              </p>
            </div>
            <span className="text-xs font-black text-brand bg-brand-light px-3 py-1.5 rounded-full">
              {order.status}
            </span>
          </div>

          <div className="flex items-start py-6">
            {STEPS.map((label, i) => (
              <div key={label} className="flex-1 flex flex-col items-center relative">
                {i > 0 && (
                  <span
                    className={`absolute top-4 right-1/2 w-full h-0.5 ${
                      i <= current ? "bg-brand" : "bg-gray-200"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                    i < current
                      ? "bg-brand text-white"
                      : i === current
                        ? "bg-brand text-white ring-4 ring-brand-light"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {i < current ? "✓" : i + 1}
                </span>
                <span
                  className={`text-[11px] font-bold mt-2 text-center ${
                    i <= current ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.name} <span className="text-gray-400">× {item.qty}</span>
                </span>
                <span className="font-bold text-gray-900">
                  {format(item.price * item.qty)}
                </span>
              </div>
            ))}
            {(order.discount ?? 0) > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Coupon discount</span>
                <span className="font-bold text-emerald-600">
                  − {format(order.discount ?? 0)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-sm pt-2 border-t border-dashed border-gray-100">
              <span className="text-gray-500">Delivery</span>
              <span className="font-bold text-gray-900">
                {order.delivery === 0 ? "FREE" : format(order.delivery)}
              </span>
            </div>
            <div className="flex justify-between text-base">
              <span className="font-extrabold text-gray-900">Total</span>
              <span className="font-extrabold text-brand">{format(order.total)}</span>
            </div>
            {order.pointsEarned > 0 && (
              <p className="text-xs text-emerald-600 font-semibold pt-1">
                🎉 You earned {order.pointsEarned} TechPoints from this order.
              </p>
            )}
          </div>
        </div>
      ) : (
        !error && (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 shadow-sm text-center">
            <div className="text-5xl mb-3">📦</div>
            <p className="text-sm text-gray-500">
              {email
                ? "You have no orders yet. Place an order and it will appear here automatically."
                : "Enter the Order ID from your confirmation page to see live status. Log in to see all your orders automatically."}
            </p>
            {!email && (
              <Link
                href="/login?next=/order-tracking"
                className="inline-block mt-4 bg-brand hover:bg-brand-hover text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-colors"
              >
                Log In
              </Link>
            )}
          </div>
        )
      )}
    </main>
  );
}
