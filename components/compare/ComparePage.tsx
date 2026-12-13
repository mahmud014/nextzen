"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@/lib/store-data";
import Link from "next/link";
import {discountPct, getProduct, PRODUCT_SKU, PRODUCT_SPECS, type Product} from "@/lib/products";
import { COMPARE_MAX, useCompare } from "@/lib/compare";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg className={`w-3.5 h-3.5 fill-current ${filled ? "" : "text-neutral-300"}`} viewBox="0 0 20 20">
    <path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z" />
  </svg>
);

export default function ComparePage() {
  const PRODUCTS = useProducts();
  const compare = useCompare();
  const { add: addToCart } = useCart();
  const { format } = useCurrency();
  const [highlight, setHighlight] = useState(true);
  const [catFilter, setCatFilter] = useState<string>("All");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQ, setPickerQ] = useState("");
  const [shared, setShared] = useState(false);
  const [cartAdded, setCartAdded] = useState<string | null>(null);

  const all = compare.slugs
    .map((s) => getProduct(s))
    .filter((p): p is Product => Boolean(p));
  const items =
    catFilter === "All" ? all : all.filter((p) => p.category === catFilter);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    all.forEach((p) => map.set(p.category, (map.get(p.category) ?? 0) + 1));
    return [...map.entries()];
  }, [all]);

  const showAddSlot = all.length < COMPARE_MAX && catFilter === "All";
  const cols = items.length + (showAddSlot ? 1 : 0);
  const gridStyle = {
    gridTemplateColumns: `240px repeat(${Math.max(cols, 1)}, minmax(210px, 1fr))`,
  };

  const bestRated = items.reduce<Product | null>(
    (best, p) => (!best || p.rating > best.rating ? p : best),
    null
  );
  const bestValue = items.reduce<Product | null>(
    (best, p) =>
      !best || p.rating / p.price > best.rating / best.price ? p : best,
    null
  );

  const specKeys = useMemo(() => {
    const keys: string[] = [];
    items.forEach((p) =>
      (PRODUCT_SPECS[p.slug] ?? []).forEach(([k]) => {
        if (!keys.includes(k)) keys.push(k);
      })
    );
    return keys;
  }, [items]);

  const specValue = (p: Product, key: string) =>
    (PRODUCT_SPECS[p.slug] ?? []).find(([k]) => k === key)?.[1] ?? "—";

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    } catch { /* noop */ }
  };

  const doAddCart = (slug: string) => {
    addToCart(slug, 1);
    setCartAdded(slug);
    setTimeout(() => setCartAdded(null), 1400);
  };

  /* one matrix row: label + one cell per product (+ empty add-slot cell) */
  const Row = ({
    label,
    values,
    bold = false,
    winnerSlug,
  }: {
    label: string;
    values: React.ReactNode[];
    bold?: boolean;
    winnerSlug?: string;
  }) => {
    const textVals = values.map((v) => (typeof v === "string" ? v : ""));
    const isDiff =
      items.length > 1 && new Set(textVals).size > 1 && textVals.every(Boolean);
    return (
      <div
        className={`grid border-b border-neutral-200 text-xs ${
          highlight && isDiff ? "bg-[#fff9f6] border-l-[3px] border-l-brand" : ""
        }`}
        style={gridStyle}
      >
        <div className="p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between gap-2">
          <span>{label}</span>
          {highlight && isDiff && (
            <span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
          )}
        </div>
        {values.map((v, i) => (
          <div
            key={items[i].slug}
            className={`p-3.5 text-neutral-800 ${bold ? "font-bold" : "font-medium"} flex items-center gap-1.5 flex-wrap`}
          >
            <span>{v}</span>
            {winnerSlug === items[i].slug && items.length > 1 && (
              <span className="bg-brand text-white text-[9px] px-1.5 py-0.5 rounded font-black">WINNER</span>
            )}
          </div>
        ))}
        {showAddSlot && <div className="p-3.5 bg-neutral-50/50" />}
      </div>
    );
  };

  const SectionHead = ({ title, path }: { title: string; path: string }) => (
    <div className="bg-neutral-100/70 px-5 py-2.5 font-bold text-xs text-neutral-700 uppercase tracking-wider border-b border-neutral-200 flex items-center gap-2">
      <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d={path} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </svg>
      {title}
    </div>
  );

  const pickerItems = PRODUCTS.filter(
    (p) =>
      !compare.has(p.slug) &&
      (p.name.toLowerCase().includes(pickerQ.toLowerCase()) ||
        p.brand.toLowerCase().includes(pickerQ.toLowerCase()))
  );

  return (
    <>
      <div className="bg-neutral-100/60 border-b border-neutral-200 py-2.5">
        <div className="max-w-7xl mx-auto px-4">
          <ol className="flex items-center space-x-2 text-xs text-neutral-500">
            <li><Link className="hover:text-brand transition-colors" href="/">Home</Link></li>
            <li><span>/</span></li>
            <li><Link className="hover:text-brand transition-colors" href="/shop">Shop</Link></li>
            <li><span>/</span></li>
            <li className="font-bold text-neutral-800">Compare Products</li>
          </ol>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-neutral-200 gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl lg:text-3xl font-black tracking-tight text-neutral-900">Compare Tech Gadgets</h1>
              <span className="bg-brand/10 text-brand text-xs font-bold px-3 py-1 rounded-full border border-brand/20">
                {all.length} / {COMPARE_MAX} Selected
              </span>
            </div>
            <p className="text-neutral-500 text-sm mt-1">
              Side-by-side technical specification, verified performance benchmarks, and pricing comparison.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer bg-white px-3.5 py-2 rounded-xl border border-neutral-200 shadow-sm hover:border-neutral-300 select-none transition-all">
              <input
                type="checkbox"
                checked={highlight}
                onChange={(e) => setHighlight(e.target.checked)}
                className="w-4 h-4 rounded accent-[#f0441e]"
              />
              <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand animate-ping inline-block"></span>
                Highlight Differences Only
              </span>
            </label>
            <button type="button" onClick={share} className="bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-colors">
              <svg className="w-3.5 h-3.5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
              {shared ? "Link Copied ✓" : "Share"}
            </button>
            {all.length > 0 && (
              <button type="button" onClick={() => { compare.clear(); setCatFilter("All"); }} className="text-neutral-400 hover:text-red-600 text-xs font-semibold px-3 py-2 transition-colors flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
                Clear All
              </button>
            )}
          </div>
        </div>

        {all.length === 0 ? (
          <div className="mt-8 border-2 border-dashed border-neutral-300 rounded-2xl bg-white p-10 text-center">
            <p className="text-5xl mb-3">⚖️</p>
            <h2 className="text-lg font-black text-neutral-900">No products selected yet</h2>
            <p className="text-sm text-neutral-500 mt-1 max-w-md mx-auto">
              Add up to {COMPARE_MAX} gadgets to compare them side by side — tap the
              compare icon on any product, or pick from popular items below.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {PRODUCTS.slice(0, 6).map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => compare.add(p.slug)}
                  className="text-xs font-semibold bg-neutral-50 hover:bg-brand/10 hover:text-brand border border-neutral-200 rounded-full px-3.5 py-1.5 transition-colors"
                >
                  + {p.name}
                </button>
              ))}
            </div>
            <Link href="/shop" className="inline-block mt-6 bg-brand text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md shadow-brand/20">
              Browse Catalog
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 py-4 overflow-x-auto text-xs font-medium">
              <span className="text-neutral-400 font-semibold mr-1">Active Set:</span>
              <button
                type="button"
                onClick={() => setCatFilter("All")}
                className={catFilter === "All"
                  ? "bg-brand text-white px-3.5 py-1.5 rounded-full font-bold shadow-sm shadow-brand/20"
                  : "bg-white hover:bg-neutral-100 text-neutral-600 border border-neutral-200 px-3.5 py-1.5 rounded-full transition-colors"}
              >
                All Products • {all.length}
              </button>
              {categories.map(([cat, n]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={catFilter === cat
                    ? "bg-brand text-white px-3.5 py-1.5 rounded-full font-bold shadow-sm shadow-brand/20"
                    : "bg-white hover:bg-neutral-100 text-neutral-600 border border-neutral-200 px-3.5 py-1.5 rounded-full transition-colors"}
                >
                  {cat} ({n})
                </button>
              ))}
            </div>

            <div className="mt-4 bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <div className="min-w-[860px] w-full">
                  {/* header row */}
                  <div className="grid bg-white border-b-2 border-neutral-200" style={gridStyle}>
                    <div className="p-5 bg-neutral-50/80 border-r border-neutral-200 flex flex-col justify-end">
                      <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Specifications &amp; Features</span>
                      <p className="text-xs text-neutral-600 font-semibold mt-1">Comparing {items.length} Selected Model{items.length === 1 ? "" : "s"}</p>
                      <span className="text-[11px] text-brand font-medium flex items-center gap-1 mt-2">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
                        Differences highlighted in orange tint
                      </span>
                    </div>

                    {items.map((p) => (
                      <div key={p.slug} className="p-4 border-r border-neutral-200 relative flex flex-col justify-between bg-white hover:bg-neutral-50/40 transition-colors">
                        {items.length > 1 && bestRated?.slug === p.slug && (
                          <span className="absolute top-2 left-2 bg-neutral-900 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">Editor&apos;s Pick</span>
                        )}
                        {items.length > 1 && bestValue?.slug === p.slug && bestRated?.slug !== p.slug && (
                          <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">Best Value</span>
                        )}
                        <button
                          type="button"
                          title="Remove from comparison"
                          onClick={() => compare.remove(p.slug)}
                          className="absolute top-3 right-3 text-neutral-400 hover:text-red-500 p-1 rounded-full hover:bg-neutral-100 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
                        </button>
                        <div className="flex flex-col items-center text-center">
                          <Link href={`/product/${p.slug}`} className={`w-28 h-28 p-2 bg-gradient-to-br ${p.tile} rounded-xl border border-neutral-100 flex items-center justify-center mb-3`}>
                            <span className="text-6xl">{p.emoji}</span>
                          </Link>
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">{p.brand}</span>
                          <Link href={`/product/${p.slug}`} className="text-sm font-bold text-neutral-900 line-clamp-2 leading-snug hover:text-brand transition-colors">
                            {p.name}
                          </Link>
                          <div className="flex items-center gap-1.5 mt-2">
                            <div className="flex text-amber-400">
                              {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} filled={i <= Math.round(p.rating)} />
                              ))}
                            </div>
                            <span className="text-xs font-bold text-neutral-700">{p.rating.toFixed(1)}</span>
                            <span className="text-[11px] text-neutral-400">({p.reviews})</span>
                          </div>
                          <div className="mt-3 text-center">
                            <div className="flex items-center justify-center gap-2 flex-wrap">
                              <span className="text-lg font-black text-brand">{format(p.price)}</span>
                              {p.oldPrice && (
                                <>
                                  <span className="text-xs text-neutral-400 line-through">{format(p.oldPrice)}</span>
                                  <span className="bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded">-{discountPct(p)}%</span>
                                </>
                              )}
                            </div>
                            <span className="inline-block mt-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                              • In Stock (Dhaka Hub)
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-neutral-100 flex flex-col gap-2">
                          <button type="button" onClick={() => doAddCart(p.slug)} className="w-full bg-brand hover:bg-brand-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-md shadow-brand/20 flex items-center justify-center gap-1.5 transition-all">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
                            {cartAdded === p.slug ? "Added ✓" : "Add to Cart"}
                          </button>
                        </div>
                      </div>
                    ))}

                    {showAddSlot && (
                      <div className="p-5 bg-neutral-50/50 flex flex-col items-center justify-center text-center">
                        <button
                          type="button"
                          onClick={() => setPickerOpen((o) => !o)}
                          className="border-2 border-dashed border-neutral-300 rounded-2xl w-full h-full min-h-[260px] flex flex-col items-center justify-center p-4 hover:border-brand hover:bg-orange-50/50 transition-all cursor-pointer group"
                        >
                          <span className="w-12 h-12 rounded-full bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-neutral-400 group-hover:text-brand group-hover:border-brand transition-colors mb-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" /></svg>
                          </span>
                          <span className="text-sm font-bold text-neutral-700 group-hover:text-brand transition-colors">
                            Add {all.length + 1}{all.length + 1 === 2 ? "nd" : all.length + 1 === 3 ? "rd" : "th"} Device
                          </span>
                          <span className="text-[11px] text-neutral-400 mt-1 max-w-[140px]">Search &amp; compare any other gadget</span>
                          <span className="mt-3 text-[10px] font-semibold text-brand bg-white px-2.5 py-1 rounded-full border border-brand/20">
                            + Browse Catalog
                          </span>
                        </button>
                      </div>
                    )}
                  </div>

                  {pickerOpen && showAddSlot && (
                    <div className="border-b border-neutral-200 bg-neutral-50/70 p-4">
                      <input
                        value={pickerQ}
                        onChange={(e) => setPickerQ(e.target.value)}
                        placeholder="Search products to add…"
                        className="w-full max-w-md text-xs py-2 px-3 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-brand mb-3"
                      />
                      <div className="flex flex-wrap gap-2">
                        {pickerItems.map((p) => (
                          <button
                            key={p.slug}
                            type="button"
                            onClick={() => { compare.add(p.slug); setPickerOpen(false); setPickerQ(""); }}
                            className="flex items-center gap-2 bg-white border border-neutral-200 hover:border-brand rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition-colors"
                          >
                            <span className="text-lg">{p.emoji}</span> {p.name}
                            <span className="text-brand font-bold">{format(p.price)}</span>
                          </button>
                        ))}
                        {pickerItems.length === 0 && (
                          <p className="text-xs text-neutral-400">No more products match.</p>
                        )}
                      </div>
                    </div>
                  )}

                  <SectionHead title="Section A: Quick Verdict & Key Highlights" path="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <Row label="Best For" values={items.map((p) => p.features[0] ?? p.category)} />
                  <Row label="Overall Rating" bold winnerSlug={bestRated?.slug} values={items.map((p) => `${p.rating.toFixed(1)} / 5.0`)} />
                  <Row
                    label="Price-to-Value Ratio"
                    values={items.map((p) =>
                      bestValue?.slug === p.slug && items.length > 1
                        ? "Highest Bang for ৳ (Best Value)"
                        : p.price >= 10000
                          ? "Premium Tier"
                          : "Excellent (Balanced)"
                    )}
                  />
                  <Row label="TechPoints Earned" values={items.map((p) => `${Math.floor(p.price / 10)} points`)} />

                  <SectionHead title="Section B: Technical Specifications" path="M13 10V3L4 14h7v7l9-11h-7z" />
                  {specKeys.map((key) => (
                    <Row key={key} label={key} values={items.map((p) => specValue(p, key))} />
                  ))}

                  <SectionHead title="Section C: Key Features" path="M5 13l4 4L19 7" />
                  <Row label="Highlights" values={items.map((p) => p.features.join(" · "))} />

                  <SectionHead title="Section D: Official BD Warranty & Verification" path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  <Row label="Warranty" values={items.map((p) => specValue(p, "Warranty"))} />
                  <Row label="SKU" values={items.map((p) => PRODUCT_SKU[p.slug] ?? "—")} />
                  <Row label="Brand" values={items.map((p) => p.brand)} />
                  <Row label="Category" values={items.map((p) => p.category)} />

                  <SectionHead title="Section E: Delivery, COD & Fulfillment" path="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  <Row label="Delivery" values={items.map(() => "24–48h Dhaka · 48–72h Nationwide")} />
                  <Row label="Cash on Delivery" values={items.map(() => "Available ✓")} />
                  <Row label="EMI Starts From" values={items.map((p) => `${format(Math.max(1, Math.round(p.price / 6)))}/mo`)} />
                </div>
              </div>
            </div>
          </>
        )}

        {/* recommendation banner (design) */}
        <div className="mt-10 bg-gradient-to-r from-neutral-900 via-stone-900 to-[#b32b0e] rounded-2xl p-6 lg:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand/20 border border-brand/40 flex items-center justify-center flex-shrink-0 text-brand">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
            </div>
            <div>
              <h4 className="text-base lg:text-lg font-bold">Not sure which gadget fits your setup best?</h4>
              <p className="text-xs text-neutral-300 mt-1 max-w-xl leading-relaxed">
                Read our verified <strong className="text-white">Buying Guide 2026</strong> for matching the right
                gear, or chat live with our certified Tech Specialists to choose the right gear for your phone and laptop.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto justify-end">
            <Link href="/shop" className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-xl border border-white/15 transition-colors">
              Read Buying Guide
            </Link>
            <a href="https://wa.me/8801799649027" target="_blank" rel="noreferrer" className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition-colors">
              Ask a Tech Specialist
            </a>
          </div>
        </div>

        {/* trust strip (design) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["100% Authentic Products", "Official import seals & serials", "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"],
            ["Super Fast Dispatch", "Within 24-48 Hours across BD", "M13 10V3L4 14h7v7l9-11h-7z"],
            ["Secure Payments & COD", "bKash, Nagad, Cards & Cash", "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"],
            ["7 Days Easy Returns", "Hassle-free replacement promise", "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"],
          ].map(([title, sub, path]) => (
            <div key={title} className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d={path} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
              </div>
              <div>
                <h5 className="text-xs font-bold text-neutral-900">{title}</h5>
                <p className="text-[11px] text-neutral-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
