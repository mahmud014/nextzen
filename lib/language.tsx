"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "bn";

const DICT = {
  en: {
    trackOrder: "Track Order",
    browseAllTech: "Browse All Tech",
    home: "Home",
    shop: "Shop",
    categories: "Categories",
    flashDeals: "Flash Deals",
    newArrivals: "New Arrivals",
    officialBrands: "Official Brands",
    corporateOrders: "Corporate Orders",
    techPoints: "TechPoints",
    coupons: "Coupons",
    allCategories: "All Categories",
    searchPlaceholder:
      "Search original fast chargers, earbuds, power banks, smartwatch...",
  },
  bn: {
    trackOrder: "অর্ডার ট্র্যাক করুন",
    browseAllTech: "সব টেক দেখুন",
    home: "হোম",
    shop: "শপ",
    categories: "ক্যাটাগরি",
    flashDeals: "ফ্ল্যাশ ডিল",
    newArrivals: "নতুন এসেছে",
    officialBrands: "অফিসিয়াল ব্র্যান্ড",
    corporateOrders: "কর্পোরেট অর্ডার",
    techPoints: "টেকপয়েন্টস",
    coupons: "কুপন",
    allCategories: "সব ক্যাটাগরি",
    searchPlaceholder:
      "অরিজিনাল ফাস্ট চার্জার, ইয়ারবাড, পাওয়ার ব্যাংক, স্মার্টওয়াচ খুঁজুন...",
  },
} as const;

export type DictKey = keyof (typeof DICT)["en"];

type LanguageContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: DictKey) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nextzen-lang");
      if (saved === "bn" || saved === "en") setLangState(saved);
    } catch {
      // ignore
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("nextzen-lang", l);
    } catch {
      // ignore
    }
  };

  const t = (key: DictKey): string => DICT[lang][key];

  const value = useMemo(() => ({ lang, setLang, t }), [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
