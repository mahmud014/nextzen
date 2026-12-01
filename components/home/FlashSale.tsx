"use client";

import { useEffect, useState } from "react";

export default function FlashSale() {
  const [t, setT] = useState({ h: 2, m: 14, s: 36 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      setT({ h: Math.floor(diff / 3600), m: Math.floor((diff % 3600) / 60), s: diff % 60 });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-subtle" data-purpose="flash-sale-container">

    <div className="flex items-center justify-between pb-5 border-b border-gray-100">
    <div className="flex items-center gap-4">
    <div className="flex items-center gap-2">
    <span className="px-2.5 py-1 bg-brand text-white font-black text-xs uppercase tracking-wider rounded-lg">Flash Sale</span>
    <h2 className="text-lg font-bold text-ink-primary">Deals of the Day</h2>
    </div>

    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-800" data-purpose="countdown-clock">
    <span className="text-gray-400 text-xs font-sans font-medium mr-1">Ends in:</span>
    <div className="bg-gray-900 text-white px-2 py-1 rounded-md">{pad(t.h)}</div>
    <span className="text-brand font-bold">:</span>
    <div className="bg-gray-900 text-white px-2 py-1 rounded-md">{pad(t.m)}</div>
    <span className="text-brand font-bold">:</span>
    <div className="bg-brand text-white px-2 py-1 rounded-md animate-pulse">{pad(t.s)}</div>
    </div>
    </div>
    <a className="text-xs font-bold text-brand hover:text-brand-hover flex items-center gap-1" href="/shop">
              View All Flash Deals
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </a>
    </div>

    <div className="grid grid-cols-4 gap-5 pt-6">

    <div className="group bg-white rounded-xl border border-gray-200/80 p-4 hover:border-brand/60 hover:shadow-card-hover transition-all flex flex-col justify-between relative">

    <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full z-10">-22%</span>
    <button className="absolute top-3 right-3 text-gray-300 hover:text-brand transition-colors z-10">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" fillRule="evenodd"></path></svg>
    </button>

    <div className="h-44 rounded-lg bg-gray-50 flex items-center justify-center mb-3 group-hover:scale-102 transition-transform relative overflow-hidden">
    <div className="w-24 h-24 rounded-2xl bg-white shadow-md border border-gray-100 flex flex-col items-center justify-center text-center p-2">
    <svg className="w-10 h-10 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path></svg>
    <span className="text-[9px] font-bold text-gray-400 mt-1">ANC Gen 2</span>
    </div>
    </div>
    <div>
    <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
    <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-gray-300">★</span>
    <span className="text-[10px] font-semibold text-gray-500 ml-1">(128)</span>
    </div>
    <h3 className="text-xs font-bold text-ink-primary group-hover:text-brand line-clamp-1">Apple AirPods Pro (2nd Gen)</h3>
    <p className="text-[11px] text-gray-400">USB-C MagSafe Case, ANC</p>
    <div className="flex items-baseline gap-2 mt-2">
    <span className="text-base font-extrabold text-brand">৳ 18,990</span>
    <span className="text-xs text-gray-400 line-through font-medium">৳ 24,500</span>
    </div>

    <div className="mt-3">
    <div className="flex justify-between text-[10px] font-semibold text-gray-500 mb-1">
    <span>Sold: 42</span>
    <span className="text-brand">84% Claimed</span>
    </div>
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
    <div className="h-full bg-brand rounded-full" style={{ width: "84%" }}></div>
    </div>
    </div>

    <button className="w-full mt-3.5 py-2 bg-gray-900 hover:bg-brand text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  Add to Cart
                </button>
    </div>
    </div>

    <div className="group bg-white rounded-xl border border-gray-200/80 p-4 hover:border-brand/60 hover:shadow-card-hover transition-all flex flex-col justify-between relative">
    <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full z-10">-35%</span>
    <button className="absolute top-3 right-3 text-gray-300 hover:text-brand transition-colors z-10">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" fillRule="evenodd"></path></svg>
    </button>
    <div className="h-44 rounded-lg bg-gray-50 flex items-center justify-center mb-3 group-hover:scale-102 transition-transform relative">
    <div className="w-20 h-28 rounded-xl bg-zinc-900 shadow-md border border-gray-700 flex flex-col items-center justify-between p-2">
    <div className="w-full flex justify-end"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span></div>
    <span className="text-xs font-mono font-bold text-white">MagSafe</span>
    <span className="text-[8px] text-gray-400">10,000mAh</span>
    </div>
    </div>
    <div>
    <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
    <span className="text-[10px] font-semibold text-gray-500 ml-1">(94)</span>
    </div>
    <h3 className="text-xs font-bold text-ink-primary group-hover:text-brand line-clamp-1">Baseus Blade Magnetic 10000mAh</h3>
    <p className="text-[11px] text-gray-400">Wireless 20W PD SuperCharge</p>
    <div className="flex items-baseline gap-2 mt-2">
    <span className="text-base font-extrabold text-brand">৳ 3,290</span>
    <span className="text-xs text-gray-400 line-through font-medium">৳ 4,800</span>
    </div>
    <div className="mt-3">
    <div className="flex justify-between text-[10px] font-semibold text-gray-500 mb-1">
    <span>Sold: 61</span>
    <span className="text-brand">92% Claimed</span>
    </div>
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
    <div className="h-full bg-brand rounded-full" style={{ width: "92%" }}></div>
    </div>
    </div>
    <button className="w-full mt-3.5 py-2 bg-gray-900 hover:bg-brand text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  Add to Cart
                </button>
    </div>
    </div>

    <div className="group bg-white rounded-xl border border-gray-200/80 p-4 hover:border-brand/60 hover:shadow-card-hover transition-all flex flex-col justify-between relative">
    <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full z-10">-18%</span>
    <button className="absolute top-3 right-3 text-gray-300 hover:text-brand transition-colors z-10">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" fillRule="evenodd"></path></svg>
    </button>
    <div className="h-44 rounded-lg bg-gray-50 flex items-center justify-center mb-3 group-hover:scale-102 transition-transform relative">
    <div className="w-20 h-20 rounded-2xl bg-zinc-900 shadow-md border border-gray-700 flex flex-col items-center justify-center p-2 text-center">
    <span className="text-xs font-bold text-orange-400">UGREEN</span>
    <span className="text-[9px] font-mono text-white mt-1">65W Nexode</span>
    </div>
    </div>
    <div>
    <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
    <span className="text-[10px] font-semibold text-gray-500 ml-1">(210)</span>
    </div>
    <h3 className="text-xs font-bold text-ink-primary group-hover:text-brand line-clamp-1">UGREEN 65W GaN Fast Charger</h3>
    <p className="text-[11px] text-gray-400">3-Port Type-C &amp; USB Wall Adapter</p>
    <div className="flex items-baseline gap-2 mt-2">
    <span className="text-base font-extrabold text-brand">৳ 2,490</span>
    <span className="text-xs text-gray-400 line-through font-medium">৳ 3,100</span>
    </div>
    <div className="mt-3">
    <div className="flex justify-between text-[10px] font-semibold text-gray-500 mb-1">
    <span>Sold: 118</span>
    <span className="text-brand">78% Claimed</span>
    </div>
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
    <div className="h-full bg-brand rounded-full" style={{ width: "78%" }}></div>
    </div>
    </div>
    <button className="w-full mt-3.5 py-2 bg-gray-900 hover:bg-brand text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  Add to Cart
                </button>
    </div>
    </div>

    <div className="group bg-white rounded-xl border border-gray-200/80 p-4 hover:border-brand/60 hover:shadow-card-hover transition-all flex flex-col justify-between relative">
    <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full z-10">-27%</span>
    <button className="absolute top-3 right-3 text-gray-300 hover:text-brand transition-colors z-10">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" fillRule="evenodd"></path></svg>
    </button>
    <div className="h-44 rounded-lg bg-gray-50 flex items-center justify-center mb-3 group-hover:scale-102 transition-transform relative">
    <div className="w-20 h-24 rounded-2xl bg-zinc-950 shadow-md border border-gray-800 flex flex-col items-center justify-center p-2 text-center">
    <div className="w-10 h-10 rounded-full border border-brand/50 flex items-center justify-center mb-1">
    <span className="text-[9px] font-bold text-white">AMOLED</span>
    </div>
    <span className="text-[9px] font-semibold text-gray-400">Amazfit BIP</span>
    </div>
    </div>
    <div>
    <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
    <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-gray-300">★</span>
    <span className="text-[10px] font-semibold text-gray-500 ml-1">(73)</span>
    </div>
    <h3 className="text-xs font-bold text-ink-primary group-hover:text-brand line-clamp-1">Amazfit Active Smartwatch</h3>
    <p className="text-[11px] text-gray-400">1.75" HD AMOLED, Bluetooth Calling</p>
    <div className="flex items-baseline gap-2 mt-2">
    <span className="text-base font-extrabold text-brand">৳ 7,490</span>
    <span className="text-xs text-gray-400 line-through font-medium">৳ 9,800</span>
    </div>
    <div className="mt-3">
    <div className="flex justify-between text-[10px] font-semibold text-gray-500 mb-1">
    <span>Sold: 37</span>
    <span className="text-brand">62% Claimed</span>
    </div>
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
    <div className="h-full bg-brand rounded-full" style={{ width: "62%" }}></div>
    </div>
    </div>
    <button className="w-full mt-3.5 py-2 bg-gray-900 hover:bg-brand text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  Add to Cart
                </button>
    </div>
    </div>
    </div>
    </section>
  );
}
