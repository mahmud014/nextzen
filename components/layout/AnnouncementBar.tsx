"use client";

import { useState } from "react";
import Link from "next/link";
import { useCurrency, type Currency } from "@/lib/currency";
import { useLanguage, type Lang } from "@/lib/language";

export default function AnnouncementBar() {
  const { currency, setCurrency } = useCurrency();
  const { lang, setLang, t } = useLanguage();
  const [openMenu, setOpenMenu] = useState<"currency" | "lang" | null>(null);

  const pickCurrency = (c: Currency) => {
    setCurrency(c);
    setOpenMenu(null);
  };
  const pickLang = (l: Lang) => {
    setLang(l);
    setOpenMenu(null);
  };

  return (
    <div
      className="bg-brand text-white text-xs font-medium tracking-wide py-2 border-b border-brand-dark relative z-[60]"
      data-purpose="announcement-bar"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-brand uppercase tracking-wider">
            Flash Sale Live
          </span>
          <p className="truncate">
            Free delivery on selected orders over ৳3,000 | 100% Genuine Tech
            Products | Cash on Delivery Available Nationwide
          </p>
        </div>

        <div className="flex items-center space-x-6 text-xs text-white/90">
          <Link
            className="hover:text-white transition-colors flex items-center gap-1.5"
            href="/order-tracking"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
              <path
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
            {t("trackOrder")}
          </Link>
          <span className="text-white/40">|</span>

          <div className="relative">
            <button
              className="flex items-center space-x-2 cursor-pointer hover:text-white"
              onClick={() =>
                setOpenMenu(openMenu === "currency" ? null : "currency")
              }
            >
              <span>{currency === "BDT" ? "BDT (৳)" : "USD ($)"}</span>
              <svg
                className="w-3 h-3"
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
            {openMenu === "currency" && (
              <div className="absolute right-0 top-full mt-2 w-32 bg-white text-ink-primary rounded-lg shadow-card-hover border border-gray-100 py-1 z-50">
                <button
                  className={`w-full text-left px-3 py-1.5 hover:bg-brand-light hover:text-brand font-semibold ${currency === "BDT" ? "text-brand" : ""}`}
                  onClick={() => pickCurrency("BDT")}
                >
                  BDT (৳)
                </button>
                <button
                  className={`w-full text-left px-3 py-1.5 hover:bg-brand-light hover:text-brand font-semibold ${currency === "USD" ? "text-brand" : ""}`}
                  onClick={() => pickCurrency("USD")}
                >
                  USD ($)
                </button>
              </div>
            )}
          </div>
          <span className="text-white/40">|</span>

          <div className="relative">
            <button
              className="flex items-center space-x-1.5 cursor-pointer hover:text-white"
              onClick={() => setOpenMenu(openMenu === "lang" ? null : "lang")}
            >
              <span className="font-semibold">
                {lang === "en" ? "EN" : "বাংলা"}
              </span>
              <svg
                className="w-3 h-3"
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
            {openMenu === "lang" && (
              <div className="absolute right-0 top-full mt-2 w-32 bg-white text-ink-primary rounded-lg shadow-card-hover border border-gray-100 py-1 z-50">
                <button
                  className={`w-full text-left px-3 py-1.5 hover:bg-brand-light hover:text-brand font-semibold ${lang === "en" ? "text-brand" : ""}`}
                  onClick={() => pickLang("en")}
                >
                  English (EN)
                </button>
                <button
                  className={`w-full text-left px-3 py-1.5 hover:bg-brand-light hover:text-brand font-semibold ${lang === "bn" ? "text-brand" : ""}`}
                  onClick={() => pickLang("bn")}
                >
                  বাংলা (BN)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
