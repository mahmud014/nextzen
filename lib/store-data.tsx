"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/products";

export interface StoreSettings {
  storeName: string;
  tagline: string;
  hotline: string;
  deliveryCharge: number;
  freeDeliveryThreshold: number;
  pointsPerTaka: number;
  signupBonus: number;
}

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: "NextZen",
  tagline: "Tech That Moves You Forward",
  hotline: "+880 1799-649027",
  deliveryCharge: 60,
  freeDeliveryThreshold: 5000,
  pointsPerTaka: 10,
  signupBonus: 150,
};

const ProductsCtx = createContext<Product[]>(PRODUCTS);
const SettingsCtx = createContext<StoreSettings>(DEFAULT_SETTINGS);

export function StoreDataProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.products) && d.products.length) setProducts(d.products);
      })
      .catch(() => {});
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) setSettings({ ...DEFAULT_SETTINGS, ...d.settings });
      })
      .catch(() => {});
  }, []);

  return (
    <ProductsCtx.Provider value={products}>
      <SettingsCtx.Provider value={settings}>{children}</SettingsCtx.Provider>
    </ProductsCtx.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsCtx);
}

export function useSettings() {
  return useContext(SettingsCtx);
}
