"use client";

import { useState } from "react";
import Link from "next/link";
import { discountPct, PRODUCT_SPECS, type Product } from "@/lib/products";
import { useWishlist } from "@/lib/wishlist";

/**
 * Gallery built to the supplied Desktop-3 design:
 *  - vertical thumbnail strip on the LEFT (4 labelled views),
 *    horizontal under the image on small screens
 *  - square main preview with badges top-left and a zoom button
 *    top-right; the illustration scales on hover, click-zoom toggles
 *  - Wishlist / Compare / Share action row under the image
 */
export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [shared, setShared] = useState(false);
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);

  const specs = PRODUCT_SPECS[product.slug] ?? [];
  const techBadge =
    product.tags?.[0] ?? specs[0]?.[1] ?? product.category;

  const panelRows = specs.slice(0, 3);

  const views: { label: string; node: React.ReactNode }[] = [
    {
      label: "FRONT",
      node: (
        <div className="text-center">
          <span className="text-[9rem] leading-none block">{product.emoji}</span>
          <p className="mt-3 text-xs font-black tracking-widest text-slate-500 uppercase">
            {product.brand}
          </p>
        </div>
      ),
    },
    {
      label: "SPECS",
      node: (
        <div className="w-64 max-w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl p-6 border-4 border-slate-700">
          <div className="flex justify-between items-center">
            <span className="text-xs font-black tracking-widest text-slate-400 uppercase">
              {product.brand}
            </span>
            <span className="text-[10px] font-mono bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">
              {specs[0]?.[1] ?? product.category}
            </span>
          </div>
          <div className="text-center py-5">
            <div className="text-xl font-black text-slate-100 leading-snug">
              {product.name}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Official · With Warranty
            </div>
          </div>
          <div className="bg-slate-950/80 rounded-xl p-2.5 border border-slate-700 flex flex-col gap-2">
            {panelRows.map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1 gap-2"
              >
                <span className="truncate">{k}</span>
                <span className="text-slate-200 font-bold text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      label: "FEATURES",
      node: (
        <div className="w-64 max-w-full bg-white rounded-3xl shadow-xl border border-slate-200 p-6">
          <span className="text-5xl block text-center">{product.emoji}</span>
          <p className="mt-3 text-center text-xs font-black tracking-widest text-slate-500 uppercase">
            Key Features
          </p>
          <ul className="mt-3 space-y-2">
            {product.features.slice(0, 4).map((f) => (
              <li key={f} className="text-xs font-semibold text-slate-700 flex gap-1.5">
                <span className="text-emerald-500">✓</span> {f}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      label: "IN BOX",
      node: (
        <div className="text-center">
          <span className="text-[7rem] leading-none block">{product.emoji}</span>
          <p className="mt-3 text-sm font-bold text-slate-700">
            1 × {product.name}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            User manual · Warranty card
          </p>
          <span className="inline-block mt-3 bg-slate-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
            Official Warranty
          </span>
        </div>
      ),
    },
  ];

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div>
      <div className="flex flex-col-reverse sm:flex-row gap-4">
        {/* Thumbnail strip — vertical on the left (design), row on mobile */}
        <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto sm:w-20 flex-shrink-0">
          {views.map((v, i) => (
            <button
              key={v.label}
              type="button"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg p-1 bg-slate-50 flex items-center justify-center focus:outline-none transition flex-shrink-0 ${
                active === i
                  ? "border-2 border-brand"
                  : "border border-slate-200 hover:border-slate-300"
              }`}
            >
              <div
                className={`w-full h-full rounded-md flex items-center justify-center text-white text-[10px] font-mono tracking-tighter ${
                  i === 0
                    ? `bg-gradient-to-br ${product.tile}`
                    : i === 1
                      ? "bg-slate-900"
                      : i === 2
                        ? "bg-slate-700"
                        : "bg-slate-600"
                }`}
              >
                {i === 0 ? <span className="text-2xl">{product.emoji}</span> : v.label}
              </div>
            </button>
          ))}
        </div>

        {/* Main preview */}
        <div className="flex-1 flex flex-col">
          <div className="relative w-full aspect-square bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center p-6 group overflow-hidden">
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 items-start">
              <span className="bg-brand text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm">
                -{discountPct(product)}% OFF
              </span>
              <span className="bg-slate-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">
                Official Warranty
              </span>
              <span className="bg-blue-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">
                {techBadge}
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10">
              <button
                type="button"
                aria-label="Zoom"
                onClick={() => setZoomed((z) => !z)}
                className="bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 p-2 rounded-full border border-slate-200 shadow-sm transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </button>
            </div>
            <div
              className={`transition duration-500 group-hover:scale-105 ${zoomed ? "scale-150" : ""}`}
            >
              {views[active].node}
            </div>
          </div>

          {/* Action row under the image */}
          <div className="flex items-center justify-around py-3 mt-2 border-t border-slate-100 text-xs font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => toggle(product.slug)}
              className={`flex items-center gap-1.5 transition ${saved ? "text-rose-500" : "hover:text-brand"}`}
            >
              <svg className="w-4 h-4" fill={saved ? "#f43f5e" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              {saved ? "Saved to Wishlist" : "Add to Wishlist"}
            </button>
            <span className="text-slate-300">|</span>
            <Link href="/compare" className="flex items-center gap-1.5 hover:text-brand transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              Compare
            </Link>
            <span className="text-slate-300">|</span>
            <button type="button" onClick={share} className="flex items-center gap-1.5 hover:text-brand transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              {shared ? "Link Copied ✓" : "Share"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
