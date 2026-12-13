"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BRANDS, CATEGORIES } from "@/lib/products";
import { useProducts } from "@/lib/store-data";

const RATING_OPTIONS = [4.8, 4.5, 4.0];

export default function FilterSidebar() {
  const PRODUCTS = useProducts();
  const brandCount = (b: string) => PRODUCTS.filter((p) => p.brand === b).length;
  const ratingCount = (min: number) => PRODUCTS.filter((p) => p.rating >= min).length;
  const flashCount = PRODUCTS.filter((p) => p.flash).length;
  const categoryCount = (c: string) => PRODUCTS.filter((p) => p.category === c).length;
  const params = useSearchParams();
  const router = useRouter();

  const category = params.get("category");
  const brand = params.get("brand");
  const filter = params.get("filter");
  const min = params.get("min");
  const max = params.get("max");
  const rating = params.get("rating");

  const [minInput, setMinInput] = useState(min ?? "");
  const [maxInput, setMaxInput] = useState(max ?? "");
  useEffect(() => {
    setMinInput(min ?? "");
    setMaxInput(max ?? "");
  }, [min, max]);

  const push = (updates: Record<string, string | null>) => {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (v === null) sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  };

  const chips: { label: string; clear: () => void }[] = [];
  if (category)
    chips.push({ label: category, clear: () => push({ category: null }) });
  if (brand) chips.push({ label: brand, clear: () => push({ brand: null }) });
  if (filter === "flash")
    chips.push({ label: "Flash Deals", clear: () => push({ filter: null }) });
  if (filter === "new")
    chips.push({ label: "New Arrivals", clear: () => push({ filter: null }) });
  if (min || max)
    chips.push({
      label: `৳${min ?? "0"} – ৳${max ?? "∞"}`,
      clear: () => push({ min: null, max: null }),
    });
  if (rating)
    chips.push({
      label: `${rating}★ & above`,
      clear: () => push({ rating: null }),
    });

  const selectedBrands = brand ? 1 : 0;

  return (
    <aside
      className="lg:col-span-1 bg-white border border-neutral-border rounded-xl p-5 shadow-xs space-y-6"
      data-purpose="shop-filters-sidebar"
    >
      {chips.length > 0 && (
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-neutral-border">
            <span className="text-xs font-bold text-neutral-dark uppercase tracking-wider">
              Filters Applied
            </span>
            <button
              className="text-xs text-brand hover:underline font-semibold"
              onClick={() => router.push("/shop")}
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-3">
            {chips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-brand-soft text-brand font-medium border border-brand/20"
              >
                {chip.label}
                <button
                  className="hover:text-brand-dark"
                  onClick={chip.clear}
                  aria-label={`Remove filter ${chip.label}`}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-3 flex items-center justify-between">
          Categories
          <svg
            className="w-3.5 h-3.5 text-neutral-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M5 15l7-7 7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            ></path>
          </svg>
        </h2>
        <ul className="space-y-1.5 text-xs text-neutral-body">
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <li key={c}>
                <button
                  className={`w-full flex justify-between items-center py-1 hover:text-brand ${
                    active
                      ? "font-semibold text-brand bg-brand-soft/50 px-2 rounded-md"
                      : ""
                  }`}
                  onClick={() => push({ category: active ? null : c })}
                >
                  <span>{c}</span>
                  {active ? (
                    <span className="bg-brand text-white text-[10px] px-1.5 py-0.5 rounded-full">
                      {categoryCount(c)}
                    </span>
                  ) : (
                    <span className="text-neutral-muted text-[11px]">
                      {categoryCount(c)}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-4 border-t border-neutral-border">
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-3">
          Price Range (৳)
        </h2>
        <div className="flex items-center gap-2 mt-3 text-xs">
          <div className="flex-1 border border-neutral-border rounded-md px-2 py-1.5 bg-gray-50 flex items-center">
            <span className="text-neutral-muted mr-1">৳</span>
            <input
              className="w-full bg-transparent border-0 p-0 text-xs font-semibold focus:ring-0"
              type="number"
              min={0}
              placeholder="Min"
              value={minInput}
              onChange={(e) => setMinInput(e.target.value)}
            />
          </div>
          <span className="text-neutral-muted font-bold">-</span>
          <div className="flex-1 border border-neutral-border rounded-md px-2 py-1.5 bg-gray-50 flex items-center">
            <span className="text-neutral-muted mr-1">৳</span>
            <input
              className="w-full bg-transparent border-0 p-0 text-xs font-semibold focus:ring-0"
              type="number"
              min={0}
              placeholder="Max"
              value={maxInput}
              onChange={(e) => setMaxInput(e.target.value)}
            />
          </div>
          <button
            className="px-2.5 py-1.5 bg-brand text-white text-xs font-semibold rounded-md hover:bg-brand-dark transition-colors"
            onClick={() =>
              push({ min: minInput || null, max: maxInput || null })
            }
          >
            Go
          </button>
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark">
            Brand
          </h2>
          <span className="text-[11px] text-neutral-muted">
            Selected ({selectedBrands})
          </span>
        </div>
        <div className="space-y-2 max-h-44 overflow-y-auto custom-scrollbar pr-1 text-xs">
          {BRANDS.map((b) => {
            const active = brand === b;
            return (
              <button
                key={b}
                className="w-full flex items-center justify-between cursor-pointer group"
                onClick={() => push({ brand: active ? null : b })}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] text-white ${
                      active
                        ? "bg-brand border-brand"
                        : "border-neutral-border bg-white"
                    }`}
                  >
                    {active ? "✓" : ""}
                  </span>
                  <span
                    className={`group-hover:text-brand ${
                      active
                        ? "font-semibold text-neutral-dark"
                        : "text-neutral-body"
                    }`}
                  >
                    {b}
                  </span>
                </span>
                <span className="text-neutral-muted text-[11px]">
                  {brandCount(b)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-border">
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-2.5">
          Customer Rating
        </h2>
        <div className="space-y-1.5 text-xs">
          {RATING_OPTIONS.map((r) => {
            const active = rating === String(r);
            return (
              <button
                key={r}
                className="w-full flex items-center justify-between cursor-pointer group"
                onClick={() => push({ rating: active ? null : String(r) })}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] text-white ${
                      active
                        ? "bg-brand border-brand"
                        : "border-neutral-border bg-white"
                    }`}
                  >
                    {active ? "✓" : ""}
                  </span>
                  <span className="flex text-amber-400">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </span>
                  <span className="text-neutral-body text-xs">
                    {r.toFixed(1)} &amp; above
                  </span>
                </span>
                <span className="text-neutral-muted text-[11px]">
                  {ratingCount(r)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-border">
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-2.5">
          Discounts &amp; Promotions
        </h2>
        <div className="space-y-1.5 text-xs">
          <button
            className="w-full flex items-center gap-2 cursor-pointer"
            onClick={() =>
              push({ filter: filter === "flash" ? null : "flash" })
            }
          >
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] text-white ${
                filter === "flash"
                  ? "bg-brand border-brand"
                  : "border-neutral-border bg-white"
              }`}
            >
              {filter === "flash" ? "✓" : ""}
            </span>
            <span className="text-neutral-body">Flash Deals</span>
            <span className="text-neutral-muted text-[11px] ml-auto">
              {flashCount}
            </span>
          </button>
          <button
            className="w-full flex items-center gap-2 cursor-pointer"
            onClick={() => push({ filter: filter === "new" ? null : "new" })}
          >
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] text-white ${
                filter === "new"
                  ? "bg-brand border-brand"
                  : "border-neutral-border bg-white"
              }`}
            >
              {filter === "new" ? "✓" : ""}
            </span>
            <span className="text-neutral-body">New Arrivals</span>
            <span className="text-neutral-muted text-[11px] ml-auto">
              {PRODUCTS.filter((p) => p.tags.includes("new")).length}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
