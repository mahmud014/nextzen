"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const KEY = "nextzen-compare";
export const COMPARE_MAX = 4;

type CompareCtx = {
  slugs: string[];
  count: number;
  has: (slug: string) => boolean;
  /** Returns false when the list is full (4) and the product was not added. */
  add: (slug: string) => boolean;
  remove: (slug: string) => void;
  toggle: (slug: string) => boolean;
  clear: () => void;
};

const Ctx = createContext<CompareCtx>({
  slugs: [],
  count: 0,
  has: () => false,
  add: () => false,
  remove: () => {},
  toggle: () => false,
  clear: () => {},
});

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setSlugs(JSON.parse(raw).slice(0, COMPARE_MAX));
    } catch {
      /* ignore */
    }
  }, []);

  const persist = (next: string[]) => {
    setSlugs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const add = useCallback(
    (slug: string) => {
      if (slugs.includes(slug)) return true;
      if (slugs.length >= COMPARE_MAX) return false;
      persist([...slugs, slug]);
      return true;
    },
    [slugs]
  );

  const remove = useCallback(
    (slug: string) => persist(slugs.filter((s) => s !== slug)),
    [slugs]
  );

  const toggle = useCallback(
    (slug: string) => {
      if (slugs.includes(slug)) {
        persist(slugs.filter((s) => s !== slug));
        return true;
      }
      if (slugs.length >= COMPARE_MAX) return false;
      persist([...slugs, slug]);
      return true;
    },
    [slugs]
  );

  const clear = useCallback(() => persist([]), []);

  const value = useMemo(
    () => ({ slugs, count: slugs.length, has, add, remove, toggle, clear }),
    [slugs, has, add, remove, toggle, clear]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  return useContext(Ctx);
}
