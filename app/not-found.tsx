import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | NextZen",
};

export default function NotFound() {
  return (
    <>
<main className="flex-1 max-w-7xl w-full mx-auto px-8 py-8 flex flex-col items-center">

    <div className="w-full bg-white rounded-3xl border border-slate-200/80 p-10 md:p-14 shadow-sm flex flex-col items-center text-center relative overflow-hidden">

      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative mb-6 flex items-center justify-center select-none">

        <div className="flex items-center text-[100px] md:text-[140px] font-black tracking-tight leading-none text-slate-900">
          <span className="text-brand-500 font-extrabold drop-shadow-sm">4</span>

          <div className="relative mx-3 md:mx-6 w-32 h-32 md:w-44 md:h-44 flex items-center justify-center float-slow">

            <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              <line x1="80" y1="20" x2="80" y2="40" stroke="#f0441e" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="80" cy="16" r="7" fill="#f0441e"/>
              <circle cx="80" cy="16" r="3" fill="#ffffff"/>
              
              <path d="M68 14L62 10" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M92 14L98 10" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/>

              <rect x="30" y="38" width="100" height="74" rx="20" fill="#1e293b" stroke="#0f172a" strokeWidth="3"/>
              
              <rect x="38" y="46" width="84" height="46" rx="12" fill="#090d16"/>

              <line x1="53" y1="62" x2="65" y2="74" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round"/>
              <line x1="65" y1="62" x2="53" y2="74" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round"/>
              
              <circle cx="98" cy="68" r="7" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="3 3"/>

              <circle cx="48" cy="84" r="3" fill="#f43f5e" opacity="0.6"/>
              <circle cx="112" cy="84" r="3" fill="#f43f5e" opacity="0.6"/>

              <rect x="22" y="60" width="8" height="18" rx="3" fill="#f0441e"/>
              <rect x="130" y="60" width="8" height="18" rx="3" fill="#f0441e"/>

              <rect x="68" y="112" width="24" height="8" rx="2" fill="#cbd5e1"/>

              <rect x="42" y="120" width="76" height="34" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2"/>
              
              <path d="M82 126L74 136H81L78 144L88 133H81L82 126Z" fill="#f0441e"/>

              <path d="M118 132C130 135 138 144 135 152" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round"/>
              
              <rect x="131" y="148" width="6" height="8" rx="1" fill="#f0441e" transform="rotate(-20 131 148)"/>
              <circle cx="140" cy="154" r="2" fill="#f59e0b"/>
            </svg>

            <div className="absolute -bottom-2 -right-4 bg-amber-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-md flex items-center space-x-1">
              <span>⚡ 0% Signal</span>
            </div>
          </div>

          <span className="text-slate-900 font-extrabold">4</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
          <svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          <span>Error 404: Route Not Found in Gadget Matrix</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          Oops! The gadget or page you are looking for has vanished.
        </h1>
        <p className="text-slate-600 text-sm md:text-base leading-relaxed">
          The link you followed may be broken, the product might have sold out, or the URL address was mistyped. Don't worry, our courier robots are actively recalibrating the circuit!
        </p>
      </div>

      <div className="w-full max-w-xl mb-8">
        <form className="relative flex items-center shadow-sm rounded-2xl overflow-hidden border-2 border-slate-200 focus-within:border-brand-500 bg-slate-50 transition">
          <div className="pl-4 text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <input 
            type="text" 
            placeholder="Try searching: UGREEN 65W, AirPods Pro, GaN Charger, Mechanical Keyboard..." 
            className="w-full bg-transparent px-3.5 py-3.5 text-sm text-slate-800 placeholder-slate-400 font-medium outline-none" />
          <button type="button" className="m-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center space-x-1.5 shadow-sm shadow-brand-500/30">
            <span>Find Gear</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </button>
        </form>
        <div className="flex items-center justify-center flex-wrap gap-2 mt-3 text-xs text-slate-500">
          <span className="font-semibold text-slate-400">Popular Searches:</span>
          <a href="/shop?q=65W%20GaN" className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md transition font-medium">65W GaN</a>
          <a href="/shop?q=Anker%20Soundcore" className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md transition font-medium">Anker Soundcore</a>
          <a href="/shop?q=Type-C%20100W%20Cable" className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md transition font-medium">Type-C 100W Cable</a>
          <a href="/shop?q=MagSafe%20PowerBank" className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md transition font-medium">MagSafe PowerBank</a>
        </div>
      </div>

      <div className="flex items-center flex-wrap justify-center gap-3.5">
        <a href="/" className="bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-brand-500/25 transition flex items-center space-x-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          <span>Back to Homepage</span>
        </a>
        <a href="/shop" className="bg-slate-100 hover:bg-slate-200/90 text-slate-800 font-bold text-sm px-5 py-3 rounded-xl border border-slate-300 transition flex items-center space-x-2">
          <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
          <span>Explore All Products</span>
        </a>
        <a href="/order-tracking" className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm px-5 py-3 rounded-xl border border-slate-300 transition flex items-center space-x-2">
          <svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/></svg>
          <span>Track an Order (#NZ-...)</span>
        </a>
        <a href="/techpoints" className="bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300/80 font-bold text-sm px-5 py-3 rounded-xl transition flex items-center space-x-2">
          <svg className="w-4 h-4 text-amber-600" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <span>TechPoints Rewards</span>
        </a>
      </div>

    </div>

    <div className="w-full mt-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Where would you like to go next?</h2>
          <p className="text-xs text-slate-500">Pick any hub below to continue exploring Bangladesh's premier precision gadget catalogue.</p>
        </div>
        <span className="text-xs font-bold text-brand-600">Quick Directory</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <a href="/shop?category=Chargers" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-brand-500/50 hover:shadow-md transition group">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-500 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-500 transition">GaN Fast Chargers</h3>
          <p className="text-xs text-slate-500 mt-1">30W to 140W multiport high-efficiency desktop & travel blocks.</p>
          <span className="text-[11px] font-semibold text-brand-600 mt-3 inline-flex items-center">
            Shop 28 models <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </a>

        <a href="/shop?category=Audio" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-brand-500/50 hover:shadow-md transition group">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z"/></svg>
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-500 transition">TWS & Audiophile Gear</h3>
          <p className="text-xs text-slate-500 mt-1">Active noise cancelling buds, IEMs, and studio DAC adapters.</p>
          <span className="text-[11px] font-semibold text-brand-600 mt-3 inline-flex items-center">
            Shop 42 models <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </a>

        <a href="/#flash-sale" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-brand-500/50 hover:shadow-md transition group">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-500 transition">Flash Sale Drops</h3>
          <p className="text-xs text-slate-500 mt-1">Up to 50% discount on genuine tech with real-time stock counters.</p>
          <span className="text-[11px] font-semibold text-brand-600 mt-3 inline-flex items-center">
            View Live Deals <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </a>

        <a href="/warranty" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-brand-500/50 hover:shadow-md transition group">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-500 transition">24/7 Tech Helpdesk</h3>
          <p className="text-xs text-slate-500 mt-1">Warranty replacement guide, courier support, and live operator chat.</p>
          <span className="text-[11px] font-semibold text-brand-600 mt-3 inline-flex items-center">
            Contact Support <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </a>
      </div>
    </div>

    <div className="w-full mt-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Trending Gadgets Right Now</h2>
          <p className="text-xs text-slate-500">Popular verified gear other Bangladeshi tech enthusiasts are ordering today.</p>
        </div>
        <a href="/shop" className="text-xs font-bold text-brand-600 hover:underline flex items-center space-x-1">
          <span>View All Products</span>
          <span>→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 hover:border-brand-500/40 hover:shadow-md transition flex flex-col justify-between group">
          <div>
            <div className="relative w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden mb-3">
              <span className="absolute top-2.5 left-2.5 bg-red-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-md">-24%</span>
              <span className="absolute top-2.5 right-2.5 bg-slate-900/70 text-white font-bold text-[9px] px-2 py-0.5 rounded backdrop-blur-xs">In Stock</span>
              
              <div className="w-20 h-20 rounded-xl bg-slate-800 flex flex-col items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <span className="text-[10px] font-mono text-brand-500 font-black">65W GaN</span>
                <div className="flex space-x-1 mt-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                </div>
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">UGREEN Official</div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug mt-0.5 group-hover:text-brand-500 transition">
              UGREEN 65W GaN Fast Charger (3-Port 2C+1A)
            </h4>
            <div className="flex items-center space-x-1.5 mt-1.5 text-xs text-amber-500 font-bold">
              <span>★ 4.9</span>
              <span className="text-slate-400 font-normal">(108 verified reviews)</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-base font-extrabold text-slate-900">৳ 2,490</span>
              <span className="text-xs text-slate-400 line-through ml-1.5">৳ 3,290</span>
            </div>
            <button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white p-2 rounded-xl border border-brand-200 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 hover:border-brand-500/40 hover:shadow-md transition flex flex-col justify-between group">
          <div>
            <div className="relative w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden mb-3">
              <span className="absolute top-2.5 left-2.5 bg-brand-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-md">Price Drop</span>
              
              <div className="w-20 h-20 rounded-2xl bg-white border border-slate-300 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <svg className="w-10 h-10 text-slate-800" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 3.84 2.16 7.18 5.34 8.86.35.19.78-.07.78-.47v-4.8c0-.38-.28-.7-.66-.75C5.4 14.54 4 12.87 4 10.5 4 7.46 6.46 5 9.5 5S15 7.46 15 10.5c0 2.37-1.4 4.04-3.46 4.34-.38.05-.66.37-.66.75v4.8c0 .4.43.66.78.47C17.84 19.18 20 15.84 20 12c0-5.52-4.48-10-10-10z"/>
                </svg>
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Apple Bangladesh</div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug mt-0.5 group-hover:text-brand-500 transition">
              Apple AirPods Pro (2nd Gen, USB-C MagSafe)
            </h4>
            <div className="flex items-center space-x-1.5 mt-1.5 text-xs text-amber-500 font-bold">
              <span>★ 4.9</span>
              <span className="text-slate-400 font-normal">(340 reviews)</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-base font-extrabold text-slate-900">৳ 18,990</span>
              <span className="text-xs text-slate-400 line-through ml-1.5">৳ 21,500</span>
            </div>
            <button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white p-2 rounded-xl border border-brand-200 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 hover:border-brand-500/40 hover:shadow-md transition flex flex-col justify-between group">
          <div>
            <div className="relative w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden mb-3">
              <span className="absolute top-2.5 left-2.5 bg-purple-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-md">VIP Deal</span>
              
              <div className="w-16 h-24 rounded-xl bg-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <span className="text-[9px] font-mono text-cyan-400 font-bold">140W</span>
                <span className="text-[8px] text-slate-400 mt-1">24k mAh</span>
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Anker Official</div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug mt-0.5 group-hover:text-brand-500 transition">
              Anker 737 Power Bank (PowerCore 24K, 140W)
            </h4>
            <div className="flex items-center space-x-1.5 mt-1.5 text-xs text-amber-500 font-bold">
              <span>★ 4.8</span>
              <span className="text-slate-400 font-normal">(89 reviews)</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-base font-extrabold text-slate-900">৳ 11,490</span>
              <span className="text-xs text-slate-400 line-through ml-1.5">৳ 13,000</span>
            </div>
            <button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white p-2 rounded-xl border border-brand-200 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 hover:border-brand-500/40 hover:shadow-md transition flex flex-col justify-between group">
          <div>
            <div className="relative w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden mb-3">
              <span className="absolute top-2.5 left-2.5 bg-emerald-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-md">Bestseller</span>
              
              <div className="w-20 h-20 rounded-full border-4 border-dashed border-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="text-xs font-mono font-bold text-slate-800">100W</span>
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">NextZen Kinetic Labs</div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug mt-0.5 group-hover:text-brand-500 transition">
              Kevlar Braided Type-C to C 100W PD Cable (1.2m)
            </h4>
            <div className="flex items-center space-x-1.5 mt-1.5 text-xs text-amber-500 font-bold">
              <span>★ 4.9</span>
              <span className="text-slate-400 font-normal">(212 reviews)</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-base font-extrabold text-slate-900">৳ 990</span>
              <span className="text-xs text-slate-400 line-through ml-1.5">৳ 1,250</span>
            </div>
            <button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white p-2 rounded-xl border border-brand-200 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
        </div>

      </div>
    </div>

  </main>
    </>
  );
}
