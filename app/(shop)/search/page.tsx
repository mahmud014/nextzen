import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Results | NextZen",
  description: "Search results for authentic tech products at NextZen.",
};

export default function Page() {
  return (
    <>
<main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8" id="results-view">

    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-1.5 font-medium">
          <a href="/" className="hover:text-slate-600">Home</a>
          <span>/</span>
          <a href="#" className="hover:text-slate-600">Charging & Power</a>
          <span>/</span>
          <span className="text-slate-900 font-bold">Search Results</span>
        </nav>
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
            Search results for <span className="text-brand-500 underline decoration-brand-500/30 decoration-4">"65w charger"</span>
          </h1>
          <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
            12 Products found
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Showing verified compatible multi-port GaN adapters, laptop fast-chargers, and PPS adapters.
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="flex items-center p-1 bg-slate-200/60 rounded-xl border border-slate-200 text-slate-600">
          <button className="p-1.5 rounded-lg bg-white shadow-xs text-brand-600" title="Grid View">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
          </button>
          <button className="p-1.5 rounded-lg hover:text-slate-900 text-slate-500" title="List View">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-500 whitespace-nowrap">Sort by:</label>
          <div className="relative">
            <select className="appearance-none bg-white border border-slate-300 hover:border-brand-500 text-xs font-bold text-slate-800 py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 shadow-xs cursor-pointer">
              <option>Most Popular & Recommended</option>
              <option>Newest Arrivals</option>
              <option>Price: Low → High</option>
              <option>Price: High → Low</option>
              <option>Highest Customer Rated</option>
              <option>Highest Wattage First</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
      <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mr-1">
        <svg className="w-3.5 h-3.5 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd"/></svg>
        Active Filters:
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200 text-brand-700 text-xs font-bold">
        Power: 65W
        <button className="text-brand-500 hover:text-brand-800">×</button>
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
        Availability: In Stock
        <button className="text-slate-400 hover:text-slate-700">×</button>
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
        Rating: 4.0 & Up
        <button className="text-slate-400 hover:text-slate-700">×</button>
      </span>
      <button className="text-xs font-bold text-brand-500 hover:underline ml-auto">Reset All Filters</button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">

      <aside className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-6">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
            Advanced Hardware Filters
          </div>
          <span className="text-[11px] font-bold text-slate-400 uppercase">12 Matches</span>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center justify-between">
            <span>Power & Wattage</span>
            <span className="text-brand-500 text-[10px]">Active</span>
          </h3>
          <div className="grid grid-cols-3 gap-1.5">
            <button className="py-1.5 px-2 text-xs font-semibold rounded-lg border border-slate-200 hover:border-brand-500 text-slate-700 bg-slate-50 transition">20W-35W</button>
            <button className="py-1.5 px-2 text-xs font-bold rounded-lg border-2 border-brand-500 text-brand-600 bg-orange-50/70 shadow-2xs">65W</button>
            <button className="py-1.5 px-2 text-xs font-semibold rounded-lg border border-slate-200 hover:border-brand-500 text-slate-700 bg-slate-50 transition">100W+</button>
            <button className="py-1.5 px-2 text-xs font-semibold rounded-lg border border-slate-200 hover:border-brand-500 text-slate-700 bg-slate-50 transition">140W PD</button>
            <button className="py-1.5 px-2 text-xs font-semibold rounded-lg border border-slate-200 hover:border-brand-500 text-slate-700 bg-slate-50 transition">Desktop</button>
            <button className="py-1.5 px-2 text-xs font-semibold rounded-lg border border-slate-200 hover:border-brand-500 text-slate-700 bg-slate-50 transition">Car 65W</button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">Device Compatibility</h3>
          <div className="space-y-2 text-xs font-medium text-slate-700">
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>MacBook / USB-C Laptops</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">10</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>iPhone 15/16 Series (PD)</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">12</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>Samsung Super Fast Charge (PPS)</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">8</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>iPad Pro / Air</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">11</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">Brand</h3>
          <div className="space-y-2 text-xs font-medium text-slate-700">
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span className="font-bold">UGREEN</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">5</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span className="font-bold">Anker</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">4</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>Baseus</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">2</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>AOHi / Xiaomi</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">1</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">Ports Configuration</h3>
          <div className="space-y-2 text-xs font-medium text-slate-700">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>Single Port (1x Type-C)</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">2</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span className="font-bold">Triple Port (2C + 1A)</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">7</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
              <span>Quad Port (3C + 1A)</span>
              <span className="ml-auto text-slate-400 font-mono text-[11px]">3</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Price Range (BDT)</h3>
          <div className="space-y-3">
            <div className="h-1.5 bg-slate-100 rounded-full relative overflow-hidden">
              <div className="absolute left-1/4 right-1/4 h-full bg-brand-500"></div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="w-1/2 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <span className="text-[10px] text-slate-400 block">Min</span>
                <span className="font-bold font-mono">৳2,000</span>
              </div>
              <span className="text-slate-400 font-bold">-</span>
              <div className="w-1/2 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <span className="text-[10px] text-slate-400 block">Max</span>
                <span className="font-bold font-mono">৳4,500</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">Customer Rating</h3>
          <div className="space-y-1.5 text-xs">
            <a href="#" className="flex items-center gap-2 text-amber-500 hover:text-amber-600 font-bold">
              <span>★★★★☆</span>
              <span className="text-slate-700 font-normal">4.5 & Above</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-amber-500 hover:text-amber-600">
              <span>★★★☆☆</span>
              <span className="text-slate-700 font-normal">4.0 & Above</span>
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <label className="flex items-start gap-2.5 p-2 rounded-xl bg-orange-50/50 border border-orange-200/60 cursor-pointer">
            <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 rounded border-brand-500 text-brand-500 focus:ring-brand-500" />
            <div>
              <span className="text-xs font-bold text-slate-900 block">24h Express Delivery</span>
              <span className="text-[10px] text-slate-500">Dhaka Banani & Gulshan Hub Handover</span>
            </div>
          </label>
        </div>

      </aside>

      <div className="lg:col-span-3 space-y-6">

        <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-[#161c28] to-slate-900 text-white flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-500 text-xl font-black">
              ⚡
            </div>
            <div>
              <div className="text-xs font-bold text-brand-400 uppercase tracking-wider">NextZen Hardware Insight</div>
              <h3 className="text-sm font-bold text-white">Need a compatible cable for your 65W GaN Charger?</h3>
              <p className="text-xs text-slate-400 mt-0.5">Most 65W chargers require a 100W E-marker USB-C cable for optimal laptop charging speeds.</p>
            </div>
          </div>
          <button className="px-3.5 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-1">
            <span>Bundle 100W Cable (+৳450)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          <div className="bg-white rounded-2xl border-2 border-brand-500/30 p-4 flex flex-col justify-between hover:shadow-xl hover:border-brand-500 transition relative group">
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
              <span className="px-2 py-0.5 rounded-md bg-brand-500 text-white text-[10px] font-extrabold uppercase tracking-wide">
                Best Seller
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                -24% OFF
              </span>
            </div>
            <button className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 transition shadow-xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>

            <div className="h-44 w-full bg-slate-50 rounded-xl mb-3 flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
              <div className="w-20 h-28 bg-slate-900 rounded-lg shadow-lg flex flex-col items-center justify-between p-2 text-white border border-slate-700">
                <div className="text-[8px] font-bold tracking-widest text-brand-400">UGREEN</div>
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                <div className="text-[9px] font-mono font-bold">65W GaN</div>
              </div>
              <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">
                3 Ports (2C+1A)
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">UGREEN Official</div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-brand-600 line-clamp-2 mt-0.5 mb-2 leading-snug">
                UGREEN Nexode 65W GaN 3-Port Fast Charger Adapter
              </h3>

              <div className="flex items-center gap-1 text-xs mb-3">
                <span className="text-amber-500 font-bold">★ 4.8</span>
                <span className="text-slate-400 text-[11px]">(124 reviews)</span>
                <span className="ml-auto text-[10px] text-emerald-600 font-bold">In Stock</span>
              </div>

              <div className="flex items-baseline justify-between mb-3">
                <div>
                  <div className="text-base font-extrabold text-brand-600 font-mono">৳2,490</div>
                  <div className="text-xs text-slate-400 line-through">৳3,290</div>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">NextDay</span>
              </div>
            </div>

            <button className="w-full py-2 px-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>Add to Cart</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between hover:shadow-xl hover:border-brand-500 transition relative group">
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold">
                Official Warranty
              </span>
            </div>
            <button className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 transition shadow-xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>

            <div className="h-44 w-full bg-slate-50 rounded-xl mb-3 flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
              <div className="w-20 h-28 bg-slate-800 rounded-lg shadow-md flex flex-col items-center justify-between p-2 text-white border border-slate-600">
                <div className="text-[8px] font-bold tracking-widest text-sky-400">ANKER</div>
                <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                <div className="text-[9px] font-mono font-bold">735 Nano II</div>
              </div>
              <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">
                Foldable Plug
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Anker Tech</div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-brand-600 line-clamp-2 mt-0.5 mb-2 leading-snug">
                Anker 735 Nano II 65W GaN III Fast Charger
              </h3>

              <div className="flex items-center gap-1 text-xs mb-3">
                <span className="text-amber-500 font-bold">★ 4.9</span>
                <span className="text-slate-400 text-[11px]">(89 reviews)</span>
                <span className="ml-auto text-[10px] text-emerald-600 font-bold">In Stock</span>
              </div>

              <div className="flex items-baseline justify-between mb-3">
                <div>
                  <div className="text-base font-extrabold text-slate-900 font-mono">৳3,490</div>
                  <div className="text-xs text-slate-400 line-through">৳4,200</div>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">24h Express</span>
              </div>
            </div>

            <button className="w-full py-2 px-3 bg-slate-900 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>Add to Cart</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between hover:shadow-xl hover:border-brand-500 transition relative group">
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 text-[10px] font-bold">
                Cable Included
              </span>
            </div>
            <button className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 transition shadow-xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>

            <div className="h-44 w-full bg-slate-50 rounded-xl mb-3 flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
              <div className="w-20 h-28 bg-slate-700 rounded-lg shadow-md flex flex-col items-center justify-between p-2 text-white border border-slate-500">
                <div className="text-[8px] font-bold tracking-widest text-amber-300">BASEUS</div>
                <div className="w-2 h-2 rounded-full bg-amber-300"></div>
                <div className="text-[9px] font-mono font-bold">GaN5 Pro</div>
              </div>
              <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">
                1.5m Power Strip
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Baseus</div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-brand-600 line-clamp-2 mt-0.5 mb-2 leading-snug">
                Baseus GaN5 Pro 65W Desktop Power Strip Station
              </h3>

              <div className="flex items-center gap-1 text-xs mb-3">
                <span className="text-amber-500 font-bold">★ 4.7</span>
                <span className="text-slate-400 text-[11px]">(52 reviews)</span>
                <span className="ml-auto text-[10px] text-emerald-600 font-bold">In Stock</span>
              </div>

              <div className="flex items-baseline justify-between mb-3">
                <div>
                  <div className="text-base font-extrabold text-slate-900 font-mono">৳2,990</div>
                  <div className="text-xs text-slate-400 line-through">৳3,500</div>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">Verified</span>
              </div>
            </div>

            <button className="w-full py-2 px-3 bg-slate-900 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>Add to Cart</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between hover:shadow-xl hover:border-brand-500 transition relative group">
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-bold">
                4-Port Heavy Duty
              </span>
            </div>
            <button className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 transition shadow-xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>

            <div className="h-44 w-full bg-slate-50 rounded-xl mb-3 flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
              <div className="w-22 h-28 bg-slate-950 rounded-lg shadow-md flex flex-col items-center justify-between p-2 text-white border border-slate-700">
                <div className="text-[8px] font-bold tracking-widest text-brand-400">UGREEN</div>
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <div className="text-[9px] font-mono font-bold">100W GaN</div>
              </div>
              <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">
                MacBook Pro 16"
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">UGREEN Premium</div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-brand-600 line-clamp-2 mt-0.5 mb-2 leading-snug">
                UGREEN Nexode 100W GaN 4-Port Fast Desktop Charger
              </h3>

              <div className="flex items-center gap-1 text-xs mb-3">
                <span className="text-amber-500 font-bold">★ 4.9</span>
                <span className="text-slate-400 text-[11px]">(210 reviews)</span>
                <span className="ml-auto text-[10px] text-emerald-600 font-bold">In Stock</span>
              </div>

              <div className="flex items-baseline justify-between mb-3">
                <div>
                  <div className="text-base font-extrabold text-slate-900 font-mono">৳3,990</div>
                  <div className="text-xs text-slate-400 line-through">৳4,990</div>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">Free Ship</span>
              </div>
            </div>

            <button className="w-full py-2 px-3 bg-slate-900 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>Add to Cart</span>
            </button>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            Showing <span className="font-bold text-slate-800">1 - 4</span> of <span className="font-bold text-slate-800">12</span> results for "65w charger"
          </div>

          <div className="flex items-center gap-1.5">
            <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-400 cursor-not-allowed">
              Previous
            </button>
            <button className="w-8 h-8 rounded-lg bg-brand-500 text-white text-xs font-bold shadow-xs">
              1
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold">
              2
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold">
              3
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700">
              Next
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Related Search Queries for Electronics</h4>
          <div className="flex flex-wrap gap-2">
            <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 hover:text-brand-600 hover:border-brand-500 transition">
              🔍 65W GaN Charger for MacBook Air M2
            </a>
            <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 hover:text-brand-600 hover:border-brand-500 transition">
              🔍 iPhone 15 Pro Max 27W & 65W dual port
            </a>
            <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 hover:text-brand-600 hover:border-brand-500 transition">
              🔍 100W Braided Type-C to Type-C Cable
            </a>
            <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 hover:text-brand-600 hover:border-brand-500 transition">
              🔍 Samsung 45W PPS Super Fast Charging 2.0
            </a>
          </div>
        </div>

      </div>

    </div>

  </main>
    </>
  );
}
