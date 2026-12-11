"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  discountPct,
  PRODUCT_HIGHLIGHTS,
  PRODUCT_SKU,
  PRODUCT_SOCIAL,
  PRODUCT_SPECS,
  PRODUCT_TITLES,
  PRODUCT_VARIANTS,
  type Product,
} from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";
import { useWishlist } from "@/lib/wishlist";
import { useCompare } from "@/lib/compare";

/* ---------- small icon helpers (design SVGs) ---------- */
const Star = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);
const Check = ({ className = "w-4 h-4 text-emerald-600" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
  </svg>
);

/* ---------- charger illustration (drawn exactly as the design mock) ---------- */
function ChargerArt({ mode }: { mode: number }) {
  if (mode === 1) {
    // 3 PORTS — zoomed ports panel
    return (
      <div className="w-72 max-w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl p-6 border-4 border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-black tracking-widest text-slate-400">UGREEN</span>
          <span className="text-[10px] font-mono bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">3 PORTS</span>
        </div>
        <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-700 flex flex-col gap-4">
          {[
            ["USB-C1 (65W)", "w-10 h-3 bg-brand"],
            ["USB-C2 (65W)", "w-10 h-3 bg-brand"],
            ["USB-A (22.5W)", "w-12 h-4 bg-purple-500"],
          ].map(([t, bar]) => (
            <div key={t} className="flex items-center justify-between text-[11px] font-mono text-slate-300 px-1">
              <span>{t}</span>
              <div className={`${bar} rounded`}></div>
            </div>
          ))}
        </div>
        <p className="text-center text-[11px] text-slate-400 mt-4">Smart Power Distribution</p>
      </div>
    );
  }
  if (mode === 2) {
    // FOLD PIN
    return (
      <div className="text-center">
        <div className="w-56 h-56 mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl border-4 border-slate-700 flex flex-col items-center justify-center gap-3">
          <div className="flex gap-3 items-end">
            <div className="w-3 h-14 bg-slate-300 rounded-t"></div>
            <div className="w-3 h-16 bg-slate-100 rounded-t"></div>
            <div className="w-3 h-14 bg-slate-300 rounded-t"></div>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-slate-800 px-2 py-0.5 rounded border border-emerald-500/30">UK 3-PIN</span>
        </div>
        <p className="mt-4 text-sm font-bold text-slate-700">Foldable Pins — Travel Ready</p>
        <p className="text-xs text-slate-500">Pins fold flat into the body, no scratches in your bag</p>
      </div>
    );
  }
  if (mode === 3) {
    // SCALE
    return (
      <div className="text-center">
        <div className="w-40 h-40 mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl border-4 border-slate-700 flex items-center justify-center">
          <span className="text-lg font-black text-slate-100 tracking-wider">Nexode</span>
        </div>
        <div className="mt-4 flex justify-center gap-2 text-[11px] font-mono">
          <span className="bg-slate-900 text-white px-2 py-1 rounded">65 × 65 × 32 mm</span>
          <span className="bg-slate-200 text-slate-700 px-2 py-1 rounded">145 grams</span>
        </div>
        <p className="text-xs text-slate-500 mt-2">Smaller than a palm — 50% smaller than the original 65W brick</p>
      </div>
    );
  }
  // FRONT — the design's main illustration
  return (
    <div className="w-64 h-64 max-w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl flex flex-col items-center justify-between p-6 border-4 border-slate-700 relative">
      <div className="w-full flex justify-between items-center">
        <span className="text-xs font-black tracking-widest text-slate-400">UGREEN</span>
        <span className="text-[10px] font-mono bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">GaN 65W</span>
      </div>
      <div className="text-center py-4">
        <div className="text-3xl font-black text-slate-100 tracking-wider">Nexode</div>
        <div className="text-[11px] text-slate-400 mt-1">Smart Fast Charging</div>
      </div>
      <div className="w-full bg-slate-950/80 rounded-xl p-2.5 border border-slate-700 flex flex-col gap-2">
        {[
          ["USB-C1 (65W)", "w-5 h-1.5 bg-brand"],
          ["USB-C2 (65W)", "w-5 h-1.5 bg-brand"],
          ["USB-A (22.5W)", "w-6 h-2 bg-purple-500"],
        ].map(([t, bar]) => (
          <div key={t} className="flex items-center justify-between text-[9px] font-mono text-slate-400 px-1">
            <span>{t}</span>
            <div className={`${bar} rounded`}></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- gallery (design: left thumb strip + square preview + action row) ---------- */
function Gallery({ product }: { product: Product }) {
  const isCharger = product.slug === "ugreen-65w-gan-fast-charger";
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [shared, setShared] = useState(false);
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);
  const compare = useCompare();
  const router = useRouter();
  const specs = PRODUCT_SPECS[product.slug] ?? [];

  const labels = isCharger
    ? ["FRONT", "3 PORTS", "FOLD PIN", "SCALE"]
    : ["FRONT", "SPECS", "FEATURES", "IN BOX"];

  const mainView = isCharger ? (
    <ChargerArt mode={active} />
  ) : active === 1 ? (
    <div className="w-64 max-w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl p-6 border-4 border-slate-700">
      <div className="flex justify-between items-center">
        <span className="text-xs font-black tracking-widest text-slate-400 uppercase">{product.brand}</span>
        <span className="text-[10px] font-mono bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">{specs[0]?.[1] ?? product.category}</span>
      </div>
      <div className="text-center py-5">
        <div className="text-xl font-black text-slate-100 leading-snug">{product.name}</div>
        <div className="text-[11px] text-slate-400 mt-1">Official · With Warranty</div>
      </div>
      <div className="bg-slate-950/80 rounded-xl p-2.5 border border-slate-700 flex flex-col gap-2">
        {specs.slice(0, 3).map(([k, v]) => (
          <div key={k} className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1 gap-2">
            <span className="truncate">{k}</span>
            <span className="text-slate-200 font-bold text-right">{v}</span>
          </div>
        ))}
      </div>
    </div>
  ) : active === 2 ? (
    <div className="w-64 max-w-full bg-white rounded-3xl shadow-xl border border-slate-200 p-6">
      <span className="text-5xl block text-center">{product.emoji}</span>
      <p className="mt-3 text-center text-xs font-black tracking-widest text-slate-500 uppercase">Key Features</p>
      <ul className="mt-3 space-y-2">
        {product.features.slice(0, 4).map((f) => (
          <li key={f} className="text-xs font-semibold text-slate-700 flex gap-1.5">
            <span className="text-emerald-500">✓</span> {f}
          </li>
        ))}
      </ul>
    </div>
  ) : active === 3 ? (
    <div className="text-center">
      <span className="text-[7rem] leading-none block">{product.emoji}</span>
      <p className="mt-3 text-sm font-bold text-slate-700">1 × {product.name}</p>
      <p className="text-xs text-slate-500 mt-1">User manual · Warranty card</p>
      <span className="inline-block mt-3 bg-slate-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded">Official Warranty</span>
    </div>
  ) : (
    <div className="text-center">
      <span className="text-[9rem] leading-none block">{product.emoji}</span>
      <p className="mt-3 text-xs font-black tracking-widest text-slate-500 uppercase">{product.brand}</p>
    </div>
  );

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    } catch { /* noop */ }
  };

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-4">
      <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto sm:w-20 flex-shrink-0">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg p-1 bg-slate-50 flex items-center justify-center focus:outline-none transition flex-shrink-0 ${
              active === i ? "border-2 border-brand" : "border border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className={`w-full h-full rounded-md flex items-center justify-center text-white text-[10px] font-mono tracking-tighter ${
              i === 0 ? "bg-slate-900" : i === 1 ? "bg-slate-800" : i === 2 ? "bg-slate-700" : "bg-slate-600"
            }`}>
              {i === 0 && !isCharger ? <span className="text-2xl">{product.emoji}</span> : label}
            </div>
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="relative w-full aspect-square bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center p-6 group overflow-hidden">
          <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 items-start">
            <span className="bg-brand text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm">-{discountPct(product)}% OFF</span>
            <span className="bg-slate-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">Official Warranty</span>
            <span className="bg-blue-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">
              {isCharger ? "GaN III Tech" : (product.tags?.[0] ?? product.category)}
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
          <div className={`transform transition duration-500 group-hover:scale-105 ${zoomed ? "scale-150" : ""}`}>
            {mainView}
          </div>
        </div>

        <div className="flex items-center justify-around py-3 mt-2 border-t border-slate-100 text-xs font-semibold text-slate-600">
          <button type="button" onClick={() => toggle(product.slug)} className={`flex items-center gap-1.5 transition ${saved ? "text-rose-500" : "hover:text-brand"}`}>
            <svg className="w-4 h-4" fill={saved ? "#f43f5e" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            {saved ? "Saved to Wishlist" : "Add to Wishlist"}
          </button>
          <span className="text-slate-300">|</span>
          <button type="button" onClick={() => { compare.add(product.slug); router.push("/compare"); }} className="flex items-center gap-1.5 hover:text-brand transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Compare
          </button>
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
  );
}

/* ---------- details pane (design right column) ---------- */
function DetailsPane({ product }: { product: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const { format } = useCurrency();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [area, setArea] = useState("");
  const [areaResult, setAreaResult] = useState<string | null>(null);
  const [variantSel, setVariantSel] = useState<Record<string, string>>({});

  const isCharger = product.slug === "ugreen-65w-gan-fast-charger";
  const specs = PRODUCT_SPECS[product.slug] ?? [];
  const warranty = specs.find(([k]) => k.toLowerCase().includes("warranty"))?.[1];
  const social = PRODUCT_SOCIAL[product.slug];
  const highlights =
    PRODUCT_HIGHLIGHTS[product.slug] ??
    product.features.map((f) => [f, ""] as [string, string]);
  const variants = PRODUCT_VARIANTS[product.slug] ?? [];
  const points = Math.floor(product.price / 10);
  const emi = Math.max(1, Math.round(product.price / 6));

  const doAdd = () => {
    add(product.slug, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };
  const buyNow = () => {
    add(product.slug, qty);
    router.push("/checkout");
  };
  const checkArea = () => {
    if (!area.trim()) return;
    const inDhaka = /dhaka|ঢাকা/i.test(area);
    setAreaResult(
      inDhaka
        ? `Delivery to ${area}: Standard 24–48h · ${format(60)} (FREE on orders over ${format(5000)}) · Express same-day available`
        : `Delivery to ${area}: 48–72h nationwide · ${format(60)} (FREE on orders over ${format(5000)})`
    );
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Link href={`/shop?brand=${encodeURIComponent(product.brand)}`} className="text-xs font-bold uppercase tracking-wider text-brand hover:underline">
            {product.brand} Official Store
          </Link>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            <svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
              <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd" />
            </svg>
            Authentic Reseller Partner
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2 leading-tight">
          {PRODUCT_TITLES[product.slug] ?? product.name}
        </h1>

        <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-600 pb-3 border-b border-slate-100">
          <div className="flex items-center text-amber-500">
            <div className="flex">
              <Star /><Star /><Star /><Star /><Star />
            </div>
            <span className="ml-1.5 font-bold text-slate-800 text-sm">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-slate-300">•</span>
          <a className="text-brand font-medium hover:underline" href="#reviews">{product.reviews} Verified Ratings</a>
          {social && (
            <>
              <span className="text-slate-300">•</span>
              <span>{social.questions} Answered Questions</span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-700 font-semibold">{social.sold} Sold</span>
            </>
          )}
        </div>

        <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="text-3xl sm:text-4xl font-black text-slate-900">{format(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-slate-400 line-through">{format(product.oldPrice)}</span>
            )}
            {product.oldPrice && (
              <span className="bg-brand/10 text-brand text-xs font-bold px-2.5 py-1 rounded">
                Save {format(product.oldPrice - product.price)} ({discountPct(product)}% Off)
              </span>
            )}
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs font-medium text-amber-700">
            <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
            </svg>
            <span>Earn <strong>{points} NextZen TechPoints</strong> on this purchase (approx. {format(points)} store value).</span>
          </div>
        </div>

        <ul className="mt-4 space-y-2 text-xs text-slate-600">
          {highlights.map(([bold, rest]) => (
            <li key={bold} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>{bold}</strong>{rest}</span>
            </li>
          ))}
        </ul>

        {variants.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100 space-y-4">
            {variants.map((group) => {
              const sel = variantSel[group.label] ?? group.options[0].label;
              return (
                <div key={group.label}>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {group.label}:{" "}
                    <span className="text-slate-900 font-bold">
                      {group.label === "Color" && sel === group.options[0].label
                        ? group.selected
                        : group.label === "Plug Variant" && sel === group.options[0].label
                          ? group.selected
                          : sel}
                    </span>
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    {group.options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setVariantSel((v) => ({ ...v, [group.label]: opt.label }))}
                        className={`px-3 py-1.5 rounded-md text-xs flex items-center gap-2 bg-white ${
                          sel === opt.label
                            ? "border-2 border-brand font-bold text-slate-900"
                            : "border border-slate-200 font-medium text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {opt.dot && <span className={`w-3.5 h-3.5 rounded-full ${opt.dot} border border-slate-300`}></span>}
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden h-12">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 transition text-base font-bold">-</button>
              <input className="w-12 text-center text-sm font-bold text-slate-800 border-none p-0" readOnly type="text" value={qty} />
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(5, q + 1))} className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 transition text-base font-bold">+</button>
            </div>
            <button type="button" onClick={doAdd} className="flex-1 bg-brand hover:bg-brand-600 text-white font-bold h-12 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 text-sm shadow-sm hover:shadow-md">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              {added ? "Added ✓" : "Add to Cart"}
            </button>
            <button type="button" onClick={buyNow} className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 px-8 rounded-lg transition duration-200 text-sm shadow-sm hover:shadow-md">
              Buy Now
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 pt-1 gap-2">
            <span>⚡ Maximum limit: 5 units per verified account.</span>
            <span className="text-slate-700 font-semibold">EMI starts from <strong>{format(emi)}/mo</strong> on 12+ leading banks</span>
          </div>
        </div>

        <div className="mt-6 p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                className="w-full text-xs py-2 px-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-brand"
                placeholder="Enter Delivery Area (e.g. Gulshan-2, Dhaka)"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && checkArea()}
              />
            </div>
            <button type="button" onClick={checkArea} className="bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition">
              Check
            </button>
          </div>
          {areaResult && <p className="text-[11px] font-semibold text-emerald-700">{areaResult}</p>}
          <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
            <div className="flex items-center gap-1.5 text-slate-700">
              <Check className="w-3.5 h-3.5 text-brand" />
              <span>Standard Delivery (24-48h, {format(60)})</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <svg className="w-3.5 h-3.5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
              <span>Express Same-Day Dhaka Available</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
              <span>{warranty ?? "Official Brand Warranty"}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
              <span>7 Days Easy Return Policy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- bundle (design layout, real catalog items) ---------- */
function Bundle({ product, candidates }: { product: Product; candidates: Product[] }) {
  const { add } = useCart();
  const { format } = useCurrency();
  const [added, setAdded] = useState(false);
  const items = [product, ...candidates.slice(0, 2)];
  const sum = items.reduce((a, p) => a + p.price, 0);
  const SAVE = 550;
  const addAll = () => {
    items.forEach((p) => add(p.slug, 1));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };
  if (items.length < 3) return null;
  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-brand"></span>
          Frequently Bought Together
        </h2>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          Save {format(SAVE)} on combo
        </span>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-6 justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {items.map((p, i) => (
            <div key={p.slug} className="flex items-center gap-3">
              {i > 0 && <span className="text-slate-400 font-bold text-lg">+</span>}
              <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <div className={`w-12 h-12 rounded flex items-center justify-center text-xl bg-gradient-to-br ${p.tile}`}>
                  {p.emoji}
                </div>
                <div className="text-xs">
                  <span className="font-bold text-slate-900 block truncate max-w-[140px]">{p.name}</span>
                  <span className="text-brand font-bold">{format(p.price)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 border-t lg:border-t-0 lg:border-l border-slate-200 pt-3 lg:pt-0 lg:pl-6 w-full lg:w-auto justify-between">
          <div>
            <div className="text-xs text-slate-500">Combo Total (3 items):</div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-slate-900">{format(sum - SAVE)}</span>
              <span className="text-xs text-slate-400 line-through">{format(sum)}</span>
            </div>
          </div>
          <button type="button" onClick={addAll} className="bg-slate-900 hover:bg-brand text-white text-xs font-bold px-5 py-2.5 rounded-lg transition duration-200 shadow-sm flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
            {added ? "Added ✓" : "Add All 3 to Cart"}
          </button>
        </div>
      </div>
      <p className="text-[11px] text-slate-400 mt-3">Combo saving of {format(SAVE)} is applied as a discount note on your order.</p>
    </section>
  );
}

/* ---------- tabs (design: 5 tabs) ---------- */
function Tabs({ product }: { product: Product }) {
  const isCharger = product.slug === "ugreen-65w-gan-fast-charger";
  const specs = PRODUCT_SPECS[product.slug] ?? [];
  const social = PRODUCT_SOCIAL[product.slug];
  const [tab, setTab] = useState(0);
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState(false);
  const tabBtn = (i: number, label: string) => (
    <button
      key={label}
      type="button"
      onClick={() => setTab(i)}
      className={`px-6 py-3.5 text-xs whitespace-nowrap ${
        tab === i
          ? "font-bold text-brand border-b-2 border-brand bg-white"
          : "font-medium text-slate-600 hover:text-slate-900"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="reviews" className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex border-b border-slate-200 bg-slate-50/70 overflow-x-auto">
        {tabBtn(0, "Description & Overview")}
        {tabBtn(1, "Technical Specifications")}
        {tabBtn(2, `Customer Reviews (${product.reviews})`)}
        {tabBtn(3, "Shipping & Warranty Policy")}
        {tabBtn(4, `Q&A (${social?.questions ?? 0})`)}
      </div>

      <div className="p-6 space-y-6">
        {tab === 0 && (
          <>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                {isCharger ? "Powerful. Compact. Future Ready." : product.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
                {isCharger
                  ? "The UGREEN Nexode 65W GaN Fast Charger is engineered to be your quintessential single charging solution. Powered by next-generation Gallium Nitride (GaN III) semiconductors, it packs an astonishing 65 Watts of high-velocity output into an ultra-portable housing smaller than the palm of your hand. Whether powering power-hungry laptops like the Apple MacBook Pro or quickly topping up an iPhone, Samsung Galaxy, or tablet simultaneously, this adapter delivers optimized, safe, and balanced power with industry-leading thermal efficiency."
                  : product.description}
              </p>
            </div>

            {isCharger && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Intelligent Power Distribution Matrix</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border border-slate-200 rounded-lg overflow-hidden">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-2.5">Port Configuration</th>
                        <th className="p-2.5">USB-C1 Output</th>
                        <th className="p-2.5">USB-C2 Output</th>
                        <th className="p-2.5">USB-A Output</th>
                        <th className="p-2.5">Total Wattage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-600">
                      <tr><td className="p-2.5 font-semibold text-slate-800">Single Port Used</td><td className="p-2.5 text-brand font-bold">65W Max</td><td className="p-2.5 text-brand font-bold">65W Max</td><td className="p-2.5 text-brand font-bold">22.5W Max</td><td className="p-2.5 font-mono">65W Max</td></tr>
                      <tr><td className="p-2.5 font-semibold text-slate-800">Dual Port (C1 + C2)</td><td className="p-2.5">45W PD</td><td className="p-2.5">20W PD</td><td className="p-2.5 text-slate-400">—</td><td className="p-2.5 font-mono">65W Max</td></tr>
                      <tr><td className="p-2.5 font-semibold text-slate-800">Dual Port (C1 + A)</td><td className="p-2.5">45W PD</td><td className="p-2.5 text-slate-400">—</td><td className="p-2.5">18W QC</td><td className="p-2.5 font-mono">63W Max</td></tr>
                      <tr><td className="p-2.5 font-semibold text-slate-800">Triple Port (C1 + C2 + A)</td><td className="p-2.5">45W PD</td><td className="p-2.5">8.5W Shared</td><td className="p-2.5">8.5W Shared</td><td className="p-2.5 font-mono">62W Max</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50 space-y-2">
                <h4 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1.5">Hardware Specifications</h4>
                <div className="grid grid-cols-2 gap-y-1.5 text-xs">
                  {(isCharger
                    ? [
                        ["Model:", "CD244 Nexode GaN"],
                        ["Input Voltage:", "100-240V ~ 50/60Hz 1.8A Max"],
                        ["Dimensions:", "65 x 65 x 32 mm"],
                        ["Weight:", "145 grams"],
                        ["Certifications:", "CE, FCC, RoHS, PSE"],
                      ]
                    : specs.slice(0, 5).map(([k, v]) => [`${k}:`, v] as [string, string])
                  ).map(([k, v]) => (
                    <div key={k} className="contents">
                      <span className="text-slate-500">{k}</span>
                      <span className="font-medium text-slate-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50 space-y-2">
                <h4 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1.5">Compatibility Profile</h4>
                {isCharger ? (
                  <ul className="text-xs text-slate-600 space-y-1">
                    <li><strong>Laptops:</strong> MacBook Air M1/M2/M3, MacBook Pro 13/14", Dell XPS 13, ThinkPad X1 Carbon.</li>
                    <li><strong>Smartphones:</strong> iPhone 16/15/14 series, Samsung Galaxy S24 Ultra / S23 / Fold, Pixel 8 Pro.</li>
                    <li><strong>Tablets &amp; Consoles:</strong> iPad Pro/Air, Nintendo Switch, Steam Deck, ROG Ally.</li>
                    <li><strong>Protocols:</strong> PD 3.0 / 2.0, QC 4.0+ / 3.0 / 2.0, PPS, AFC, FCP, SCP 22.5W.</li>
                  </ul>
                ) : (
                  <ul className="text-xs text-slate-600 space-y-1">
                    {product.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}

        {tab === 1 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
              <tbody>
                {specs.map(([k, v], i) => (
                  <tr key={k} className={i % 2 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-2.5 px-4 font-semibold text-slate-700 w-56 border-r border-slate-200">{k}</td>
                    <td className="py-2.5 px-4 text-slate-600">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 2 && (
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            <div className="text-center">
              <p className="text-5xl font-black text-slate-900">{product.rating.toFixed(1)}</p>
              <div className="flex text-amber-500 justify-center mt-2"><Star /><Star /><Star /><Star /><Star /></div>
              <p className="text-xs text-slate-500 mt-2">{product.reviews} verified ratings</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
              This product is rated <strong>{product.rating.toFixed(1)} out of 5</strong> by {product.reviews} verified
              buyers. Written reviews from customers who purchased this item will appear here. Bought this product?
              Your feedback helps other shoppers in Bangladesh choose the right gear.
            </p>
          </div>
        )}

        {tab === 3 && (
          <div className="text-xs text-slate-600 leading-relaxed space-y-3 max-w-4xl">
            <p><strong className="text-slate-800">Shipping:</strong> Orders inside Dhaka are delivered within 24–48 hours; nationwide delivery takes 48–72 hours. Delivery charge is ৳60, and shipping is FREE on orders of ৳5,000 or more.</p>
            <p><strong className="text-slate-800">Warranty:</strong> This product carries official brand warranty (see the specifications tab for the exact period). Keep your invoice and warranty card to claim service from any authorized service point.</p>
            <p><strong className="text-slate-800">Returns:</strong> Unused items in original packaging can be returned within 7 days of delivery. See our <Link href="/returns" className="text-brand hover:underline">Return Policy</Link> and <Link href="/shipping" className="text-brand hover:underline">Shipping page</Link> for details.</p>
          </div>
        )}

        {tab === 4 && (
          <div className="max-w-2xl">
            <p className="text-xs text-slate-600 mb-3">Have a question about this product? Ask below — our team answers within a few hours.</p>
            <div className="flex gap-2">
              <input
                className="flex-1 text-xs py-2.5 px-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-brand"
                placeholder="Type your question…"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button
                type="button"
                onClick={() => question.trim() && setAsked(true)}
                className="bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:bg-slate-700 transition"
              >
                Ask
              </button>
            </div>
            {asked && <p className="text-[11px] font-semibold text-emerald-700 mt-2">✓ Question received! We will answer shortly.</p>}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- related (design cards, real products, arrow paging) ---------- */
function Related({ items }: { items: Product[] }) {
  const { add } = useCart();
  const { format } = useCurrency();
  const [offset, setOffset] = useState(0);
  const page = items.slice(offset, offset + 5);
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">You May Also Like</h2>
          <p className="text-xs text-slate-500">Complementary gear frequently picked by our verified customers</p>
        </div>
        <div className="flex items-center space-x-1.5">
          <button type="button" aria-label="Previous" onClick={() => setOffset((o) => Math.max(0, o - 1))} className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
          </button>
          <button type="button" aria-label="Next" onClick={() => setOffset((o) => Math.min(Math.max(0, items.length - 5), o + 1))} className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {page.map((p) => (
          <div key={p.slug} className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col justify-between hover:shadow-md transition group">
            <Link href={`/product/${p.slug}`}>
              <div className={`w-full aspect-square bg-gradient-to-br ${p.tile} rounded-lg flex items-center justify-center p-3 relative mb-2`}>
                {p.oldPrice && <span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-{discountPct(p)}%</span>}
                <span className="text-6xl">{p.emoji}</span>
              </div>
              <span className="text-[10px] font-semibold text-brand block uppercase">{p.brand}</span>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-brand line-clamp-2 transition mt-0.5">{p.name}</h3>
              <div className="flex items-center text-amber-500 text-[10px] mt-1">
                ★★★★★ <span className="text-slate-400 ml-1">({p.reviews})</span>
              </div>
            </Link>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="font-black text-xs sm:text-sm text-slate-900">{format(p.price)}</span>
              <button type="button" aria-label={`Add ${p.name} to cart`} onClick={() => add(p.slug, 1)} className="p-1.5 bg-slate-100 hover:bg-brand hover:text-white rounded-md text-slate-700 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- trust bar (exact design port) ---------- */
function TrustBar() {
  const items = [
    {
      title: "100% Authentic Products",
      sub: "Sourced directly from authorized tech brands",
      path: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    },
    {
      title: "Fast Nationwide Delivery",
      sub: "Within 24 hours in Dhaka, 48-72 hours countrywide",
      path: "M13 10V3L4 14h7v7l9-11h-7z",
    },
    {
      title: "Secure Payments & COD",
      sub: "bKash, Nagad, Cards & Cash on Delivery",
      path: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    },
    {
      title: "24/7 Dedicated Support",
      sub: "Expert tech advisory & quick replacement care",
      path: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
    },
  ];
  return (
    <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d={it.path} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">{it.title}</h4>
              <p className="text-[11px] text-slate-500">{it.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- page assembly (design main content area) ---------- */
export default function ProductDesign({
  product,
  related,
  bundleCandidates,
}: {
  product: Product;
  related: Product[];
  bundleCandidates: Product[];
}) {
  return (
    <main className="flex-1 max-w-[1360px] mx-auto w-full px-4 py-5 space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <nav className="flex items-center space-x-2 text-slate-500 font-medium">
          <Link className="hover:text-brand transition" href="/">Home</Link>
          <span>/</span>
          <Link className="hover:text-brand transition" href="/shop">Shop</Link>
          <span>/</span>
          <Link className="hover:text-brand transition" href={`/shop?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold truncate max-w-xs md:max-w-md">{product.name}</span>
        </nav>
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 font-semibold rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            In Stock - Ready to Ship
          </span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-500 font-mono">SKU: {PRODUCT_SKU[product.slug] ?? "—"}</span>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-4 lg:p-6 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6">
            <Gallery product={product} />
          </div>
          <div className="lg:col-span-6">
            <DetailsPane product={product} />
          </div>
        </div>
      </section>

      <Bundle product={product} candidates={bundleCandidates} />
      <Tabs product={product} />
      <Related items={related} />
      <TrustBar />
    </main>
  );
}
