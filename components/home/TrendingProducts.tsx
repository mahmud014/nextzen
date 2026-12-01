"use client";

import { useState } from "react";

export default function TrendingProducts() {
  const [activeTab, setActiveTab] = useState("Trending Deals");
  return (
    <section data-purpose="trending-products-section">
    <div className="flex items-center justify-between mb-6">
    <div className="flex items-center gap-2">
    <span className="w-2.5 h-6 bg-brand rounded-full"></span>
    <h2 className="text-lg font-bold text-ink-primary">Trending Now &amp; New Arrivals</h2>
    </div>

    <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 text-xs font-semibold shadow-xs">
    {["Trending Deals", "New Releases", "Best Sellers", "Top Rated"].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={activeTab === tab ? "px-4 py-1.5 rounded-lg bg-brand text-white shadow-xs" : "px-4 py-1.5 rounded-lg text-gray-600 hover:text-brand transition-colors"}>{tab}</button>
              ))}
    </div>
    </div>

    <div className="grid grid-cols-6 gap-4">

    <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 hover:border-brand/50 hover:shadow-card-hover transition-all flex flex-col justify-between">
    <div>
    <div className="relative h-32 rounded-lg bg-gray-50 flex items-center justify-center mb-3">
    <span className="absolute top-2 left-2 bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">New</span>
    <div className="w-16 h-16 rounded-xl bg-zinc-800 text-white flex flex-col items-center justify-center font-bold text-[10px]">
    <span>Anker</span>
    <span className="text-[8px] text-gray-400">30W Nano</span>
    </div>
    </div>
    <span className="text-[10px] text-brand font-semibold block uppercase">Anker Official</span>
    <h3 className="text-xs font-bold text-ink-primary line-clamp-2 mt-0.5">Anker 511 Charger (Nano 3, 30W)</h3>
    <div className="flex items-baseline gap-1.5 mt-2">
    <span className="text-sm font-extrabold text-ink-primary">৳ 1,690</span>
    <span className="text-[11px] text-gray-400 line-through">৳ 2,100</span>
    </div>
    </div>
    <button className="w-full mt-3 py-1.5 border border-gray-200 hover:border-brand hover:bg-brand hover:text-white rounded-lg text-[11px] font-bold text-ink-secondary transition-all">
                Add to Cart
              </button>
    </div>

    <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 hover:border-brand/50 hover:shadow-card-hover transition-all flex flex-col justify-between">
    <div>
    <div className="relative h-32 rounded-lg bg-gray-50 flex items-center justify-center mb-3">
    <span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-15%</span>
    <div className="w-16 h-20 rounded-xl bg-gray-900 text-white flex flex-col items-center justify-center font-bold text-[10px]">
    <span>UGREEN</span>
    <span className="text-[8px] text-orange-400">100W 4-Port</span>
    </div>
    </div>
    <span className="text-[10px] text-brand font-semibold block uppercase">GaN Pro</span>
    <h3 className="text-xs font-bold text-ink-primary line-clamp-2 mt-0.5">UGREEN Nexode 100W GaN Desktop Station</h3>
    <div className="flex items-baseline gap-1.5 mt-2">
    <span className="text-sm font-extrabold text-ink-primary">৳ 4,890</span>
    <span className="text-[11px] text-gray-400 line-through">৳ 5,800</span>
    </div>
    </div>
    <button className="w-full mt-3 py-1.5 border border-gray-200 hover:border-brand hover:bg-brand hover:text-white rounded-lg text-[11px] font-bold text-ink-secondary transition-all">
                Add to Cart
              </button>
    </div>

    <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 hover:border-brand/50 hover:shadow-card-hover transition-all flex flex-col justify-between">
    <div>
    <div className="relative h-32 rounded-lg bg-gray-50 flex items-center justify-center mb-3">
    <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-gray-200 flex flex-col items-center justify-center font-bold text-[10px]">
    <span className="text-brand">JBL</span>
    <span className="text-[8px] text-gray-500">Tune 230NC</span>
    </div>
    </div>
    <span className="text-[10px] text-brand font-semibold block uppercase">Audio</span>
    <h3 className="text-xs font-bold text-ink-primary line-clamp-2 mt-0.5">JBL Tune 230NC TWS True Wireless</h3>
    <div className="flex items-baseline gap-1.5 mt-2">
    <span className="text-sm font-extrabold text-ink-primary">৳ 6,290</span>
    <span className="text-[11px] text-gray-400 line-through">৳ 7,500</span>
    </div>
    </div>
    <button className="w-full mt-3 py-1.5 border border-gray-200 hover:border-brand hover:bg-brand hover:text-white rounded-lg text-[11px] font-bold text-ink-secondary transition-all">
                Add to Cart
              </button>
    </div>

    <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 hover:border-brand/50 hover:shadow-card-hover transition-all flex flex-col justify-between">
    <div>
    <div className="relative h-32 rounded-lg bg-gray-50 flex items-center justify-center mb-3">
    <div className="w-20 h-14 rounded-lg bg-zinc-900 text-white flex flex-col items-center justify-center font-mono text-[9px]">
    <span>20000mAh</span>
    <span className="text-orange-400">65W PD</span>
    </div>
    </div>
    <span className="text-[10px] text-brand font-semibold block uppercase">Power Bank</span>
    <h3 className="text-xs font-bold text-ink-primary line-clamp-2 mt-0.5">Baseus Adaman 65W 20,000mAh Metal</h3>
    <div className="flex items-baseline gap-1.5 mt-2">
    <span className="text-sm font-extrabold text-ink-primary">৳ 3,950</span>
    <span className="text-[11px] text-gray-400 line-through">৳ 4,600</span>
    </div>
    </div>
    <button className="w-full mt-3 py-1.5 border border-gray-200 hover:border-brand hover:bg-brand hover:text-white rounded-lg text-[11px] font-bold text-ink-secondary transition-all">
                Add to Cart
              </button>
    </div>

    <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 hover:border-brand/50 hover:shadow-card-hover transition-all flex flex-col justify-between">
    <div>
    <div className="relative h-32 rounded-lg bg-gray-50 flex items-center justify-center mb-3">
    <span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">Hot</span>
    <div className="w-16 h-16 rounded-2xl bg-zinc-900 text-white flex flex-col items-center justify-center font-bold text-[9px]">
    <span className="text-brand">Logitech</span>
    <span className="text-[8px] text-gray-400">MX Master 3S</span>
    </div>
    </div>
    <span className="text-[10px] text-brand font-semibold block uppercase">Productivity</span>
    <h3 className="text-xs font-bold text-ink-primary line-clamp-2 mt-0.5">Logitech MX Master 3S Performance Mouse</h3>
    <div className="flex items-baseline gap-1.5 mt-2">
    <span className="text-sm font-extrabold text-ink-primary">৳ 10,990</span>
    <span className="text-[11px] text-gray-400 line-through">৳ 12,500</span>
    </div>
    </div>
    <button className="w-full mt-3 py-1.5 border border-gray-200 hover:border-brand hover:bg-brand hover:text-white rounded-lg text-[11px] font-bold text-ink-secondary transition-all">
                Add to Cart
              </button>
    </div>

    <div className="bg-white rounded-xl border border-gray-200/80 p-3.5 hover:border-brand/50 hover:shadow-card-hover transition-all flex flex-col justify-between">
    <div>
    <div className="relative h-32 rounded-lg bg-gray-50 flex items-center justify-center mb-3">
    <div className="w-14 h-20 rounded-xl bg-gray-900 text-white flex flex-col items-center justify-center font-bold text-[10px]">
    <span className="text-brand">100W</span>
    <span className="text-[8px] text-gray-400">Type-C to C</span>
    </div>
    </div>
    <span className="text-[10px] text-brand font-semibold block uppercase">Cable</span>
    <h3 className="text-xs font-bold text-ink-primary line-clamp-2 mt-0.5">Anker 543 USB-C to USB-C Cable (140W)</h3>
    <div className="flex items-baseline gap-1.5 mt-2">
    <span className="text-sm font-extrabold text-ink-primary">৳ 990</span>
    <span className="text-[11px] text-gray-400 line-through">৳ 1,250</span>
    </div>
    </div>
    <button className="w-full mt-3 py-1.5 border border-gray-200 hover:border-brand hover:bg-brand hover:text-white rounded-lg text-[11px] font-bold text-ink-secondary transition-all">
                Add to Cart
              </button>
    </div>
    </div>
    </section>
  );
}
