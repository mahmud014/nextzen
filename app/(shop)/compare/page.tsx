import type { Metadata } from "next";
import ComparePage from "@/components/compare/ComparePage";

export const metadata: Metadata = {
  title: "Compare Products — NextZen",
  description:
    "Compare tech gadgets side by side: specifications, ratings and prices at NextZen Bangladesh.",
};

export default function Page() {
  return <ComparePage />;
}
