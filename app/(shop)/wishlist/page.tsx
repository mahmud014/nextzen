import type { Metadata } from "next";
import WishlistPage from "@/components/account/WishlistPage";

export const metadata: Metadata = {
  title: "My Wishlist | NextZen",
  description: "Products you saved for later at NextZen.",
};

export default function Page() {
  return <WishlistPage />;
}
