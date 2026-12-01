import type { Metadata } from "next";
import ShopHeader from "@/components/shop/ShopHeader";
import FilterSidebar from "@/components/shop/FilterSidebar";
import ProductGrid from "@/components/shop/ProductGrid";
import TrustPillars from "@/components/shop/TrustPillars";

export const metadata: Metadata = {
  title: "Shop All Products | NextZen - Authentic Tech & Accessories",
  description:
    "Shop 100% authentic tech products at NextZen — GaN fast chargers, earbuds, power banks, smartwatches and more, with cash on delivery across Bangladesh.",
};

export default function ShopPage() {
  return (
    <>
      <ShopHeader />
      <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          <FilterSidebar />
          <ProductGrid />
        </div>
      </main>
      <TrustPillars />
    </>
  );
}
