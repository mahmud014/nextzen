"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@/lib/store-data";
import Link from "next/link";
import {discountPct, type Product} from "@/lib/products";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

type Filter = "all" | "sale";
type Sort = "new" | "low" | "high";

export default function WishlistPage() {
  const PRODUCTS = useProducts();
  const { slugs, remove, clear } = useWishlist();
  const { add } = useCart();
  const { format } = useCurrency();
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("new");
  const [shared, setShared] = useState(false);
  const [movedAll, setMovedAll] = useState(false);

  const saved: Product[] = useMemo(
    () =>
      slugs
        .map((s) => PRODUCTS.find((p) => p.slug === s))
        .filter((p): p is Product => Boolean(p)),
    [slugs]
  );

  const saleCount = saved.filter((p) => p.oldPrice).length;

  const visible = useMemo(() => {
    const list = filter === "sale" ? saved.filter((p) => p.oldPrice) : [...saved];
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [saved, filter, sort]);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    } catch {
      // clipboard unavailable
    }
  };

  const addAll = () => {
    saved.forEach((p) => add(p.slug));
    setMovedAll(true);
    setTimeout(() => setMovedAll(false), 1600);
  };

  return (
    <>
      <div className="bg-slate-100/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <nav className="flex items-center space-x-2 text-xs text-slate-500">
            <Link className="hover:text-brand transition" href="/">Home</Link>
            <span>/</span>
            <Link className="hover:text-brand transition" href="/dashboard">My Account</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Wishlist</span>
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-surface text-brand flex items-center justify-center">
              <svg className="w-6 h-6 fill-brand" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black tracking-tight text-slate-900">My Wishlist</h1>
                <span className="bg-brand/10 text-brand font-bold text-xs px-2.5 py-0.5 rounded-full">({saved.length} items)</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Your saved gadgets — move them to the cart whenever you are ready.</p>
            </div>
          </div>
          {saved.length > 0 && (
            <div className="flex items-center flex-wrap gap-3">
              <button onClick={share} className="bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xs transition">
                {shared ? "✓ Link Copied" : "🔗 Share Wishlist"}
              </button>
              <button onClick={addAll} className="bg-brand hover:bg-brand-dark text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md shadow-brand/20 transition">
                {movedAll ? "✓ Added to Cart" : "🛍️ Add All to Cart"}
              </button>
              <button onClick={clear} className="text-xs font-semibold text-slate-400 hover:text-red-500 transition">Clear all</button>
            </div>
          )}
        </div>

        {saved.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="text-6xl mb-4">🤍</div>
            <h2 className="text-xl font-extrabold text-slate-900">Your wishlist is empty</h2>
            <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
              Tap the heart icon on any product to save it here for later. Your saved items stay in this browser.
            </p>
            <Link href="/shop" className="inline-block mt-6 bg-brand hover:bg-brand-dark text-white text-sm font-bold px-8 py-3 rounded-full transition">
              Browse Products →
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 border-b border-slate-200 mb-6">
              <div className="flex items-center gap-2">
                <button onClick={() => setFilter("all")} className={filter === "all" ? "bg-slate-900 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg" : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition"}>
                  All Items ({saved.length})
                </button>
                <button onClick={() => setFilter("sale")} className={filter === "sale" ? "bg-slate-900 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg" : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition"}>
                  On Sale ({saleCount})
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-medium">Sort by:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg py-1.5 pl-3 pr-8 focus:ring-brand focus:border-brand">
                  <option value="new">Date Added: Newest First</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {visible.length === 0 ? (
              <p className="text-sm text-slate-500 py-10 text-center">No saved items match this filter.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visible.map((p) => (
                  <div key={p.slug} className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden">
                    <div className="p-4 pb-0 flex items-start justify-between z-10">
                      <div className="flex flex-col gap-1.5 items-start">
                        {p.oldPrice && <span className="bg-red-500 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md">-{discountPct(p)}% OFF</span>}
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">In Stock</span>
                      </div>
                      <button onClick={() => remove(p.slug)} title="Remove from Wishlist" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                      </button>
                    </div>
                    <Link href={`/product/${p.slug}`} className={`h-44 w-full bg-gradient-to-br ${p.tile} flex items-center justify-center`}>
                      <span className="text-7xl">{p.emoji}</span>
                    </Link>
                    <div className="p-5 pt-3 flex-1 flex flex-col">
                      <span className="text-[11px] font-bold text-brand uppercase tracking-wider">{p.brand}</span>
                      <Link href={`/product/${p.slug}`}>
                        <h3 className="font-bold text-slate-900 text-sm mt-1 leading-snug hover:text-brand">{p.name}</h3>
                      </Link>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold mt-1">
                        <span>★</span><span className="text-slate-700">{p.rating}</span><span className="text-slate-400">({p.reviews})</span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-3">
                        <span className="text-xl font-extrabold text-brand">{format(p.price)}</span>
                        {p.oldPrice && <span className="text-xs font-semibold text-slate-400 line-through">{format(p.oldPrice)}</span>}
                        {p.oldPrice && <span className="text-[10px] font-bold text-emerald-600 ml-auto">Save {format(p.oldPrice - p.price)}</span>}
                      </div>
                      <button
                        onClick={() => { add(p.slug); remove(p.slug); }}
                        className="mt-4 w-full bg-slate-900 hover:bg-brand text-white text-xs font-bold py-2.5 rounded-xl transition"
                      >
                        🛍️ Move to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
