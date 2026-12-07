"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, CATEGORY_EMOJI } from "@/lib/products";
import { useLanguage } from "@/lib/language";

export default function SearchBar() {
  const router = useRouter();
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category) params.set("cat", category);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  return (
    <div className="flex-1 max-w-2xl">
      <form className="relative flex items-center" onSubmit={submit}>
        <div className="relative inline-block text-left shrink-0">
          <button
            className="h-12 px-3.5 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-xs font-semibold text-ink-secondary hover:bg-gray-100 flex items-center gap-1.5 focus:outline-none"
            type="button"
            onClick={() => setOpen((o) => !o)}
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
          {open && (
            <div className="absolute left-0 top-full mt-1 w-52 bg-white border border-gray-200 rounded-xl shadow-card-hover z-50 py-1.5 text-left">
              <button
                type="button"
                className="w-full px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-brand-light hover:text-brand flex items-center gap-2"
                onClick={() => {
                  setCategory("");
                  setOpen(false);
                }}
              >
                🛒 {t("allCategories")}
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="w-full px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:bg-brand-light hover:text-brand flex items-center gap-2"
                  onClick={() => {
                    setCategory(c);
                    setOpen(false);
                  }}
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
          onChange={(e) => setQuery(e.target.value)}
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
    </div>
  );
}
