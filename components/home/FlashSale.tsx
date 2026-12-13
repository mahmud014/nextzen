"use client";

import { useEffect, useState } from "react";
import { useProducts } from "@/lib/store-data";
import Link from "next/link";
import {discountPct} from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

export default function FlashSale() {
  const PRODUCTS = useProducts();
  const { add } = useCart();
  const { format } = useCurrency();
  const [t, setT] = useState({ h: 2, m: 14, s: 36 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(
        0,
        Math.floor((end.getTime() - now.getTime()) / 1000)
      );
      setT({
        h: Math.floor(diff / 3600),
        m: Math.floor((diff % 3600) / 60),
        s: diff % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  const flash = PRODUCTS.filter((p) => p.flash);

  return (
    <section id="flash-sale" className="max-w-[1320px] mx-auto w-full px-4 py-8 scroll-mt-32">
      <div className="flex flex-wrap items-center gap-4 mb-5">
        <h2 className="text-xl font-extrabold text-ink-primary flex items-center gap-2">
          <span className="text-brand">⚡</span> Flash Sale
          <span className="text-sm font-semibold text-ink-secondary">
            Deals of the Day
          </span>
        </h2>
        <div className="flex items-center gap-1.5 ml-auto">
          <span className="text-xs font-semibold text-ink-secondary">
            Ends in:
          </span>
          {[pad(t.h), pad(t.m), pad(t.s)].map((u, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="bg-brand text-white text-sm font-bold rounded-md px-2 py-1 min-w-9 text-center">
                {u}
              </span>
              {i < 2 && <span className="font-bold text-brand">:</span>}
            </span>
          ))}
        </div>
        <Link
          href="/shop"
          className="text-sm font-bold text-brand hover:text-brand-hover"
        >
          View All Flash Deals →
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {flash.map((p) => (
          <article
            key={p.slug}
            className="bg-white rounded-xl border border-neutral-border overflow-hidden hover:shadow-card-hover transition group flex flex-col"
          >
            <Link href={`/product/${p.slug}`} className="block">
              <div
                className={`relative h-40 bg-gradient-to-br ${p.tile} flex items-center justify-center`}
              >
                <span className="text-6xl group-hover:scale-110 transition-transform">
                  {p.emoji}
                </span>
                <span className="absolute top-2.5 left-2.5 bg-brand text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
                  -{discountPct(p)}%
                </span>
              </div>
            </Link>
            <div className="p-4 flex flex-col flex-1">
              <div className="text-amber-400 text-xs tracking-tight">
                ★★★★★{" "}
                <span className="text-neutral-muted font-medium">
                  ({p.reviews})
                </span>
              </div>
              <Link href={`/product/${p.slug}`}>
                <h3 className="font-semibold text-sm text-neutral-dark mt-1 leading-snug line-clamp-1 hover:text-brand">
                  {p.name.split(" with ")[0].split(" (")[0]}
                </h3>
              </Link>
              <p className="text-[11px] text-neutral-muted truncate">
                {p.features[0]}
              </p>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-base font-extrabold text-brand">
                  {format(p.price)}
                </span>
                <span className="text-xs text-neutral-muted line-through">
                  {format(p.oldPrice)}
                </span>
              </div>
              <div className="mt-3">
                <div className="h-2 rounded-full bg-orange-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand to-amber-500 rounded-full"
                    style={{ width: `${p.claimed ?? 50}%` }}
                  />
                </div>
                <p className="text-[11px] font-semibold text-neutral-dark mt-1">
                  Sold: {p.sold} · {p.claimed}% Claimed
                </p>
              </div>
              <button
                onClick={() => add(p.slug)}
                className="w-full mt-3 py-2 px-3 bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
