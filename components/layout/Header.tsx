import NavBar from "@/components/layout/NavBar";
import { LOGO_HEADER } from "@/lib/logo-data";
import AccountMenu from "@/components/auth/AccountMenu";
import CartLink from "@/components/layout/CartLink";
import SearchBar from "@/components/layout/SearchBar";
export default function Header() {
  return (
    <>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm" data-purpose="primary-header">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">

      <div className="flex items-center gap-8 shrink-0">
      <a className="flex items-center shrink-0" href="/">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO_HEADER} alt="NextZen - Tech That Moves You Forward" className="h-11 w-auto" />
      </a>
      </div>

      <SearchBar />

      <div className="flex items-center space-x-6 shrink-0">

      <a className="flex flex-col items-center text-ink-secondary hover:text-brand transition-colors group relative" href="/compare">
      <div className="relative">
      <svg className="w-5 h-5 text-gray-700 group-hover:text-brand transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span className="absolute -top-1.5 -right-2 bg-gray-200 text-gray-800 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
      </div>
      <span className="text-[11px] font-medium mt-1">Compare</span>
      </a>

      <a className="flex flex-col items-center text-ink-secondary hover:text-brand transition-colors group relative" href="/wishlist">
      <div className="relative">
      <svg className="w-5 h-5 text-gray-700 group-hover:text-brand transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span className="absolute -top-1.5 -right-2 bg-brand-light text-brand border border-brand text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">2</span>
      </div>
      <span className="text-[11px] font-medium mt-1">Wishlist</span>
      </a>

      <CartLink />

      <AccountMenu />
      </div>
      </div>
      </header>
<NavBar />
    </>
  );
}
