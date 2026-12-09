"use client";

import { useWishlist } from "@/lib/wishlist";

export default function WishlistBadge() {
  const { count } = useWishlist();
  return (
    <span className="absolute -top-1.5 -right-2 bg-brand-light text-brand border border-brand text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
      {count}
    </span>
  );
}
