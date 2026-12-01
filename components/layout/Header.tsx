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

      <div className="flex-1 max-w-2xl">
      <form className="relative flex items-center">

      <div className="relative inline-block text-left shrink-0">
      <button className="h-12 px-3.5 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-xs font-semibold text-ink-secondary hover:bg-gray-100 flex items-center gap-1.5 focus:outline-none" type="button">
      <span>All Categories</span>
      <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
      </button>
      </div>

      <input className="w-full h-12 pl-4 pr-14 text-sm bg-white border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none placeholder-gray-400 font-normal" placeholder="Search original fast chargers, earbuds, power banks, smartwatch..." type="text" />

      <button className="absolute right-1 top-1 bottom-1 px-5 bg-brand hover:bg-brand-hover text-white rounded-lg flex items-center justify-center transition-colors shadow-sm" type="submit">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </button>
      </form>
      </div>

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

      <a className="flex items-center gap-3 bg-brand-light/60 hover:bg-brand-light border border-orange-200/60 rounded-xl px-3 py-2 transition-all group" href="/cart">
      <div className="relative">
      <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">3</span>
      </div>
      <div className="text-left leading-none">
      <span className="text-[10px] font-medium text-ink-muted block uppercase">Cart</span>
      <span className="text-xs font-bold text-brand">৳ 4,550</span>
      </div>
      </a>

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
      <a className="px-4 py-3 text-brand font-bold border-b-2 border-brand" href="/">Home</a>
      <a className="px-4 py-3 text-ink-secondary hover:text-brand hover:border-b-2 hover:border-brand transition-all" href="/shop">Shop</a>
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
    </>
  );
}
