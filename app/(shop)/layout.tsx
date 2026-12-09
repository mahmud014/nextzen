import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart";
import { WishlistProvider } from "@/lib/wishlist";
import { CurrencyProvider } from "@/lib/currency";
import { LanguageProvider } from "@/lib/language";

export default function ShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <CartProvider>
        <WishlistProvider>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
        </WishlistProvider>
        </CartProvider>
      </CurrencyProvider>
    </LanguageProvider>
  );
}
