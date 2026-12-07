"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

const FREE_SHIPPING_ABOVE = 5000;
const SHIPPING_FEE = 60;

export default function CartPage() {
  const { detailed, subtotal, count, setQty, remove, clear } = useCart();
  const { format } = useCurrency();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
      <nav className="flex items-center gap-2 text-xs text-neutral-muted mb-4">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <span className="text-neutral-dark font-semibold">Shopping Cart</span>
      </nav>
      <h1 className="text-2xl font-extrabold text-neutral-dark mb-6">
        Shopping Cart{" "}
        <span className="text-base font-semibold text-neutral-muted">
          ({count} {count === 1 ? "item" : "items"})
        </span>
      </h1>

      {detailed.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-border p-12 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-lg font-bold text-neutral-dark">
            Your cart is empty
          </h2>
          <p className="text-sm text-neutral-muted mt-1">
            Browse our shop and add some authentic tech to your cart.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-5 bg-brand hover:bg-brand-hover text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <section className="lg:col-span-2 bg-white rounded-2xl border border-neutral-border divide-y divide-neutral-border">
            {detailed.map(({ product, qty }) => (
              <div key={product.slug} className="flex gap-4 p-4">
                <Link href={`/product/${product.slug}`}>
                  <div
                    className={`w-20 h-20 rounded-xl bg-gradient-to-br ${product.tile} flex items-center justify-center text-4xl shrink-0`}
                  >
                    {product.emoji}
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-semibold text-sm text-neutral-dark leading-snug line-clamp-2 hover:text-brand">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-muted mt-0.5">
                    {product.brand} · {format(product.price)} each
                  </p>
                  <div className="flex items-center gap-3 mt-2.5">
                    <div className="flex items-center border border-neutral-border rounded-lg overflow-hidden">
                      <button
                        onClick={() => setQty(product.slug, qty - 1)}
                        className="px-2.5 py-1 font-bold text-neutral-dark hover:bg-neutral-surface"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-2 text-sm font-bold text-neutral-dark min-w-7 text-center">
                        {qty}
                      </span>
                      <button
                        onClick={() => setQty(product.slug, qty + 1)}
                        className="px-2.5 py-1 font-bold text-neutral-dark hover:bg-neutral-surface"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => remove(product.slug)}
                      className="text-xs font-semibold text-red-500 hover:text-red-600"
                    >
                      🗑 Remove
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-extrabold text-neutral-dark">
                    {format(product.price * qty)}
                  </p>
                  {product.oldPrice > product.price && (
                    <p className="text-xs text-neutral-muted line-through">
                      {format(product.oldPrice * qty)}
                    </p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between p-4">
              <Link
                href="/shop"
                className="text-sm font-bold text-brand hover:text-brand-hover"
              >
                ← Continue Shopping
              </Link>
              <button
                onClick={clear}
                className="text-sm font-semibold text-neutral-muted hover:text-red-500"
              >
                Clear Cart
              </button>
            </div>
          </section>

          <aside className="bg-white rounded-2xl border border-neutral-border p-5 sticky top-24">
            <h2 className="font-extrabold text-neutral-dark mb-4">
              Order Summary
            </h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-muted">Subtotal</span>
                <span className="font-bold text-neutral-dark">
                  {format(subtotal)}
                </span>
              </div>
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
              {shipping > 0 && (
                <p className="text-[11px] text-neutral-muted">
                  Add {format(FREE_SHIPPING_ABOVE - subtotal)} more to get
                  FREE delivery
                </p>
              )}
              <div className="flex justify-between pt-3 border-t border-neutral-border text-base">
                <span className="font-extrabold text-neutral-dark">Total</span>
                <span className="font-extrabold text-brand">
                  {format(total)}
                </span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="block text-center w-full mt-5 py-3 bg-brand hover:bg-brand-hover text-white rounded-lg text-sm font-bold transition-colors"
            >
              Proceed to Checkout →
            </Link>
            <p className="text-[11px] text-neutral-muted text-center mt-3">
              💵 Cash on Delivery · bKash · Nagad · Rocket accepted
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}
