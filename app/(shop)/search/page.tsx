import type { Metadata } from "next";
import SearchClient from "@/components/shop/SearchClient";

export const metadata: Metadata = {
  title: "Search Results | NextZen",
  description: "Search authentic tech products at NextZen.",
};

export default function SearchPage() {
  return (
    <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
      <h1 className="text-2xl font-extrabold text-neutral-dark mb-5">
        Search Results
      </h1>
      <SearchClient />
    </main>
  );
}
