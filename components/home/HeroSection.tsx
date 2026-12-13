"use client";


import { useProducts } from "@/lib/store-data";

const ICON_PATHS: Record<string, string> = {
  Chargers: "M13 10V3L4 14h7v7l9-11h-7z",
  "Power Banks": "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  Audio: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z",
  Wearables: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  Accessories: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
};

export default function HeroSection() {
  const PRODUCTS = useProducts();
  const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));
  return (
    <section className="grid grid-cols-12 gap-6 items-stretch" data-purpose="hero-promotional-split">

    <aside className="col-span-3 bg-white rounded-2xl p-4 border border-gray-200/75 shadow-subtle flex flex-col justify-between">
    <div>
    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 px-2">Tech Catalog</h3>
    <ul className="space-y-1 text-xs font-medium text-ink-secondary">
    {CATEGORIES.map((c) => (
    <li key={c}>
    <a className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-brand-light hover:text-brand transition-colors group" href={`/shop?category=${encodeURIComponent(c)}`}>
    <span className="flex items-center gap-2.5">
    <svg className="w-4 h-4 text-gray-400 group-hover:text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d={ICON_PATHS[c]} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    {c}
    </span>
    <span className="flex items-center gap-1">
    <span className="text-[10px] text-gray-400">{PRODUCTS.filter((p) => p.category === c).length}</span>
    <svg className="w-3.5 h-3.5 text-gray-300 group-hover:text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </span>
    </a>
    </li>
    ))}
    <li>
    <a className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-brand-light hover:text-brand transition-colors group" href="/shop">
    <span className="flex items-center gap-2.5">
    <svg className="w-4 h-4 text-gray-400 group-hover:text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm8 0h4v4h-4V4zM4 12h4v4H4v-4zm8 0h4v4h-4v-4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                      All Products
                    </span>
    <span className="flex items-center gap-1">
    <span className="text-[10px] text-gray-400">{PRODUCTS.length}</span>
    <svg className="w-3.5 h-3.5 text-gray-300 group-hover:text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </span>
    </a>
    </li>
    </ul>
    </div>

    <div className="mt-4 pt-3 border-t border-gray-100 bg-gradient-to-br from-brand-light to-orange-50 p-3 rounded-xl">
    <div className="flex items-center justify-between">
    <div>
    <p className="text-[11px] font-bold text-brand">NextZen VIP Club</p>
    <p className="text-[10px] text-gray-600">Earn 1 TechPoint for every ৳10 you spend</p>
    </div>
    <a className="text-xs font-bold text-brand bg-white px-2 py-1 rounded shadow-xs hover:bg-brand hover:text-white transition-colors" href="/techpoints">Join</a>
    </div>
    </div>
    </aside>

    <div className="col-span-9 rounded-2xl bg-gradient-to-r from-gray-950 via-gray-900 to-zinc-900 text-white p-10 relative overflow-hidden flex items-center justify-between border border-gray-800 shadow-xl">

    <div className="absolute -right-16 -bottom-16 w-96 h-96 bg-brand/20 rounded-full blur-3xl pointer-events-none"></div>
    <div className="absolute -top-12 right-64 w-60 h-60 bg-orange-600/15 rounded-full blur-2xl pointer-events-none"></div>

    <div className="max-w-md z-10 space-y-5">
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
    <span className="w-2 h-2 rounded-full bg-brand animate-ping"></span>
    <span className="text-xs font-bold tracking-wide text-orange-400 uppercase">Season Upgrade Sale • Up to 50% Off</span>
    </div>
    <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
                Upgrade Your <br />
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-100 to-orange-400">Everyday Tech</span>
    </h1>
    <p className="text-gray-300 text-sm leading-relaxed">
                Discover cutting-edge GaN chargers, ANC earbuds, AMOLED smartwatches, and premium smartphone gear engineered for top performance.
              </p>

    <div className="flex items-center gap-4 pt-2">
    <a className="px-7 py-3.5 bg-brand hover:bg-brand-hover text-white rounded-xl font-bold text-sm transition-all transform hover:-translate-y-0.5 shadow-glow flex items-center gap-2" href="/shop">
    <span>Shop Now</span>
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </a>
    <a className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-bold text-sm transition-all backdrop-blur-sm" href="/#flash-sale">
                  Explore Deals
                </a>
    </div>

    <div className="flex items-center gap-6 pt-3 text-[11px] text-gray-400 font-medium">
    <span className="flex items-center gap-1.5 text-gray-300">
    <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                  100% Authentic
                </span>
    <span className="flex items-center gap-1.5 text-gray-300">
    <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                  Official Brand Warranty
                </span>
    <span className="flex items-center gap-1.5 text-gray-300">
    <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                  Fast Nationwide Dispatch
                </span>
    </div>
    </div>

    <div className="relative w-80 h-72 z-10 flex items-center justify-center">

    <div className="relative w-full h-full rounded-2xl p-3 flex items-center justify-center bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl">

    <div className="grid grid-cols-2 gap-3 w-full h-full items-center">

    <div className="bg-gray-800/80 rounded-xl p-3 border border-gray-700/60 shadow-lg flex flex-col items-center justify-center text-center">
    <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-brand/60 flex items-center justify-center mb-1">
    <span className="text-xs font-mono font-bold text-orange-400">10:42</span>
    </div>
    <span className="text-[10px] font-bold text-white">AMOLED Pro Watch</span>
    <span className="text-[9px] text-brand font-bold">৳ 4,890</span>
    </div>

    <div className="bg-gray-800/80 rounded-xl p-3 border border-gray-700/60 shadow-lg flex flex-col items-center justify-center text-center">
    <div className="w-14 h-16 bg-zinc-900 rounded-lg border border-gray-700 flex flex-col items-center justify-center mb-1">
    <span className="text-[10px] font-extrabold text-orange-400">65W</span>
    <span className="text-[8px] text-gray-400 uppercase">GaN III</span>
    </div>
    <span className="text-[10px] font-bold text-white">Fast Charger Pro</span>
    <span className="text-[9px] text-brand font-bold">৳ 2,490</span>
    </div>

    <div className="col-span-2 bg-gradient-to-r from-gray-800 to-gray-850 p-2.5 rounded-xl border border-gray-700/80 flex items-center justify-between">
    <div className="flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-brand/20 border border-brand/40 flex items-center justify-center">
    <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </div>
    <div>
    <p className="text-[11px] font-bold text-white">Spatial ANC Earbuds</p>
    <p className="text-[9px] text-gray-400">Up to 42dB Noise Cancellation</p>
    </div>
    </div>
    <span className="text-xs font-bold text-white bg-brand px-2 py-1 rounded">50% OFF</span>
    </div>
    </div>
    </div>

    <div className="absolute -bottom-2 -left-4 bg-brand text-white px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-lg flex items-center gap-1.5 animate-bounce">
    <span className="w-2 h-2 rounded-full bg-white"></span>
                Weekly Best Deal!
              </div>
    </div>
    </div>
    </section>
  );
}
