import type { Metadata } from "next";
import { FAVICON_ICON } from "@/lib/logo-data";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: FAVICON_ICON, shortcut: FAVICON_ICON, apple: FAVICON_ICON },
  title: "NextZen - Tech That Moves You Forward",
  description:
    "NextZen — Bangladesh's trusted tech shop. 100% genuine fast chargers, earbuds, power banks, smartwatches and more, with cash on delivery nationwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-w-[1280px] selection:bg-brand selection:text-white">
        {children}
      </body>
    </html>
  );
}
