"use client";

import { useCurrency } from "@/lib/currency";
import type { Product } from "@/lib/products";

export default function PriceBlock({ product }: { product: Product }) {
  const { format } = useCurrency();
  return (
    <div className="flex items-baseline gap-3 mt-5 pb-5 border-b border-neutral-border flex-wrap">
      <span className="text-3xl font-extrabold text-brand">
        {format(product.price)}
      </span>
      <span className="text-lg text-neutral-muted line-through">
        {format(product.oldPrice)}
      </span>
      <span className="bg-brand-light text-brand text-xs font-bold px-2 py-1 rounded-md">
        Save {format(product.oldPrice - product.price)}
      </span>
    </div>
  );
}
