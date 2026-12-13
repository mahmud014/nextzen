import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart";
import { WishlistProvider } from "@/lib/wishlist";
import { CompareProvider } from "@/lib/compare";
import { CurrencyProvider } from "@/lib/currency";
import { LanguageProvider } from "@/lib/language";
import { StoreDataProvider } from "@/lib/store-data";

export default function ShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StoreDataProvider>
    <LanguageProvider>
      <CurrencyProvider>
        <CartProvider>
        <WishlistProvider>
        <CompareProvider>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
        </CompareProvider>
        </WishlistProvider>
        </CartProvider>
      </CurrencyProvider>
    </LanguageProvider>
    </StoreDataProvider>
  );
}
