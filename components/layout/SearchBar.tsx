"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@/lib/store-data";
import { useRouter } from "next/navigation";
import {CATEGORIES, CATEGORY_EMOJI} from "@/lib/products";
import { useCurrency } from "@/lib/currency";
import { useLanguage } from "@/lib/language";

export default function SearchBar() {
  const PRODUCTS = useProducts();
  const router = useRouter();
  const { t } = useLanguage();
  const { format } = useCurrency();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [catOpen, setCatOpen] = useState(false);
  const [sugOpen, setSugOpen] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => {
      if (category && p.category !== category) return false;
      const haystack =
        `${p.name} ${p.brand} ${p.category} ${p.features.join(" ")}`.toLowerCase();
      return tokens.every((tk) => haystack.includes(tk));
    }).slice(0, 6);
  }, [query, category]);

  const goShop = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category) params.set("category", category);
    const qs = params.toString();
    setSugOpen(false);
    setCatOpen(false);
    router.push(qs ? `/shop?${qs}` : "/shop");
  };

  const pickCategory = (c: string) => {
    setCategory(c);
    setCatOpen(false);
    setSugOpen(false);
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (c) params.set("category", c);
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    goShop();
  };

  const showPanel = sugOpen && query.trim().length > 0;

  return (
    <div className="flex-1 max-w-2xl relative">
      {showPanel && (
        <div
          className="fixed inset-0 z-40 cursor-default"
          onClick={() => setSugOpen(false)}
        />
      )}
      <form className="relative flex items-center z-50" onSubmit={submit}>
        <div className="relative inline-block text-left shrink-0">
          <button
            className="h-12 px-3.5 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-xs font-semibold text-ink-secondary hover:bg-gray-100 flex items-center gap-1.5 focus:outline-none"
            type="button"
            onClick={() => setCatOpen((o) => !o)}
          >
            <span>{category || t("allCategories")}</span>
            <svg
              className="w-3.5 h-3.5 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M19 9l-7 7-7-7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
          </button>
          {catOpen && (
            <div className="absolute left-0 top-full mt-1 w-52 bg-white border border-gray-200 rounded-xl shadow-card-hover z-50 py-1.5 text-left">
              <button
                type="button"
                className="w-full px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-brand-light hover:text-brand flex items-center gap-2"
                onClick={() => pickCategory("")}
              >
                🛒 {t("allCategories")}
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="w-full px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-brand-light hover:text-brand flex items-center gap-2"
                  onClick={() => pickCategory(c)}
                >
                  {CATEGORY_EMOJI[c] ?? "📦"} {c}
                </button>
              ))}
            </div>
          )}
        </div>

        <input
          className="w-full h-12 pl-4 pr-14 text-sm bg-white border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none placeholder-gray-400 font-normal"
          placeholder={t("searchPlaceholder")}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSugOpen(true);
          }}
          onFocus={() => setSugOpen(true)}
        />
        <button
          className="absolute right-1 top-1 bottom-1 px-5 bg-brand hover:bg-brand-hover text-white rounded-lg flex items-center justify-center transition-colors shadow-sm"
          type="submit"
          aria-label="Search"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <path
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </button>
      </form>

      {showPanel && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-card-hover z-50 overflow-hidden">
          {suggestions.length === 0 ? (
            <p className="px-4 py-3 text-xs text-ink-muted">
              কোনো product পাওয়া যায়নি — Enter চাপলে Shop-এ খুঁজে দেখতে পারো।
            </p>
          ) : (
            suggestions.map((p) => (
              <button
                key={p.slug}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-brand-light text-left"
                onClick={() => {
                  setSugOpen(false);
                  router.push(`/product/${p.slug}`);
                }}
              >
                <span
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${p.tile} flex items-center justify-center text-xl shrink-0`}
                >
                  {p.emoji}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs font-bold text-ink-primary truncate">
                    {p.name}
                  </span>
                  <span className="block text-[11px] text-ink-muted">
                    {p.brand} • {p.category}
                  </span>
                </span>
                <span className="text-xs font-bold text-brand shrink-0">
                  {format(p.price)}
                </span>
              </button>
            ))
          )}
          <button
            className="w-full px-4 py-2.5 text-xs font-bold text-brand bg-brand-light/60 hover:bg-brand-light text-left border-t border-gray-100"
            onClick={goShop}
          >
            Shop-এ সব result দেখুন →
          </button>
        </div>
      )}
    </div>
  );
}
