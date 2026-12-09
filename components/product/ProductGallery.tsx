"use client";

import { useState } from "react";
import { discountPct, type Product } from "@/lib/products";

/**
 * Amazon-style gallery: a vertical column of 3 thumbnails on the LEFT,
 * large preview on the right. Hovering or clicking a thumbnail swaps
 * the preview. When real product photos become available, the three
 * views below are where they will be dropped in.
 */
export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);

  const views = [
    {
      label: "Front view",
      node: (
        <span className="text-[10rem] leading-none">{product.emoji}</span>
      ),
    },
    {
      label: "Close-up",
      node: (
        <span className="text-[17rem] leading-none translate-y-10 -rotate-6 inline-block">
          {product.emoji}
        </span>
      ),
    },
    {
      label: "Highlights",
      node: (
        <div className="text-center px-8">
          <span className="text-7xl leading-none block">{product.emoji}</span>
          <p className="mt-4 text-[11px] font-black uppercase tracking-widest text-white/70">
            {product.brand} · {product.category}
          </p>
          <ul className="mt-3 space-y-1.5">
            {product.features.slice(0, 3).map((f) => (
              <li key={f} className="text-sm font-semibold text-white">
                ✓ {f}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ];

  return (
    <div className="flex gap-3">
      {/* Left thumbnail column (Amazon style) */}
      <div className="flex flex-col gap-3 w-20 shrink-0">
        {views.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-label={v.label}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`h-24 rounded-xl overflow-hidden flex items-center justify-center transition-all ${
              i === 2
                ? "bg-slate-900"
                : `bg-gradient-to-br ${product.tile}`
            } ${
              active === i
                ? "ring-2 ring-brand ring-offset-2 opacity-100"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            {i === 2 ? (
              <span className="text-3xl">{product.emoji}</span>
            ) : (
              <span className={i === 1 ? "text-6xl -rotate-6" : "text-5xl"}>
                {product.emoji}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main preview */}
      <div
        className={`relative flex-1 h-96 rounded-2xl overflow-hidden flex items-center justify-center ${
          active === 2
            ? "bg-slate-900"
            : `bg-gradient-to-br ${product.tile}`
        }`}
      >
        {views[active].node}
        <span className="absolute top-4 left-4 bg-brand text-white text-xs font-bold px-2.5 py-1 rounded-md">
          -{discountPct(product)}% OFF
        </span>
        <span className="absolute bottom-4 right-4 bg-black/35 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md backdrop-blur-sm">
          {views[active].label}
        </span>
      </div>
    </div>
  );
}
