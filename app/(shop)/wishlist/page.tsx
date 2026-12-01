import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Wishlist | NextZen",
  description: "Products you saved for later at NextZen.",
};

export default function Page() {
  return (
    <>
<div className="bg-slate-100/70 border-b border-slate-200">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
<nav className="flex items-center space-x-2 text-xs text-slate-500">
<a className="hover:text-brand transition" href="/">Home</a>
<span>/</span>
<a className="hover:text-brand transition" href="/dashboard">My Account</a>
<span>/</span>
<span className="text-slate-900 font-semibold">Wishlist</span>
</nav>
</div>
</div>
<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

<div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
<div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-brand-surface text-brand flex items-center justify-center">
<svg className="w-6 h-6 fill-brand" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
</div>
<div>
<div className="flex items-center gap-2">
<h1 className="text-2xl font-black tracking-tight text-slate-900">My Wishlist</h1>
<span className="bg-brand/10 text-brand font-bold text-xs px-2.5 py-0.5 rounded-full">(6 items)</span>
</div>
<p className="text-xs text-slate-500 mt-1">Manage your saved gadgets, monitor real-time price drops, and move products directly into your checkout cart.</p>
</div>
</div>
</div>

<div className="flex items-center flex-wrap gap-3">
<button className="bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-2xs transition">
<svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Share Wishlist</span>
</button>
<button className="bg-brand hover:bg-brand-dark text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-md shadow-brand/20 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Add All Available to Cart</span>
</button>
</div>
</div>

<div className="bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent border border-orange-200 rounded-xl p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-sm">
<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
</div>
<div className="text-xs">
<p className="font-bold text-slate-800">Instant Price Drop Alerts are Enabled</p>
<p className="text-slate-500">2 products on your wishlist recently dropped in price. We'll send SMS and email when other items drop.</p>
</div>
</div>
<div className="flex items-center gap-3 shrink-0">
<button className="text-xs font-bold text-brand hover:underline">Configure Preferences</button>
<span className="inline-flex items-center px-2 py-1 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">Active</span>
</div>
</div>

<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 border-b border-slate-200 mb-6">

<div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
<button className="bg-slate-900 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-xs">
          All Items (6)
        </button>
<button className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition">
          In Stock (5)
        </button>
<button className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition">
          On Sale (3)
        </button>
<button className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
<span>Price Dropped (2)</span>
</button>
</div>

<div className="flex items-center gap-3 w-full sm:w-auto justify-end">
<span className="text-xs text-slate-400 font-medium">Sort by:</span>
<select className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg py-1.5 pl-3 pr-8 focus:ring-brand focus:border-brand">
<option>Date Added: Newest First</option>
<option>Price: Low to High</option>
<option>Price: High to Low</option>
<option>Stock Availability</option>
</select>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

<div className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">

<div className="p-4 pb-0 flex items-start justify-between z-10">
<div className="flex flex-col gap-1.5 items-start">
<span className="bg-red-500 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md shadow-2xs">-24% OFF</span>
<span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">In Stock</span>
</div>
<button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition" title="Remove from Wishlist">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="h-52 w-full flex items-center justify-center p-6 relative">

<div className="w-32 h-36 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-xl shadow-xl flex flex-col justify-between p-3 border-t border-zinc-600">
<div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono font-bold tracking-tight">
<span>UGREEN</span>
<span className="text-brand">65W</span>
</div>
<div className="flex flex-col items-center gap-1.5 my-auto">
<div className="w-7 h-2 rounded bg-zinc-800 border border-zinc-600"></div>
<div className="w-7 h-2 rounded bg-zinc-800 border border-zinc-600"></div>
<div className="w-7 h-3 rounded bg-zinc-800 border border-zinc-600 flex items-center justify-center">
<span className="w-4 h-1 bg-amber-500/80 rounded-xs"></span>
</div>
</div>
<div className="text-[9px] text-zinc-400 text-center font-mono">GaN Fast Tech</div>
</div>
</div>

<div className="p-5 pt-2 flex-1 flex flex-col justify-between">
<div>
<div className="flex items-center gap-1 text-xs mb-1.5">
<div className="flex text-amber-400">
<span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
</div>
<span className="font-bold text-slate-700 text-xs">4.8</span>
<span className="text-slate-400 text-[11px]">(124 reviews)</span>
</div>
<h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-brand transition line-clamp-2">
              UGREEN 65W GaN Fast Charger (3-Port USB-C &amp; USB-A Foldable Plug)
            </h3>
<p className="text-xs text-slate-500 mt-1">Color: Space Gray • Universal Compatibility</p>
</div>
<div className="mt-4 pt-3 border-t border-slate-100">
<div className="flex items-baseline gap-2 mb-3">
<span className="text-xl font-extrabold text-brand">৳ 2,490</span>
<span className="text-xs font-semibold text-slate-400 line-through">৳ 3,290</span>
<span className="text-[10px] font-bold text-emerald-600 ml-auto">Save ৳ 800</span>
</div>

<div className="flex items-center gap-2">
<button className="w-full bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Move to Cart</span>
</button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-2xl border-2 border-brand/20 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">

<div className="p-4 pb-0 flex items-start justify-between z-10">
<div className="flex flex-col gap-1.5 items-start">
<span className="bg-red-500 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md shadow-2xs">-15% OFF</span>
<span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">In Stock</span>
</div>
<button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition" title="Remove from Wishlist">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="h-52 w-full flex items-center justify-center p-6 relative">

<div className="flex items-center gap-4">
<div className="w-24 h-20 bg-gradient-to-b from-white to-slate-100 rounded-3xl border border-slate-200 shadow-lg flex items-center justify-center relative">
<span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
<div className="absolute bottom-1 w-4 h-1 bg-slate-300 rounded-full"></div>
</div>
<div className="flex flex-col gap-2">
<div className="w-4 h-10 bg-white rounded-full border border-slate-200 shadow-md"></div>
<div className="w-4 h-10 bg-white rounded-full border border-slate-200 shadow-md -scale-x-100"></div>
</div>
</div>
</div>

<div className="p-5 pt-2 flex-1 flex flex-col justify-between">
<div>

<div className="mb-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Price dropped by ৳ 2,510 recently!</span>
</div>
<div className="flex items-center gap-1 text-xs mb-1.5">
<div className="flex text-amber-400">
<span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
</div>
<span className="font-bold text-slate-700 text-xs">5.0</span>
<span className="text-slate-400 text-[11px]">(840 reviews)</span>
</div>
<h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-brand transition line-clamp-2">
              Apple AirPods Pro (2nd Gen) with MagSafe Case (USB-C) Active Noise Cancelling
            </h3>
<p className="text-xs text-slate-500 mt-1">Official Apple Bangladesh Warranty</p>
</div>
<div className="mt-4 pt-3 border-t border-slate-100">
<div className="flex items-baseline gap-2 mb-3">
<span className="text-xl font-extrabold text-brand">৳ 18,990</span>
<span className="text-xs font-semibold text-slate-400 line-through">৳ 21,500</span>
<span className="text-[10px] font-bold text-emerald-600 ml-auto">Save ৳ 2,510</span>
</div>

<div className="flex items-center gap-2">
<button className="w-full bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Move to Cart</span>
</button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">

<div className="p-4 pb-0 flex items-start justify-between z-10">
<div className="flex flex-col gap-1.5 items-start">
<span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-md">Official 24M Warranty</span>
<span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">In Stock</span>
</div>
<button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition" title="Remove from Wishlist">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="h-52 w-full flex items-center justify-center p-6 relative">

<div className="w-32 h-32 rounded-full border-4 border-dashed border-teal-600 flex items-center justify-center bg-teal-50/50 shadow-inner">
<div className="w-20 h-20 rounded-full border-2 border-teal-500 flex items-center justify-center bg-white shadow-xs">
<span className="text-[10px] font-mono font-bold text-teal-800">140W PD</span>
</div>
</div>
</div>

<div className="p-5 pt-2 flex-1 flex flex-col justify-between">
<div>
<div className="flex items-center gap-1 text-xs mb-1.5">
<div className="flex text-amber-400">
<span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
</div>
<span className="font-bold text-slate-700 text-xs">4.9</span>
<span className="text-slate-400 text-[11px]">(310 reviews)</span>
</div>
<h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-brand transition line-clamp-2">
              Anker 543 Bio-Braided C-to-C Cable (140W Ultra-Fast Charge, 6ft / 1.8m)
            </h3>
<p className="text-xs text-slate-500 mt-1">Color: Natural Green • Eco-Friendly Design</p>
</div>
<div className="mt-4 pt-3 border-t border-slate-100">
<div className="flex items-baseline gap-2 mb-3">
<span className="text-xl font-extrabold text-brand">৳ 1,290</span>
<span className="text-xs font-semibold text-slate-400 line-through">৳ 1,450</span>
<span className="text-[10px] font-bold text-emerald-600 ml-auto">Save ৳ 160</span>
</div>

<div className="flex items-center gap-2">
<button className="w-full bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Move to Cart</span>
</button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">

<div className="p-4 pb-0 flex items-start justify-between z-10">
<div className="flex flex-col gap-1.5 items-start">
<span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold px-2 py-0.5 rounded-md">Free Shipping</span>
<span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">In Stock</span>
</div>
<button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition" title="Remove from Wishlist">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="h-52 w-full flex items-center justify-center p-6 relative">

<div className="relative flex flex-col items-center">
<div className="w-8 h-8 bg-zinc-800 rounded-t-lg"></div>
<div className="w-24 h-24 rounded-full bg-slate-950 border-4 border-zinc-700 shadow-xl flex items-center justify-center relative">
<div className="text-center">
<span className="text-[11px] font-mono text-emerald-400 block font-bold">10:42</span>
<span className="text-[8px] text-zinc-400 block">142 BPM</span>
</div>
<div className="absolute right-1 top-4 w-1.5 h-3 bg-zinc-600 rounded-r"></div>
</div>
<div className="w-8 h-8 bg-zinc-800 rounded-b-lg"></div>
</div>
</div>

<div className="p-5 pt-2 flex-1 flex flex-col justify-between">
<div>
<div className="flex items-center gap-1 text-xs mb-1.5">
<div className="flex text-amber-400">
<span>★</span><span>★</span><span>★</span><span>★</span><span className="text-slate-300">★</span>
</div>
<span className="font-bold text-slate-700 text-xs">4.7</span>
<span className="text-slate-400 text-[11px]">(188 reviews)</span>
</div>
<h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-brand transition line-clamp-2">
              Amazfit GTR 4 Smart Watch (Superspeed Black, Dual-Band GPS &amp; 14-Day Battery)
            </h3>
<p className="text-xs text-slate-500 mt-1">1.43" HD AMOLED Display • 150+ Sports Modes</p>
</div>
<div className="mt-4 pt-3 border-t border-slate-100">
<div className="flex items-baseline gap-2 mb-3">
<span className="text-xl font-extrabold text-brand">৳ 12,290</span>
<span className="text-xs font-semibold text-slate-400 line-through">৳ 14,500</span>
<span className="text-[10px] font-bold text-emerald-600 ml-auto">Save ৳ 2,210</span>
</div>

<div className="flex items-center gap-2">
<button className="w-full bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Move to Cart</span>
</button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">

<div className="p-4 pb-0 flex items-start justify-between z-10">
<div className="flex flex-col gap-1.5 items-start">
<span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded-md">Popular</span>
<span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">In Stock</span>
</div>
<button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition" title="Remove from Wishlist">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="h-52 w-full flex items-center justify-center p-6 relative">

<div className="w-36 h-28 bg-gradient-to-tr from-slate-900 via-neutral-900 to-slate-800 rounded-xl shadow-xl p-3 flex flex-col justify-between border border-neutral-700">
<div className="flex justify-between items-center">
<span className="text-[9px] text-zinc-400 font-mono">Baseus 100W</span>
<span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">98%</span>
</div>
<div className="text-[9px] text-zinc-500 font-mono">20,000mAh Ultra-Thin</div>
</div>
</div>

<div className="p-5 pt-2 flex-1 flex flex-col justify-between">
<div>
<div className="flex items-center gap-1 text-xs mb-1.5">
<div className="flex text-amber-400">
<span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
</div>
<span className="font-bold text-slate-700 text-xs">4.9</span>
<span className="text-slate-400 text-[11px]">(312 reviews)</span>
</div>
<h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-brand transition line-clamp-2">
              Baseus Blade 100W Ultra-Thin Laptop Power Bank 20000mAh (Dual Type-C PD)
            </h3>
<p className="text-xs text-slate-500 mt-1">Slim 18mm Profile • Charges MacBook Pro &amp; Laptops</p>
</div>
<div className="mt-4 pt-3 border-t border-slate-100">
<div className="flex items-baseline gap-2 mb-3">
<span className="text-xl font-extrabold text-brand">৳ 5,490</span>
<span className="text-xs font-semibold text-slate-400 line-through">৳ 6,200</span>
<span className="text-[10px] font-bold text-emerald-600 ml-auto">Save ৳ 710</span>
</div>

<div className="flex items-center gap-2">
<button className="w-full bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Move to Cart</span>
</button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-2xl border border-red-200 hover:border-red-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">

<div className="p-4 pb-0 flex items-start justify-between z-10">
<div className="flex flex-col gap-1.5 items-start">
<span className="bg-red-50 text-red-700 border border-red-200 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
<span>Low Stock (Only 3 left!)</span>
</span>
</div>
<button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition" title="Remove from Wishlist">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="h-52 w-full flex items-center justify-center p-6 relative">

<div className="w-24 h-36 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-3xl shadow-xl flex flex-col items-center justify-between p-2 border-t border-zinc-500">
<div className="w-4 h-8 bg-zinc-950 rounded-full border border-zinc-600 mt-2"></div>
<span className="text-[8px] font-mono text-zinc-400">logi</span>
</div>
</div>

<div className="p-5 pt-2 flex-1 flex flex-col justify-between">
<div>
<div className="flex items-center gap-1 text-xs mb-1.5">
<div className="flex text-amber-400">
<span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
</div>
<span className="font-bold text-slate-700 text-xs">4.8</span>
<span className="text-slate-400 text-[11px]">(195 reviews)</span>
</div>
<h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-brand transition line-clamp-2">
              Logitech MX Master 3S Wireless Performance Ergonomic Mouse (Quiet Clicks)
            </h3>
<p className="text-xs text-slate-500 mt-1">Color: Graphite • 8K DPI Sensor</p>
</div>
<div className="mt-4 pt-3 border-t border-slate-100">
<div className="flex items-baseline gap-2 mb-3">
<span className="text-xl font-extrabold text-brand">৳ 10,990</span>
<span className="text-xs font-semibold text-slate-400 line-through">৳ 11,800</span>
<span className="text-[10px] font-bold text-emerald-600 ml-auto">Save ৳ 810</span>
</div>

<div className="flex items-center gap-2">
<button className="w-full bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Move to Cart</span>
</button>
</div>
</div>
</div>
</div>
</div>

<div className="mt-8 bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
<div className="flex items-center gap-2 text-slate-600">
<svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Looking for accessories? Items saved here are synced across your devices while logged in.</span>
</div>
<a className="font-bold text-brand hover:underline flex items-center gap-1" href="#">
<span>Explore Trending Deals</span>
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>
</div>
</main>
<section className="bg-white border-y border-slate-200 py-8">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

<div className="flex items-center gap-4 p-3">
<div className="w-12 h-12 rounded-xl bg-orange-50 text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="font-bold text-slate-900 text-sm">100% Authentic Products</h4>
<p className="text-xs text-slate-500 mt-0.5">Direct official brand warranties</p>
</div>
</div>

<div className="flex items-center gap-4 p-3">
<div className="w-12 h-12 rounded-xl bg-orange-50 text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="font-bold text-slate-900 text-sm">Super Fast Dispatch</h4>
<p className="text-xs text-slate-500 mt-0.5">Same day &amp; next day delivery</p>
</div>
</div>

<div className="flex items-center gap-4 p-3">
<div className="w-12 h-12 rounded-xl bg-orange-50 text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="font-bold text-slate-900 text-sm">Secure Payments &amp; COD</h4>
<p className="text-xs text-slate-500 mt-0.5">bKash, Nagad, Cards &amp; Cash</p>
</div>
</div>

<div className="flex items-center gap-4 p-3">
<div className="w-12 h-12 rounded-xl bg-orange-50 text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="font-bold text-slate-900 text-sm">24/7 Tech Support</h4>
<p className="text-xs text-slate-500 mt-0.5">Dedicated expert gadget crew</p>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
