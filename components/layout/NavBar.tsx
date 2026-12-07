"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BRANDS,
  CATEGORIES,
  CATEGORY_EMOJI,
  categoryCount,
} from "@/lib/products";
import { useLanguage } from "@/lib/language";

export default function NavBar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState<"browse" | "categories" | "brands" | null>(
    null
  );
  const isShop = pathname === "/shop" || pathname.startsWith("/product");

  const idle =
    "px-4 py-3 text-ink-secondary hover:text-brand hover:border-b-2 hover:border-brand transition-all";
  const active =
    "px-4 py-3 text-brand font-bold border-b-2 border-brand";

  const categoryPanel = (
    <div className="absolute left-0 top-full w-72 bg-white border border-gray-200 rounded-b-xl shadow-card-hover z-50 py-2 normal-case">
      {CATEGORIES.map((c) => (
        <Link
          key={c}
          href={`/shop?category=${encodeURIComponent(c)}`}
          onClick={() => setOpen(null)}
          className="flex items-center gap-3 px-4 py-2.5 hover:bg-brand-light group"
        >
          <span className="text-xl">{CATEGORY_EMOJI[c] ?? "📦"}</span>
          <span className="flex-1 text-left">
            <span className="block text-xs font-bold text-ink-primary group-hover:text-brand">
              {c}
            </span>
            <span className="block text-[11px] text-ink-muted font-medium">
              {categoryCount(c)} products
            </span>
          </span>
          <span className="text-gray-300 group-hover:text-brand">→</span>
        </Link>
      ))}
      <Link
        href="/shop"
        onClick={() => setOpen(null)}
        className="block px-4 py-2.5 text-xs font-bold text-brand hover:bg-brand-light border-t border-gray-100 mt-1"
      >
        View All Products →
      </Link>
    </div>
  );

  return (
    <nav
      className="bg-white border-b border-gray-200 text-xs font-semibold text-ink-primary relative z-40"
      data-purpose="primary-navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative">
        <div className="flex items-center space-x-1">
          <div
            className="relative"
            onMouseEnter={() => setOpen("browse")}
            onMouseLeave={() => setOpen(null)}
          >
            <button
              className="flex items-center gap-2 bg-brand hover:bg-brand-hover text-white px-5 py-3 font-semibold rounded-t-lg transition-colors"
              onClick={() => setOpen(open === "browse" ? null : "browse")}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <span>{t("browseAllTech")}</span>
              <svg
                className="w-3.5 h-3.5 ml-1"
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
            {open === "browse" && categoryPanel}
          </div>

          <Link className={pathname === "/" ? active : idle} href="/">
            {t("home")}
          </Link>
          <Link className={isShop ? active : idle} href="/shop">
            {t("shop")}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpen("categories")}
            onMouseLeave={() => setOpen(null)}
          >
            <button
              className="px-4 py-3 text-ink-secondary hover:text-brand transition-colors flex items-center gap-1 font-semibold"
              onClick={() =>
                setOpen(open === "categories" ? null : "categories")
              }
            >
              {t("categories")}
              <svg
                className="w-3 h-3 text-gray-400"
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
            {open === "categories" && categoryPanel}
          </div>

          <Link
            className="px-4 py-3 text-brand hover:text-brand-hover transition-colors flex items-center gap-1.5 font-bold"
            href="/#flash-sale"
          >
            <svg
              className="w-4 h-4 fill-brand text-brand animate-pulse"
              viewBox="0 0 24 24"
            >
              <path d="M12.75 3.03v.568c0 .334.148.65.405.864l1.173.978a3.75 3.75 0 011.232 3.28l-.082.65a1.5 1.5 0 00.98 1.611l.733.275a2.25 2.25 0 011.457 2.12v.182a4.5 4.5 0 01-2.072 3.805l-1.07.642a3 3 0 00-1.458 2.571v.203a3 3 0 01-.87 2.12l-.248.248a.75.75 0 01-1.06 0l-.248-.248a3 3 0 01-.87-2.12v-.203a3 3 0 00-1.458-2.571l-1.07-.642A4.5 4.5 0 016.25 15.44v-.182a2.25 2.25 0 011.457-2.12l.733-.275a1.5 1.5 0 00.98-1.611l-.082-.65a3.75 3.75 0 011.232-3.28l1.173-.978a1.125 1.125 0 00.405-.864V3.03z"></path>
            </svg>
            {t("flashDeals")}
          </Link>

          <Link className={idle} href="/shop?filter=new">
            {t("newArrivals")}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpen("brands")}
            onMouseLeave={() => setOpen(null)}
          >
            <button
              className="px-4 py-3 text-ink-secondary hover:text-brand transition-colors flex items-center gap-1 font-semibold"
              onClick={() => setOpen(open === "brands" ? null : "brands")}
            >
              {t("officialBrands")}
              <svg
                className="w-3 h-3 text-gray-400"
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
            {open === "brands" && (
              <div className="absolute left-0 top-full w-52 bg-white border border-gray-200 rounded-b-xl shadow-card-hover z-50 py-2">
                {BRANDS.map((b) => (
                  <Link
                    key={b}
                    href={`/shop?brand=${encodeURIComponent(b)}`}
                    onClick={() => setOpen(null)}
                    className="block px-4 py-2 text-xs font-bold text-ink-primary hover:bg-brand-light hover:text-brand"
                  >
                    {b}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link className={idle} href="/corporate">
            {t("corporateOrders")}
          </Link>
        </div>

        <div className="flex items-center gap-2 text-ink-secondary">
          <svg
            className="w-4 h-4 text-brand"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
          <span className="text-gray-500 font-normal">24/7 Hotline:</span>
          <span className="font-bold text-ink-primary">
            09612-NEXTZEN (63989)
          </span>
        </div>
      </div>
    </nav>
  );
}
