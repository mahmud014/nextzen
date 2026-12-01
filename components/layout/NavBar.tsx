"use client";

import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  const isShop = pathname === "/shop" || pathname.startsWith("/product");
  return (
    <nav className="bg-white border-b border-gray-200 text-xs font-semibold text-ink-primary" data-purpose="primary-navigation">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          <div className="flex items-center space-x-1">

          <button className="flex items-center gap-2 bg-brand hover:bg-brand-hover text-white px-5 py-3 font-semibold rounded-t-lg transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <span>Browse All Tech</span>
          <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          </button>
          <a className={pathname === "/" ? "px-4 py-3 text-brand font-bold border-b-2 border-brand" : "px-4 py-3 text-ink-secondary hover:text-brand hover:border-b-2 hover:border-brand transition-all"} href="/">Home</a>
          <a className={isShop ? "px-4 py-3 text-brand font-bold border-b-2 border-brand" : "px-4 py-3 text-ink-secondary hover:text-brand hover:border-b-2 hover:border-brand transition-all"} href="/shop">Shop</a>
          <a className="px-4 py-3 text-ink-secondary hover:text-brand transition-colors flex items-center gap-1" href="/shop">
                    Categories
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          </a>
          <a className="px-4 py-3 text-brand hover:text-brand-hover transition-colors flex items-center gap-1.5 font-bold" href="/shop">
          <svg className="w-4 h-4 fill-brand text-brand animate-pulse" viewBox="0 0 24 24">
          <path d="M12.75 3.03v.568c0 .334.148.65.405.864l1.173.978a3.75 3.75 0 011.232 3.28l-.082.65a1.5 1.5 0 00.98 1.611l.733.275a2.25 2.25 0 011.457 2.12v.182a4.5 4.5 0 01-2.072 3.805l-1.07.642a3 3 0 00-1.458 2.571v.203a3 3 0 01-.87 2.12l-.248.248a.75.75 0 01-1.06 0l-.248-.248a3 3 0 01-.87-2.12v-.203a3 3 0 00-1.458-2.571l-1.07-.642A4.5 4.5 0 016.25 15.44v-.182a2.25 2.25 0 011.457-2.12l.733-.275a1.5 1.5 0 00.98-1.611l-.082-.65a3.75 3.75 0 011.232-3.28l1.173-.978a1.125 1.125 0 00.405-.864V3.03z"></path>
          </svg>
                    Flash Deals
                  </a>
          <a className="px-4 py-3 text-ink-secondary hover:text-brand transition-colors" href="/shop">New Arrivals</a>
          <a className="px-4 py-3 text-ink-secondary hover:text-brand transition-colors" href="/shop">Official Brands</a>
          <a className="px-4 py-3 text-ink-secondary hover:text-brand transition-colors" href="#">Corporate Orders</a>
          </div>

          <div className="flex items-center gap-2 text-ink-secondary">
          <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <span className="text-gray-500 font-normal">24/7 Hotline:</span>
          <span className="font-bold text-ink-primary">09612-NEXTZEN (63989)</span>
          </div>
          </div>
          </nav>
  );
}
