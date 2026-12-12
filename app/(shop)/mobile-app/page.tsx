import LogoutLink from "@/components/account/LogoutLink";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NextZen Mobile App | NextZen",
  description: "Shop faster with the NextZen mobile app.",
};

export default function Page() {
  return (
    <>


<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2 text-xs text-slate-500 flex items-center gap-2">
<a className="hover:text-slate-800" href="/">Home</a>
<span>/</span>
<span className="text-slate-800 font-medium">09. Mobile App Experience (Desktop View)</span>
</div>

<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12" id="app-download-section">
<div className="bg-gradient-to-br from-white via-slate-50 to-orange-50/40 rounded-3xl border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-sm relative overflow-hidden">

<div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
<div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

<div className="lg:col-span-6 space-y-7 text-left">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100/70 border border-brand-200 text-brand-600 text-xs font-bold uppercase tracking-wider">
<span className="w-2 h-2 rounded-full bg-brand-500"></span>
              NextZen Mobile App • iOS &amp; Android
            </div>
<h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Experience NextZen in Your Pocket. <br className="hidden sm:block" />
<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-amber-500">
                Faster, Smoother, Smarter.
              </span>
</h1>
<p className="text-slate-600 text-base leading-relaxed">
              Get real-time push alerts on limited flash drops, exclusive app-only 10% discounts, biometric 1-tap checkout via bKash, and live GPS courier tracking anywhere in Bangladesh.
            </p>

<div className="flex flex-wrap items-center gap-4 pt-1">

<div className="flex items-center gap-3 bg-slateDark hover:bg-black text-white px-5 py-3 rounded-2xl shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 transition-all group opacity-80 cursor-not-allowed" title="App coming soon">
<svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.16.66-2.84 1.45-.58.68-1.1 1.77-.96 2.83 1.12.09 2.22-.55 2.84-1.33z"></path></svg>
<div className="text-left">
<div className="text-[10px] text-slate-400 font-medium uppercase leading-none">Download on the</div>
<div className="text-sm font-bold tracking-tight text-white leading-tight">Apple App Store</div>
<div className="text-[10px] text-amber-400 font-semibold mt-0.5">Coming Soon</div>
</div>
</div>

<div className="flex items-center gap-3 bg-slateDark hover:bg-black text-white px-5 py-3 rounded-2xl shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 transition-all group opacity-80 cursor-not-allowed" title="App coming soon">
<svg className="w-7 h-7 fill-current" viewBox="0 0 24 24"><path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.39 0 .76.15 1.04.43l10.5 10.5-3.04 3.04L3 20.5zm12.54-7.46l2.92-2.92c.58-.58.58-1.54 0-2.12l-2.92-2.92-2.5 2.5 2.5 5.44zm-3.54 3.54l-8.96 8.96c-.28.28-.65.43-1.04.43-.83 0-1.5-.67-1.5-1.5V20.5l11.5-8.92zm0-5.16L3.5 2.54c-.28-.28-.65-.43-1.04-.43-.83 0-1.5.67-1.5 1.5v3.42l11.04 4.39z"></path></svg>
<div className="text-left">
<div className="text-[10px] text-slate-400 font-medium uppercase leading-none">GET IT ON</div>
<div className="text-sm font-bold tracking-tight text-white leading-tight">Google Play</div>
<div className="text-[10px] text-amber-400 font-semibold mt-0.5">Coming Soon</div>
</div>
</div>
</div>

<div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-4 max-w-md shadow-sm">
<div className="w-18 h-18 bg-slate-950 p-2 rounded-xl shrink-0 flex items-center justify-center">

<svg className="w-14 h-14 text-white" fill="currentColor" viewBox="0 0 24 24">
<path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 0h4v2h-4v-2zm-4-2h2v4h-2v-4zm6 6h2v2h-2v-2zm-6 2h4v2h-4v-2zm2-4h2v2h-2v-2zm2-2h2v2h-2v-2zm-4-2h2v2h-2v-2zm-6-3h2v2h-2V9zm0-4h2v2h-2V5zm3 5h2v2h-2v-2zm0-6h2v2h-2V4zm2 2h2v2h-2V6z"></path>
</svg>
</div>
<div className="text-xs">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  Quick Install APK / App
                </span>
<p className="font-bold text-slate-800 mt-1 text-sm">Scan to Download Instant App</p>
<p className="text-slate-500 text-[11px]">Point phone camera to install directly &amp; unlock promo <strong className="text-brand-600">WELCOME10</strong></p>
</div>
</div>

<div className="grid grid-cols-2 gap-3 pt-2 text-xs">
<div className="flex items-center gap-2 text-slate-700">
<svg className="w-4 h-4 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
<span>Instant Flash Drop Push Alerts</span>
</div>
<div className="flex items-center gap-2 text-slate-700">
<svg className="w-4 h-4 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
<span>App-Exclusive 2X TechPoints</span>
</div>
<div className="flex items-center gap-2 text-slate-700">
<svg className="w-4 h-4 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
<span>1-Tap bKash / Nagad Checkout</span>
</div>
<div className="flex items-center gap-2 text-slate-700">
<svg className="w-4 h-4 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
<span>Live Courier GPS Dispatch</span>
</div>
</div>
</div>

<div className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 pt-4">

<div className="w-full max-w-[280px] bg-white rounded-[38px] p-3 shadow-phone border border-slate-700/80 relative">

<div className="w-28 h-5 bg-slate-900 rounded-full mx-auto mb-2 flex items-center justify-between px-3">
<div className="phone-speaker"></div>
<div className="phone-camera"></div>
</div>

<div className="bg-slate-50 rounded-[28px] overflow-hidden border border-slate-200 text-left relative flex flex-col h-[520px]">

<div className="px-4 py-1.5 flex justify-between items-center text-[10px] font-semibold text-slate-800 bg-white border-b border-slate-100">
<span>9:41</span>
<div className="flex items-center space-x-1 text-slate-700">
<span className="text-[9px]">5G</span>
<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path></svg>
<div className="w-4 h-2 border border-slate-700 rounded-sm p-0.5 flex items-center">
<div className="bg-emerald-500 w-full h-full rounded-xs"></div>
</div>
</div>
</div>

<div className="bg-white p-3 border-b border-slate-100 space-y-2">
<div className="flex items-center justify-between">
<div className="flex items-center gap-1.5">
<div className="w-6 h-6 rounded-md bg-brand-500 text-white font-black text-xs flex items-center justify-center">N</div>
<span className="font-extrabold text-sm text-slate-900 tracking-tight">Next<span className="text-brand-500">Zen</span></span>
</div>
<div className="flex items-center space-x-2">
<div className="relative">
<svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-500 rounded-full"></span>
</div>
<svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
</div>

<div className="bg-slate-100 rounded-lg px-2.5 py-1.5 flex items-center text-[11px] text-slate-400 gap-1.5">
<svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Search tech gadgets, chargers...</span>
</div>
</div>

<div className="flex-1 overflow-y-auto no-scrollbar p-2.5 space-y-3">

<div className="bg-gradient-to-r from-brand-600 to-amber-500 rounded-xl p-3 text-white relative overflow-hidden shadow-sm">
<span className="text-[9px] uppercase font-bold tracking-wider bg-white/20 px-1.5 py-0.5 rounded">Special 50% OFF</span>
<h3 className="text-xs font-black mt-1 leading-tight">Upgrade Your <br />Everyday Tech</h3>
<p className="text-[9px] text-white/90 mt-0.5">Top GaN chargers &amp; audio gear</p>
<button className="mt-2 bg-slate-900 text-white text-[9px] font-bold px-2.5 py-1 rounded-md shadow">Shop Now</button>

<div className="absolute -right-2 -bottom-2 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
<svg className="w-9 h-9 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path></svg>
</div>
</div>

<div>
<div className="flex justify-between items-center px-1 mb-1.5">
<span className="text-[10px] font-bold text-slate-800">Categories</span>
<span className="text-[9px] text-brand-600 font-semibold">View All</span>
</div>
<div className="grid grid-cols-5 gap-1 text-center">
<div className="flex flex-col items-center">
<div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-brand-600 text-xs shadow-xs">📱</div>
<span className="text-[8px] font-medium text-slate-700 mt-1">Phones</span>
</div>
<div className="flex flex-col items-center">
<div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs shadow-xs">🎧</div>
<span className="text-[8px] font-medium text-slate-700 mt-1">Audio</span>
</div>
<div className="flex flex-col items-center">
<div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-xs shadow-xs">⚡</div>
<span className="text-[8px] font-medium text-slate-700 mt-1">Charging</span>
</div>
<div className="flex flex-col items-center">
<div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs shadow-xs">🔋</div>
<span className="text-[8px] font-medium text-slate-700 mt-1">Power</span>
</div>
<div className="flex flex-col items-center">
<div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xs shadow-xs">⌚</div>
<span className="text-[8px] font-medium text-slate-700 mt-1">Wearables</span>
</div>
</div>
</div>

<div className="bg-white rounded-xl p-2.5 border border-slate-200">
<div className="flex items-center justify-between mb-2">
<div className="flex items-center gap-1.5">
<span className="text-[10px] font-extrabold text-brand-600 uppercase">Flash Sale</span>
<span className="bg-slate-900 text-white text-[8px] font-mono px-1 py-0.5 rounded font-bold">02:14:36</span>
</div>
<span className="text-[9px] text-slate-400 font-semibold">View All</span>
</div>

<div className="grid grid-cols-2 gap-2">

<div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-left relative">
<span className="absolute top-1 right-1 text-[7px] bg-brand-500 text-white px-1 rounded font-bold">-24%</span>
<div className="h-14 flex items-center justify-center text-2xl">🎧</div>
<p className="text-[9px] font-bold text-slate-800 truncate mt-1">AirPods Pro (2nd)</p>
<p className="text-[10px] font-extrabold text-brand-600">৳ 18,990</p>
</div>

<div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-left relative">
<span className="absolute top-1 right-1 text-[7px] bg-brand-500 text-white px-1 rounded font-bold">-18%</span>
<div className="h-14 flex items-center justify-center text-2xl">⌚</div>
<p className="text-[9px] font-bold text-slate-800 truncate mt-1">Ultra Tech Watch</p>
<p className="text-[10px] font-extrabold text-brand-600">৳ 11,990</p>
</div>
</div>
</div>
</div>

<nav className="bg-white border-t border-slate-200 px-3 py-2 flex justify-between items-center text-slate-400 text-[9px]">
<div className="flex flex-col items-center text-brand-600 font-bold">
<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
<span>Home</span>
</div>
<div className="flex flex-col items-center hover:text-slate-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Categories</span>
</div>
<div className="flex flex-col items-center hover:text-slate-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Search</span>
</div>
<div className="flex flex-col items-center relative hover:text-slate-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span className="absolute -top-1 right-1 w-3 h-3 bg-brand-500 text-white rounded-full text-[7px] flex items-center justify-center font-bold">3</span>
<span>Cart</span>
</div>
<div className="flex flex-col items-center hover:text-slate-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Account</span>
</div>
</nav>

<div className="w-24 h-1 bg-slate-300 rounded-full mx-auto my-1"></div>
</div>
</div>

<div className="w-full max-w-[280px] bg-white rounded-[38px] p-3 shadow-phone border border-slate-700/80 relative">

<div className="w-28 h-5 bg-slate-900 rounded-full mx-auto mb-2 flex items-center justify-between px-3">
<div className="phone-speaker"></div>
<div className="phone-camera"></div>
</div>

<div className="bg-white rounded-[28px] overflow-hidden border border-slate-200 text-left relative flex flex-col h-[520px]">

<div className="px-4 py-1.5 flex justify-between items-center text-[10px] font-semibold text-slate-800 bg-white border-b border-slate-100">
<span>9:41</span>
<div className="flex items-center space-x-1 text-slate-700">
<span className="text-[9px]">5G</span>
<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path></svg>
<div className="w-4 h-2 border border-slate-700 rounded-sm p-0.5 flex items-center">
<div className="bg-emerald-500 w-full h-full rounded-xs"></div>
</div>
</div>
</div>

<div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
<div className="flex items-center gap-2.5">
<div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-500 to-amber-500 p-0.5 shadow-sm">
<div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xs text-brand-600">
                        RA
                      </div>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900 leading-tight">Rahim Ahmed</h4>
<p className="text-[9px] text-slate-500">rahim@nextzen.com</p>
<span className="inline-block mt-0.5 px-1.5 py-0.2 rounded text-[8px] font-semibold bg-brand-100 text-brand-700">Pro VIP Tier</span>
</div>
</div>
<button className="text-slate-400 hover:text-slate-600 p-1">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1 text-slate-700 text-[11px]">
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/order-tracking">
<div className="flex items-center gap-2.5">
<span className="text-brand-500">📦</span>
<span>My Orders</span>
</div>
<span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">12</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/wishlist">
<div className="flex items-center gap-2.5">
<span className="text-rose-500">❤️</span>
<span>Wishlist</span>
</div>
<span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">6</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/compare">
<div className="flex items-center gap-2.5">
<span className="text-blue-500">⚖️</span>
<span>Compare Gadgets</span>
</div>
<span className="text-slate-400">›</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/dashboard">
<div className="flex items-center gap-2.5">
<span className="text-amber-500">⭐</span>
<span>My Reviews</span>
</div>
<span className="text-slate-400">›</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg bg-brand-50/50 hover:bg-brand-50 text-brand-700 font-semibold transition" href="/techpoints">
<div className="flex items-center gap-2.5">
<span className="text-brand-500">🪙</span>
<span>TechPoints</span>
</div>
<span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-brand-500 text-white">2,450 pts</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/coupons">
<div className="flex items-center gap-2.5">
<span className="text-emerald-500">🎟️</span>
<span>Coupons</span>
</div>
<span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">3 Valid</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/notifications">
<div className="flex items-center gap-2.5">
<span className="text-purple-500">🔔</span>
<span>Notifications</span>
</div>
<span className="w-2 h-2 rounded-full bg-brand-500"></span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/dashboard">
<div className="flex items-center gap-2.5">
<span className="text-slate-600">📍</span>
<span>Delivery Addresses</span>
</div>
<span className="text-slate-400">›</span>
</a>
<a className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition font-medium" href="/payment-options">
<div className="flex items-center gap-2.5">
<span className="text-slate-600">💳</span>
<span>Payment Methods</span>
</div>
<span className="text-slate-400">›</span>
</a>

<div className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 text-white my-2">
<div className="text-[9px] uppercase font-bold tracking-wider">VIP App Perk</div>
<div className="text-xs font-black mt-0.5">Get 10% OFF</div>
<p className="text-[8px] text-white/90">Use code: <span className="font-mono font-bold underline">WELCOME10</span></p>
</div>

<div className="pt-1">
<LogoutLink className="flex items-center gap-2 px-2 py-1.5 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 rounded-lg w-full text-left">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Logout Account</span>
</LogoutLink>
</div>
</div>

<div className="w-24 h-1 bg-slate-300 rounded-full mx-auto my-1"></div>
</div>
</div>
</div>
</div>
</div>
</section>
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" data-purpose="app-benefits">
<div className="text-center max-w-2xl mx-auto mb-10">
<h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Why Over 45,000+ Gadget Enthusiasts Choose Our App</h2>
<p className="text-slate-600 text-sm mt-2">Engineered specifically for Dhaka, Chittagong, and fast gadget deliveries across all 64 districts of Bangladesh.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

<div className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:shadow-lg hover:border-brand-300 transition-all group">
<div className="w-12 h-12 rounded-xl bg-orange-100 text-brand-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
            ⚡
          </div>
<h3 className="font-bold text-slate-900 text-base mb-1.5">Flash Drop Push Alerts</h3>
<p className="text-slate-600 text-xs leading-relaxed">
            Get instant phone notifications the second new 65W GaN fast chargers or flagship earbuds drop, beating website sellouts.
          </p>
</div>

<div className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:shadow-lg hover:border-brand-300 transition-all group">
<div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
            🔐
          </div>
<h3 className="font-bold text-slate-900 text-base mb-1.5">Biometric 1-Tap Checkout</h3>
<p className="text-slate-600 text-xs leading-relaxed">
            Fast FaceID and fingerprint tokenization with saved bKash, Nagad, or credit cards for 10-second ultra-safe ordering.
          </p>
</div>

<div className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:shadow-lg hover:border-brand-300 transition-all group">
<div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
            📍
          </div>
<h3 className="font-bold text-slate-900 text-base mb-1.5">Live Courier GPS Tracking</h3>
<p className="text-slate-600 text-xs leading-relaxed">
            Track your rider live on Dhaka metro maps with precise ETA down to the minute. No more blind waiting on dispatch.
          </p>
</div>

<div className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:shadow-lg hover:border-brand-300 transition-all group">
<div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
            🎁
          </div>
<h3 className="font-bold text-slate-900 text-base mb-1.5">2X NextZen TechPoints</h3>
<p className="text-slate-600 text-xs leading-relaxed">
            Earn double points on every app purchase. Turn your points directly into instant cashback discounts on upcoming tech orders.
          </p>
</div>
</div>
</section>
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6" data-purpose="trust-badges">
<div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
<div className="flex flex-col items-center">
<span className="text-2xl mb-1">🛡️</span>
<span className="font-bold text-slate-900 text-xs">100% Authentic Products</span>
<span className="text-slate-500 text-[11px]">Official brand warranties</span>
</div>
<div className="flex flex-col items-center">
<span className="text-2xl mb-1">⚡</span>
<span className="font-bold text-slate-900 text-xs">Super Fast Dispatch</span>
<span className="text-slate-500 text-[11px]">Within 24-48 hrs in Dhaka</span>
</div>
<div className="flex flex-col items-center">
<span className="text-2xl mb-1">💳</span>
<span className="font-bold text-slate-900 text-xs">Secure Payments &amp; COD</span>
<span className="text-slate-500 text-[11px]">bKash, Cards, Cash on Delivery</span>
</div>
<div className="flex flex-col items-center">
<span className="text-2xl mb-1">🎧</span>
<span className="font-bold text-slate-900 text-xs">24/7 Tech Support</span>
<span className="text-slate-500 text-[11px]">Real tech engineers online</span>
</div>
</div>
</section>
    </>
  );
}
