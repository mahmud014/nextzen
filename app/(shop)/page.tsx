import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import CategoriesGrid from "@/components/home/CategoriesGrid";
import FlashSale from "@/components/home/FlashSale";
import PromoBanner from "@/components/home/PromoBanner";
import TrendingProducts from "@/components/home/TrendingProducts";
import TopBrands from "@/components/home/TopBrands";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-6 space-y-8">
      <HeroSection />
      <TrustBar />
      <CategoriesGrid />
      <FlashSale />
      <PromoBanner />
      <TrendingProducts />
      <TopBrands />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
