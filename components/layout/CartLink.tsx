"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

export default function CartLink() {
  const { count, subtotal } = useCart();
  const { format } = useCurrency();
  return (
    <Link
      href="/cart"
      className="flex items-center gap-3 bg-brand-light/60 hover:bg-brand-light border border-orange-200/60 rounded-xl px-3 py-2 transition-all group"
    >
      <div className="relative">
        <svg
          className="w-6 h-6 text-brand"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
            {count}
          </span>
        )}
      </div>
      <div className="text-left leading-none">
        <span className="text-[10px] font-medium text-ink-muted block uppercase">
          Cart
        </span>
        <span className="text-xs font-bold text-brand">
          {format(subtotal)}
        </span>
      </div>
    </Link>
  );
}
