"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

export default function ProductActions({ slug }: { slug: string }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const saved = has(slug);
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(slug, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    add(slug, qty);
    router.push("/cart");
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center border border-neutral-border rounded-lg overflow-hidden">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="px-3 py-2.5 text-lg font-bold text-neutral-dark hover:bg-neutral-surface"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="px-3 font-bold text-neutral-dark min-w-8 text-center">
          {qty}
        </span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="px-3 py-2.5 text-lg font-bold text-neutral-dark hover:bg-neutral-surface"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAdd}
        className="flex-1 min-w-40 py-2.5 px-4 bg-neutral-dark hover:bg-brand text-white rounded-lg text-sm font-semibold transition-colors"
      >
        {added ? "✓ Added to Cart" : "🛍️ Add to Cart"}
      </button>
      <button
        onClick={() => toggle(slug)}
        className={`py-2.5 px-4 rounded-lg text-sm font-semibold border transition-colors ${saved ? "bg-rose-50 border-rose-300 text-rose-600" : "border-neutral-border text-neutral-dark hover:border-rose-300 hover:text-rose-600"}`}
      >
        {saved ? "♥ Saved" : "♡ Wishlist"}
      </button>
      <button
        onClick={handleBuyNow}
        className="flex-1 min-w-40 py-2.5 px-4 bg-brand hover:bg-brand-hover text-white rounded-lg text-sm font-semibold transition-colors"
      >
        ⚡ Buy Now
      </button>
    </div>
  );
}
