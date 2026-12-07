import NavBar from "@/components/layout/NavBar";
import CartLink from "@/components/layout/CartLink";
import SearchBar from "@/components/layout/SearchBar";
export default function Header() {
  return (
    <>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm" data-purpose="primary-header">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">

      <div className="flex items-center gap-8 shrink-0">
      <a className="flex items-center gap-2.5 group" href="/">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand to-orange-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </div>
      <div className="leading-none">
      <div className="flex items-center tracking-tight">
      <span className="text-2xl font-black text-ink-primary">Next</span>
      <span className="text-2xl font-black text-brand">Zen</span>
      </div>
      <span className="text-[9px] font-semibold uppercase tracking-wider text-ink-muted mt-0.5 block">Tech That Moves You</span>
      </div>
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

      <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
      <div className="w-9 h-9 rounded-full bg-brand text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  RA
                </div>
      <div className="text-left text-xs leading-tight">
      <span className="text-[10px] text-gray-500 block">Welcome,</span>
      <a className="font-bold text-ink-primary hover:text-brand transition-colors" href="/dashboard">Rahim Ahmed</a>
      </div>
      </div>
      </div>
      </div>
      </header>
<NavBar />
    </>
  );
}
