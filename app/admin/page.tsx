import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | NextZen",
  description: "NextZen admin dashboard.",
};

export default function Page() {
  return (
    <>
<div className="flex h-screen overflow-hidden font-sans text-slate-800 antialiased">
<aside className="w-64 bg-sidebar-bg flex flex-col shrink-0 border-r border-slate-800 text-slate-300 select-none z-30 transition-all duration-300" data-purpose="admin-sidebar">

<div className="h-16 flex items-center px-6 gap-3 border-b border-sidebar-border bg-slate-900/60">
<div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-orange-400 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-500/20">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
</svg>
</div>
<div>
<div className="flex items-center gap-1.5">
<span className="text-white font-bold tracking-tight text-base">Next<span className="text-brand-500">Zen</span></span>
<span className="text-[10px] uppercase font-semibold tracking-wider bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">OS</span>
</div>
<p className="text-[11px] text-slate-400">Commerce Admin</p>
</div>
</div>

<nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
<div className="px-3 pb-2 text-[10px] font-semibold text-slate-300 uppercase tracking-wider">Main Navigation</div>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-brand-500 text-white font-medium shadow-md shadow-brand-500/20 text-sm group" href="/dashboard">
<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Dashboard</span>
<span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
</a>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/admin">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Products</span>
<span className="text-xs bg-slate-800 text-slate-300 py-0.5 px-2 rounded-full border border-slate-700">2,481</span>
</a>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/admin">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Orders</span>
<span className="text-xs bg-emerald-500/20 text-emerald-400 font-semibold py-0.5 px-2 rounded-full border border-emerald-500/30">14 new</span>
</a>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/admin">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Customers</span>
</a>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/admin">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Inventory</span>
<span className="w-2 h-2 rounded-full bg-amber-400"></span>
</a>
<div className="px-3 pt-4 pb-2 text-[10px] font-semibold text-slate-300 uppercase tracking-wider">Reports &amp; Config</div>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/admin">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Analytics</span>
</a>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/coupons">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Coupons</span>
</a>

<a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-sm group transition-colors" href="/settings">
<svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="flex-1">Settings</span>
</a>
</nav>

<div className="p-3 border-t border-sidebar-border bg-slate-900/80">
<div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors">
<div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center font-semibold text-white text-xs ring-2 ring-brand-500/50">
          RA
        </div>
<div className="flex-1 min-w-0">
<p className="text-xs font-semibold text-white truncate">Rahim Ahmed</p>
<p className="text-[11px] text-slate-300 truncate">admin@nextzen.com</p>
</div>
<button aria-label="Logout" className="text-slate-300 hover:text-rose-400 p-1 rounded" title="Logout">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</div>
</aside>
<div className="flex-1 flex flex-col h-full overflow-hidden">

<header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 z-20" data-purpose="workbench-header">

<div className="flex items-center gap-4">
<div>
<h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
<div className="flex items-center gap-2 mt-0.5">
<span className="inline-block w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100"></span>
<span className="text-xs font-medium text-slate-500">Live Store: <span className="text-slate-700 font-semibold">nextzen.com.bd</span> (Operational)</span>
</div>
</div>
</div>

<div className="flex items-center gap-3">

<div className="relative w-64 md:w-80">
<span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</span>
<input className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all" placeholder="Search SKU, customer, or order #..." type="text" />
</div>

<div className="relative">
<select className="text-xs font-semibold bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer shadow-sm">
<option>Last 7 Days (Sep 5 - Sep 11)</option>
<option>This Month (Sep 2026)</option>
<option>Last 30 Days</option>
<option>All Time</option>
</select>
</div>

<a className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition" href="/" target="_blank">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span>Live Store</span>
</a>

<button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition" title="Notifications">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-500 rounded-full ring-2 ring-white"></span>
</button>

<button className="flex items-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white font-medium text-xs px-3.5 py-2 rounded-lg shadow-sm shadow-brand-500/30 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span>Add Product</span>
</button>
</div>
</header>

<main className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-purpose="kpi-metric-cards">

<div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs metric-card-gradient relative overflow-hidden group hover:border-brand-500/40 transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Revenue</span>
<span className="p-2 rounded-lg bg-orange-50 text-brand-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</span>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-2xl font-black text-slate-900 tracking-tight">৳ 845,290</span>
</div>
<div className="mt-2 flex items-center gap-1.5 text-xs">
<span className="inline-flex items-center font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
<svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M5 10l7-7m0 0l7 7m-7-7v18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
</svg>
              12.4%
            </span>
<span className="text-slate-400">vs last 7 days</span>
</div>

<div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-amber-500"></div>
</div>

<div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs metric-card-gradient relative overflow-hidden group hover:border-blue-500/40 transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Orders Received</span>
<span className="p-2 rounded-lg bg-blue-50 text-blue-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</span>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-2xl font-black text-slate-900 tracking-tight">1,284</span>
</div>
<div className="mt-2 flex items-center gap-1.5 text-xs">
<span className="inline-flex items-center font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
<svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M5 10l7-7m0 0l7 7m-7-7v18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
</svg>
              8.2%
            </span>
<span className="text-slate-400">14 pending fulfillment</span>
</div>
<div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500"></div>
</div>

<div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs metric-card-gradient relative overflow-hidden group hover:border-emerald-500/40 transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Customers</span>
<span className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</span>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-2xl font-black text-slate-900 tracking-tight">8,942</span>
</div>
<div className="mt-2 flex items-center gap-1.5 text-xs">
<span className="inline-flex items-center font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
<svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M5 10l7-7m0 0l7 7m-7-7v18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
</svg>
              15.6%
            </span>
<span className="text-slate-400">+142 this week</span>
</div>
<div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500"></div>
</div>

<div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs metric-card-gradient relative overflow-hidden group hover:border-purple-500/40 transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active SKUs</span>
<span className="p-2 rounded-lg bg-purple-50 text-purple-600">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</span>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-2xl font-black text-slate-900 tracking-tight">2,481</span>
</div>
<div className="mt-2 flex items-center gap-1.5 text-xs">
<span className="inline-flex items-center font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
<svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M5 10l7-7m0 0l7 7m-7-7v18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
</svg>
              6.0%
            </span>
<span className="text-rose-500 font-semibold">4 low in stock</span>
</div>
<div className="absolute bottom-0 left-0 right-0 h-1 bg-purple-500"></div>
</div>
</section>

<section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

<div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
<div>

<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
<div>
<h2 className="text-base font-bold text-slate-900">Sales Overview</h2>
<p className="text-xs text-slate-500">Daily gross revenue and order frequency trajectory</p>
</div>
<div className="flex items-center gap-2">
<div className="inline-flex p-0.5 bg-slate-100 rounded-lg text-xs font-semibold text-slate-600">
<button className="px-2.5 py-1 bg-white text-slate-900 rounded-md shadow-xs">Revenue</button>
<button className="px-2.5 py-1 text-slate-500 hover:text-slate-900">Volume</button>
<button className="px-2.5 py-1 text-slate-500 hover:text-slate-900">Profit</button>
</div>
<button className="p-1.5 text-slate-400 hover:text-slate-600 border border-slate-200 rounded-md" title="Export Chart">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</div>

<div className="flex items-center gap-6 py-3">
<div>
<span className="text-[11px] font-medium text-slate-400 uppercase">Avg. Daily Revenue</span>
<p className="text-lg font-bold text-slate-800">৳ 120,755</p>
</div>
<div className="h-8 w-px bg-slate-200"></div>
<div>
<span className="text-[11px] font-medium text-slate-400 uppercase">Peak Day (Sat)</span>
<p className="text-lg font-bold text-brand-600">৳ 142,500</p>
</div>
<div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
<div className="hidden sm:block">
<span className="text-[11px] font-medium text-slate-400 uppercase">Conversion Rate</span>
<p className="text-lg font-bold text-emerald-600">3.84%</p>
</div>
</div>

<div className="relative w-full h-56 pt-2 select-none">

<div className="absolute left-[70%] top-6 -translate-x-1/2 bg-slate-900 text-white text-[11px] font-bold py-1 px-2.5 rounded shadow-lg flex items-center gap-1 pointer-events-none z-10">
<span>Peak: ৳ 142,500</span>
<span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-ping"></span>
</div>
<svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 700 200">
<defs>

<linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stopColor="#f0441e" stopOpacity="0.32"></stop>
<stop offset="60%" stopColor="#f0441e" stopOpacity="0.08"></stop>
<stop offset="100%" stopColor="#f0441e" stopOpacity="0.00"></stop>
</linearGradient>
</defs>

<line className="chart-grid-line" strokeWidth="1" x1="0" x2="700" y1="20" y2="20"></line>
<line className="chart-grid-line" strokeWidth="1" x1="0" x2="700" y1="70" y2="70"></line>
<line className="chart-grid-line" strokeWidth="1" x1="0" x2="700" y1="120" y2="120"></line>
<line className="chart-grid-line" strokeWidth="1" x1="0" x2="700" y1="170" y2="170"></line>

<path d="M 0,140 
                     C 60,130 90,150 140,110 
                     C 190,70 230,120 280,90 
                     C 330,60 380,85 430,65 
                     C 480,45 520,30 570,25 
                     C 620,20 660,70 700,50 
                     L 700,180 L 0,180 Z" fill="url(#revenueGradient)"></path>

<path d="M 0,140 
                     C 60,130 90,150 140,110 
                     C 190,70 230,120 280,90 
                     C 330,60 380,85 430,65 
                     C 480,45 520,30 570,25 
                     C 620,20 660,70 700,50" fill="none" stroke="#f0441e" strokeLinecap="round" strokeWidth="3"></path>

<circle cx="570" cy="25" fill="#f0441e" r="5" stroke="#ffffff" strokeWidth="3"></circle>

<circle cx="140" cy="110" fill="#ffffff" r="3.5" stroke="#f0441e" strokeWidth="2"></circle>
<circle cx="280" cy="90" fill="#ffffff" r="3.5" stroke="#f0441e" strokeWidth="2"></circle>
<circle cx="430" cy="65" fill="#ffffff" r="3.5" stroke="#f0441e" strokeWidth="2"></circle>
</svg>
</div>
</div>

<div className="flex justify-between text-slate-400 text-xs font-semibold pt-2 border-t border-slate-100 px-1">
<span>05 Sep (Mon)</span>
<span>06 Sep (Tue)</span>
<span>07 Sep (Wed)</span>
<span>08 Sep (Thu)</span>
<span>09 Sep (Fri)</span>
<span className="text-brand-600 font-bold">10 Sep (Sat)</span>
<span>11 Sep (Sun)</span>
</div>
</div>

<div className="space-y-6 flex flex-col justify-between">

<div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs">
<div className="flex items-center justify-between pb-3 border-b border-slate-100">
<h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
<span>Top Products</span>
<span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-full">This Week</span>
</h2>
<a className="text-xs font-medium text-brand-600 hover:text-brand-700" href="/admin">View All</a>
</div>
<div className="divide-y divide-slate-100 mt-2">

<div className="py-2.5 flex items-center justify-between text-xs">
<div className="flex items-center gap-2.5 min-w-0">
<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 font-semibold text-xs shrink-0">
                    📱
                  </div>
<div className="truncate">
<p className="font-semibold text-slate-900 truncate">iPhone 15 Case</p>
<p className="text-slate-400 text-[11px]">৳ 1,290 avg</p>
</div>
</div>
<div className="text-right shrink-0 pl-2">
<span className="font-bold text-slate-800">342 sold</span>
<p className="text-[11px] text-emerald-600 font-medium">৳ 441,180</p>
</div>
</div>

<div className="py-2.5 flex items-center justify-between text-xs">
<div className="flex items-center gap-2.5 min-w-0">
<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 font-semibold text-xs shrink-0">
                    ⚡
                  </div>
<div className="truncate">
<p className="font-semibold text-slate-900 truncate">UGREEN 65W GaN Charger</p>
<p className="text-slate-400 text-[11px]">৳ 2,490 avg</p>
</div>
</div>
<div className="text-right shrink-0 pl-2">
<span className="font-bold text-slate-800">288 sold</span>
<p className="text-[11px] text-emerald-600 font-medium">৳ 717,120</p>
</div>
</div>

<div className="py-2.5 flex items-center justify-between text-xs">
<div className="flex items-center gap-2.5 min-w-0">
<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 font-semibold text-xs shrink-0">
                    🎧
                  </div>
<div className="truncate">
<p className="font-semibold text-slate-900 truncate">AirPods Pro (2nd Gen)</p>
<p className="text-slate-400 text-[11px]">৳ 18,990 avg</p>
</div>
</div>
<div className="text-right shrink-0 pl-2">
<span className="font-bold text-slate-800">241 sold</span>
<p className="text-[11px] text-emerald-600 font-medium">৳ 4.57M</p>
</div>
</div>

<div className="py-2.5 flex items-center justify-between text-xs">
<div className="flex items-center gap-2.5 min-w-0">
<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 font-semibold text-xs shrink-0">
                    🖱️
                  </div>
<div className="truncate">
<p className="font-semibold text-slate-900 truncate">Gaming Mouse Wireless</p>
<p className="text-slate-400 text-[11px]">৳ 3,250 avg</p>
</div>
</div>
<div className="text-right shrink-0 pl-2">
<span className="font-bold text-slate-800">180 sold</span>
<p className="text-[11px] text-emerald-600 font-medium">৳ 585,000</p>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-xl border border-amber-200/80 p-5 shadow-xs bg-amber-50/20">
<div className="flex items-center justify-between pb-2">
<h2 className="text-sm font-bold text-amber-900 flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
<span>Low Stock Alert</span>
</h2>
<button className="text-xs font-semibold text-brand-600 hover:text-brand-700">+ Restock All</button>
</div>
<div className="space-y-2 mt-2">
<div className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-amber-100 shadow-2xs">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
<span className="font-semibold text-slate-800">AirPods Pro</span>
</div>
<span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded text-[11px]">8 left (Critical)</span>
</div>
<div className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-amber-100 shadow-2xs">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
<span className="font-semibold text-slate-800">USB-C to Lightning Cable</span>
</div>
<span className="font-bold text-white bg-rose-600 px-2 py-0.5 rounded text-[11px]">0 (Out of stock)</span>
</div>
<div className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-amber-100 shadow-2xs">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
<span className="font-semibold text-slate-800">Anker PowerBank 20000mAh</span>
</div>
<span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[11px]">12 left</span>
</div>
</div>
</div>
</div>
</section>

<section className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden" data-purpose="recent-orders-table">

<div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
<div>
<h2 className="text-base font-bold text-slate-900">Recent Orders</h2>
<p className="text-xs text-slate-500">Real-time incoming customer transactions across Bangladesh</p>
</div>
<div className="flex flex-wrap items-center gap-2">

<div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs font-semibold">
<button className="px-3 py-1 bg-white text-slate-900 rounded-md shadow-xs">All (128)</button>
<button className="px-3 py-1 text-slate-500 hover:text-slate-900">Processing (14)</button>
<button className="px-3 py-1 text-slate-500 hover:text-slate-900">Shipped (42)</button>
<button className="px-3 py-1 text-slate-500 hover:text-slate-900">Delivered (68)</button>
<button className="px-3 py-1 text-slate-500 hover:text-slate-900">Cancelled (4)</button>
</div>

<button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition shadow-2xs">
<svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<span>Export CSV</span>
</button>
</div>
</div>

<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
<th className="py-3 px-4">Order ID</th>
<th className="py-3 px-4">Customer</th>
<th className="py-3 px-4">Status</th>
<th className="py-3 px-4">Date &amp; Time</th>
<th className="py-3 px-4">Payment</th>
<th className="py-3 px-4 text-right">Amount</th>
<th className="py-3 px-4 text-center">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-slate-100 text-xs font-normal text-slate-700">

<tr className="hover:bg-slate-50/80 transition-colors">
<td className="py-3.5 px-4 font-bold text-brand-600">
<a className="hover:underline" href="/order-tracking">#NZ10284</a>
</td>
<td className="py-3.5 px-4">
<div className="flex items-center gap-2.5">
<div className="w-7 h-7 rounded-full bg-orange-100 text-brand-700 font-bold flex items-center justify-center text-[10px]">
                      RA
                    </div>
<div>
<p className="font-bold text-slate-900 leading-tight">Rahim Ahmed</p>
<p className="text-[11px] text-slate-400">01712-***890 • Dhaka</p>
</div>
</div>
</td>
<td className="py-3.5 px-4">
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    ● Delivered
                  </span>
</td>
<td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                  11 Sep 2026, 08:52 AM
                </td>
<td className="py-3.5 px-4">
<span className="font-medium text-slate-800">bKash</span>
<span className="text-[10px] text-emerald-600 block font-semibold">Paid (Auth: 89X2)</span>
</td>
<td className="py-3.5 px-4 text-right font-bold text-slate-900 text-sm">
                  ৳ 4,550
                </td>
<td className="py-3.5 px-4 text-center">
<div className="flex items-center justify-center gap-1.5">
<button className="p-1 hover:text-brand-600 text-slate-400" title="View Details">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
<button className="p-1 hover:text-slate-800 text-slate-400" title="Print Invoice">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</td>
</tr>

<tr className="hover:bg-slate-50/80 transition-colors">
<td className="py-3.5 px-4 font-bold text-brand-600">
<a className="hover:underline" href="/order-tracking">#NZ10283</a>
</td>
<td className="py-3.5 px-4">
<div className="flex items-center gap-2.5">
<div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px]">
                      SI
                    </div>
<div>
<p className="font-bold text-slate-900 leading-tight">Sadia Islam</p>
<p className="text-[11px] text-slate-400">01823-***112 • Chattogram</p>
</div>
</div>
</td>
<td className="py-3.5 px-4">
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    ● Shipped
                  </span>
</td>
<td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                  11 Sep 2026, 08:30 AM
                </td>
<td className="py-3.5 px-4">
<span className="font-medium text-slate-800">Cash On Delivery</span>
<span className="text-[10px] text-amber-600 block font-semibold">Collect ৳ 2,890</span>
</td>
<td className="py-3.5 px-4 text-right font-bold text-slate-900 text-sm">
                  ৳ 2,890
                </td>
<td className="py-3.5 px-4 text-center">
<div className="flex items-center justify-center gap-1.5">
<button className="p-1 hover:text-brand-600 text-slate-400" title="View Details">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
<button className="p-1 hover:text-slate-800 text-slate-400" title="Print Invoice">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</td>
</tr>

<tr className="hover:bg-slate-50/80 transition-colors">
<td className="py-3.5 px-4 font-bold text-brand-600">
<a className="hover:underline" href="/order-tracking">#NZ10282</a>
</td>
<td className="py-3.5 px-4">
<div className="flex items-center gap-2.5">
<div className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-[10px]">
                      TC
                    </div>
<div>
<p className="font-bold text-slate-900 leading-tight">Tanvir Chowdhury</p>
<p className="text-[11px] text-slate-400">01911-***439 • Sylhet</p>
</div>
</div>
</td>
<td className="py-3.5 px-4">
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                    ● Processing
                  </span>
</td>
<td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                  11 Sep 2026, 08:14 AM
                </td>
<td className="py-3.5 px-4">
<span className="font-medium text-slate-800">Visa Debit</span>
<span className="text-[10px] text-emerald-600 block font-semibold">Paid (SSLCommerz)</span>
</td>
<td className="py-3.5 px-4 text-right font-bold text-slate-900 text-sm">
                  ৳ 1,290
                </td>
<td className="py-3.5 px-4 text-center">
<div className="flex items-center justify-center gap-1.5">
<button className="p-1 hover:text-brand-600 text-slate-400" title="View Details">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
<button className="p-1 hover:text-slate-800 text-slate-400" title="Print Invoice">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</td>
</tr>

<tr className="hover:bg-slate-50/80 transition-colors">
<td className="py-3.5 px-4 font-bold text-brand-600">
<a className="hover:underline" href="/order-tracking">#NZ10281</a>
</td>
<td className="py-3.5 px-4">
<div className="flex items-center gap-2.5">
<div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-[10px]">
                      NJ
                    </div>
<div>
<p className="font-bold text-slate-900 leading-tight">Nabila Jahan</p>
<p className="text-[11px] text-slate-400">01678-***901 • Rajshahi</p>
</div>
</div>
</td>
<td className="py-3.5 px-4">
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    ● Delivered
                  </span>
</td>
<td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                  11 Sep 2026, 07:45 AM
                </td>
<td className="py-3.5 px-4">
<span className="font-medium text-slate-800">Nagad</span>
<span className="text-[10px] text-emerald-600 block font-semibold">Paid (NGD-490)</span>
</td>
<td className="py-3.5 px-4 text-right font-bold text-slate-900 text-sm">
                  ৳ 3,750
                </td>
<td className="py-3.5 px-4 text-center">
<div className="flex items-center justify-center gap-1.5">
<button className="p-1 hover:text-brand-600 text-slate-400" title="View Details">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
<button className="p-1 hover:text-slate-800 text-slate-400" title="Print Invoice">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</td>
</tr>

<tr className="hover:bg-slate-50/80 transition-colors">
<td className="py-3.5 px-4 font-bold text-brand-600">
<a className="hover:underline" href="/order-tracking">#NZ10280</a>
</td>
<td className="py-3.5 px-4">
<div className="flex items-center gap-2.5">
<div className="w-7 h-7 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-[10px]">
                      MK
                    </div>
<div>
<p className="font-bold text-slate-900 leading-tight">Mahmud Karim</p>
<p className="text-[11px] text-slate-400">01552-***664 • Khulna</p>
</div>
</div>
</td>
<td className="py-3.5 px-4">
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                    ✕ Cancelled
                  </span>
</td>
<td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                  10 Sep 2026, 11:15 PM
                </td>
<td className="py-3.5 px-4">
<span className="font-medium text-slate-800">Cash On Delivery</span>
<span className="text-[10px] text-rose-500 block font-semibold">Cancelled by Customer</span>
</td>
<td className="py-3.5 px-4 text-right font-bold text-slate-900 text-sm">
                  ৳ 1,990
                </td>
<td className="py-3.5 px-4 text-center">
<div className="flex items-center justify-center gap-1.5">
<button className="p-1 hover:text-brand-600 text-slate-400" title="View Details">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
<button className="p-1 hover:text-slate-800 text-slate-400" title="Print Invoice">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>

<div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
<div>
            Showing <span className="font-semibold text-slate-800">1</span> to <span className="font-semibold text-slate-800">5</span> of <span className="font-semibold text-slate-800">128</span> transactions
          </div>
<div className="flex items-center gap-1">
<button className="px-2.5 py-1 border border-slate-200 rounded-md hover:bg-slate-50 text-slate-400 cursor-not-allowed" disabled>Previous</button>
<button className="px-2.5 py-1 bg-brand-500 text-white font-bold rounded-md shadow-xs">1</button>
<button className="px-2.5 py-1 border border-slate-200 rounded-md hover:bg-slate-50 text-slate-700">2</button>
<button className="px-2.5 py-1 border border-slate-200 rounded-md hover:bg-slate-50 text-slate-700">3</button>
<span className="px-1 text-slate-400">...</span>
<button className="px-2.5 py-1 border border-slate-200 rounded-md hover:bg-slate-50 text-slate-700">26</button>
<button className="px-2.5 py-1 border border-slate-200 rounded-md hover:bg-slate-50 text-slate-700">Next</button>
</div>
</div>
</section>

</main>

</div>
</div>
    </>
  );
}
