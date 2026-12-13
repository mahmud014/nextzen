"use client";

import { Suspense, useState } from "react";
import { useProducts } from "@/lib/store-data";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {CATEGORIES} from "@/lib/products";
import ProductCard from "@/components/shop/ProductCard";

function SearchInner() {
  const PRODUCTS = useProducts();
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const [query, setQuery] = useState(q);
  const [category, setCategory] = useState(cat);

  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = PRODUCTS.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (tokens.length === 0) return true;
    const haystack =
      `${p.name} ${p.brand} ${p.category} ${p.features.join(" ")}`.toLowerCase();
    return tokens.every((tk) => haystack.includes(tk));
  });

  const refine = (e: React.FormEvent) => {
    e.preventDefault();
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (category) sp.set("cat", category);
    const qs = sp.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  return (
    <>
      <form
        onSubmit={refine}
        className="flex flex-wrap gap-2 bg-white border border-neutral-border rounded-2xl p-3 mb-6"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, brands and categories..."
          className="flex-1 min-w-52 border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-neutral-border rounded-lg px-3 py-2.5 text-sm bg-white font-medium"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-brand hover:bg-brand-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg"
        >
          🔍 Search
        </button>
      </form>

      <p className="text-sm text-neutral-muted mb-5">
        {results.length} result{results.length === 1 ? "" : "s"} found
        {q && (
          <>
            {" "}
            for <span className="font-bold text-neutral-dark">“{q}”</span>
          </>
        )}
        {cat && (
          <>
            {" "}
            in <span className="font-bold text-neutral-dark">{cat}</span>
          </>
        )}
      </p>

      {results.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-border p-12 text-center">
          <div className="text-5xl mb-3">😕</div>
          <h3 className="font-bold text-neutral-dark">
            No products matched your search
          </h3>
          <p className="text-sm text-neutral-muted mt-1">
            Check the spelling or try one of these popular categories:
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/search?cat=${encodeURIComponent(c)}`}
                className="bg-brand-light text-brand text-xs font-bold px-3 py-1.5 rounded-full hover:bg-brand hover:text-white transition-colors"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}

export default function SearchClient() {
  return (
    <Suspense fallback={null}>
      <SearchInner />
    </Suspense>
  );
}
