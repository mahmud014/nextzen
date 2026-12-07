"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Currency = "BDT" | "USD";
const USD_RATE = 120; // 1 USD = 120 BDT (display conversion)

type CurrencyContextType = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  format: (bdtAmount: number) => string;
};

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("BDT");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nextzen-currency");
      if (saved === "USD" || saved === "BDT") setCurrencyState(saved);
    } catch {
      // ignore
    }
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem("nextzen-currency", c);
    } catch {
      // ignore
    }
  };

  const format = (bdtAmount: number): string => {
    if (currency === "USD") return "$" + (bdtAmount / USD_RATE).toFixed(2);
    return "৳ " + bdtAmount.toLocaleString("en-US");
  };

  const value = useMemo(
    () => ({ currency, setCurrency, format }),
    [currency]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside CurrencyProvider");
  return ctx;
}
