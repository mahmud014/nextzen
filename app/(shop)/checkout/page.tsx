"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";
import { getSession, getUserContact } from "@/lib/auth";
import { createOrder, getProfile, saveProfile } from "@/lib/orders";
import { useSettings } from "@/lib/store-data";


const PAYMENTS = [
  { id: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives", icon: "💵" },
  { id: "bkash", label: "bKash", desc: "Pay with your bKash account", icon: "📱" },
  { id: "nagad", label: "Nagad", desc: "Pay with your Nagad account", icon: "📲" },
  { id: "rocket", label: "Rocket", desc: "DBBL Rocket mobile banking", icon: "🚀" },
];

export default function CheckoutPage() {
  const { detailed, subtotal, count, clear } = useCart();
  const { format } = useCurrency();
  const settings = useSettings();
  const router = useRouter();
  const [payment, setPayment] = useState("cod");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [formError, setFormError] = useState("");

  // Faster checkout: prefill from the account + last saved address.
  useEffect(() => {
    const session = getSession();
    if (!session) return;
    const contact = getUserContact(session.email);
    if (contact) {
      setName(contact.name);
      setPhone(contact.phone.replace(/^\+880/, "0"));
    }
    const profile = getProfile(session.email);
    if (profile) {
      if (profile.address) setAddress(profile.address);
      if (profile.city) setCity(profile.city);
      if (profile.name) setName(profile.name);
      if (profile.phone) setPhone(profile.phone);
    }
  }, []);
  const shipping = subtotal === 0 || subtotal >= settings.freeDeliveryThreshold ? 0 : settings.deliveryCharge;
  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const discount = appliedCoupon ? couponDiscount : 0;
  const total = subtotal - discount + shipping;

  const applyCoupon = async () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    setCouponMsg("Checking…");
    try {
      const r = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal }),
      });
      const d = await r.json();
      if (d.valid) {
        setAppliedCoupon(code);
        setCouponDiscount(d.discount);
        setCouponMsg(
          d.type === "percent"
            ? `${code} applied — ${d.value}% off your order!`
            : `${code} applied — ৳${d.value} off your order!`
        );
      } else {
        setAppliedCoupon("");
        setCouponDiscount(0);
        setCouponMsg(d.error ?? "Invalid coupon code.");
      }
    } catch {
      setCouponMsg("Could not check the coupon. Try again.");
    }
  };

  const placeOrder = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError("Please fill in your name, phone number and full address.");
      return;
    }
    const session = getSession();
    const email = session?.email ?? "guest";
    const paymentLabel =
      PAYMENTS.find((x) => x.id === payment)?.label ?? "Cash on Delivery";
    const order = createOrder({
      email,
      items: detailed.map((d) => ({
        name: d.product.name,
        qty: d.qty,
        price: d.product.price,
      })),
      subtotal,
      discount,
      coupon: appliedCoupon,
      delivery: shipping,
      total,
      payment: paymentLabel,
      name: name.trim(),
      phone: phone.trim(),
      address: `${address.trim()}, ${city}`,
    });
    if (session) {
      saveProfile(session.email, {
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city,
      });
    }
    // Navigate FIRST, then clear. Clearing first re-renders this page
    // into its empty state and the router discards the navigation,
    // which is why orders looked lost. The confirmation page also
    // clears the cart on mount as a safety net.
    router.push(`/order-confirmation?id=${order.id}`);
    setTimeout(() => clear(), 400);
  };

  return (
    <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
      <nav className="flex items-center gap-2 text-xs text-neutral-muted mb-4">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-brand">
          Cart
        </Link>
        <span>/</span>
        <span className="text-neutral-dark font-semibold">Checkout</span>
      </nav>
      <h1 className="text-2xl font-extrabold text-neutral-dark mb-6">
        Checkout
      </h1>

      {detailed.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-border p-12 text-center">
          <div className="text-6xl mb-4">🧾</div>
          <h2 className="text-lg font-bold text-neutral-dark">
            Nothing to check out yet
          </h2>
          <p className="text-sm text-neutral-muted mt-1">
            Your cart is empty. Add some products first.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-5 bg-brand hover:bg-brand-hover text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors"
          >
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white rounded-2xl border border-neutral-border p-6">
              <h2 className="font-extrabold text-neutral-dark mb-4">
                📦 Shipping Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-neutral-dark block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    placeholder="e.g. Rahim Ahmed"
                    className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-dark block mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    required
                    placeholder="01XXXXXXXXX"
                    className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-neutral-dark block mb-1.5">
                    Full Address *
                  </label>
                  <input
                    required
                    placeholder="House, Road, Area"
                    className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-dark block mb-1.5">
                    City / District *
                  </label>
                  <select
                    className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm bg-white"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option>Dhaka</option>
                    <option>Chattogram</option>
                    <option>Khulna</option>
                    <option>Rajshahi</option>
                    <option>Sylhet</option>
                    <option>Barishal</option>
                    <option>Rangpur</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-dark block mb-1.5">
                    Order Note (optional)
                  </label>
                  <input
                    placeholder="Any special instruction"
                    className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-neutral-border p-6">
              <h2 className="font-extrabold text-neutral-dark mb-4">
                💳 Payment Method
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {PAYMENTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPayment(p.id)}
                    className={`text-left border rounded-xl p-4 transition ${
                      payment === p.id
                        ? "border-brand bg-brand-light/50 ring-1 ring-brand"
                        : "border-neutral-border hover:border-brand"
                    }`}
                  >
                    <span className="text-2xl">{p.icon}</span>
                    <span className="block font-bold text-sm text-neutral-dark mt-1">
                      {p.label}
                    </span>
                    <span className="block text-xs text-neutral-muted">
                      {p.desc}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="bg-white rounded-2xl border border-neutral-border p-5 sticky top-24">
            <h2 className="font-extrabold text-neutral-dark mb-4">
              Your Order ({count})
            </h2>
            <div className="space-y-3 max-h-64 overflow-auto pr-1">
              {detailed.map(({ product, qty }) => (
                <div key={product.slug} className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-lg bg-gradient-to-br ${product.tile} flex items-center justify-center text-xl shrink-0`}
                  >
                    {product.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-neutral-dark line-clamp-1">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-neutral-muted">
                      × {qty}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-neutral-dark">
                    {format(product.price * qty)}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2.5 text-sm mt-5 pt-4 border-t border-neutral-border">
              <div className="flex justify-between">
                <span className="text-neutral-muted">Subtotal</span>
                <span className="font-bold text-neutral-dark">
                  {format(subtotal)}
                </span>
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className="flex-1 border border-neutral-border rounded-lg px-3 py-2 text-xs"
                />
                <button
                  onClick={applyCoupon}
                  className="bg-neutral-dark text-white text-xs font-bold px-4 rounded-lg"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className={`text-[11px] font-semibold ${appliedCoupon ? "text-emerald-600" : "text-red-600"}`}>
                  {couponMsg}
                </p>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-muted">Coupon ({appliedCoupon})</span>
                  <span className="font-bold text-emerald-600">− {format(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-neutral-muted">Delivery Charge</span>
                {shipping === 0 ? (
                  <span className="font-bold text-emerald-600">FREE</span>
                ) : (
                  <span className="font-bold text-neutral-dark">
                    {format(shipping)}
                  </span>
                )}
              </div>
              <div className="flex justify-between pt-3 border-t border-neutral-border text-base">
                <span className="font-extrabold text-neutral-dark">Total</span>
                <span className="font-extrabold text-brand">
                  {format(total)}
                </span>
              </div>
            </div>
            {formError && (
              <p className="mt-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {formError}
              </p>
            )}
            <button
              onClick={placeOrder}
              className="w-full mt-5 py-3 bg-brand hover:bg-brand-hover text-white rounded-lg text-sm font-bold transition-colors"
            >
              Place Order · {format(total)}
            </button>
            <p className="text-[11px] text-neutral-muted text-center mt-3">
              By placing the order you agree to our terms &amp; conditions.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}
