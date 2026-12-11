"use client";

import Link from "next/link";
import { discountPct, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { useCompare } from "@/lib/compare";
import { useCurrency } from "@/lib/currency";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { format } = useCurrency();
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);
  const compare = useCompare();
  const inCompare = compare.has(product.slug);
  return (
    <article className="bg-white rounded-xl border border-neutral-border overflow-hidden hover:shadow-card-hover transition group flex flex-col">
      <Link href={`/product/${product.slug}`} className="block">
        <div
          className={`relative h-44 bg-gradient-to-br ${product.tile} flex items-center justify-center`}
        >
          <span className="text-6xl group-hover:scale-110 transition-transform">
            {product.emoji}
          </span>
          <span className="absolute top-2.5 left-2.5 bg-brand text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
            -{discountPct(product)}%
          </span>
          <span className="absolute bottom-2.5 left-2.5 bg-white/85 text-[10px] font-bold text-neutral-dark px-2 py-0.5 rounded-md uppercase tracking-wide">
            {product.brand}
          </span>
          <button
            type="button"
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(product.slug); }}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center hover:scale-110 transition-transform"
          >
            <svg className="w-4.5 h-4.5 w-5 h-5" viewBox="0 0 24 24" fill={saved ? "#e11d48" : "none"} stroke={saved ? "#e11d48" : "#64748b"} strokeWidth="1.8">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </button>
          <button
            type="button"
            aria-label={inCompare ? "Remove from compare" : "Add to compare"}
            title={inCompare ? "In compare list" : "Add to compare"}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); compare.toggle(product.slug); }}
            className={`absolute top-12 right-2.5 w-8 h-8 rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform ${inCompare ? "bg-brand text-white" : "bg-white/90 text-slate-500"}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between text-[11px] text-neutral-muted">
          <span className="font-bold text-brand uppercase tracking-wider">
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-amber-400 font-semibold">
            <span>★</span>
            <span className="text-neutral-dark">{product.rating}</span>
            <span className="text-neutral-muted">({product.reviews})</span>
          </div>
        </div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
            {product.name}
          </h3>
        </Link>
        <p className="text-[11px] text-neutral-muted mt-1 truncate">
          {product.features.join(" | ")}
        </p>
        <div className="mt-auto pt-3 mt-4 border-t border-neutral-border">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-neutral-dark">
              {format(product.price)}
            </span>
            <span className="text-xs text-neutral-muted line-through">
              {format(product.oldPrice)}
            </span>
            <span className="text-[10px] text-emerald-600 font-bold ml-auto">
              In Stock
            </span>
          </div>
          <button
            onClick={() => add(product.slug)}
            className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
