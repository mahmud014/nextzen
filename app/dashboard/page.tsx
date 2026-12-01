import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Dashboard | NextZen",
  description: "Your NextZen account dashboard - orders, wishlist and more.",
};

export default function Page() {
  return (
    <>
<section className="bg-white border-b border-slate-200 py-4" data-purpose="breadcrumb-and-greeting">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

<div>
<nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-1">
<a className="hover:text-slate-800 transition" href="/">Home</a>
<span>/</span>
<a className="hover:text-slate-800 transition" href="/dashboard">My Account</a>
<span>/</span>
<span className="text-brand-600 font-semibold">Dashboard</span>
</nav>
<div className="flex items-center gap-3">
<h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Welcome back, Rahim! <span className="inline-block animate-bounce">👋</span>
</h1>
</div>
</div>

<div className="flex items-center gap-3">
<div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/10 to-brand-500/10 border border-amber-200/80 px-3.5 py-1.5 rounded-xl">
<span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
<span className="text-xs font-bold text-slate-800">Verified Pro Tier</span>
<span className="text-[11px] text-slate-500 border-l border-slate-300 pl-2">Since Jan 2024</span>
</div>
<a className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-xl transition border border-slate-200" href="#edit-profile">
            Edit Profile
          </a>
</div>
</div>
</div>
</section>
<main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" data-purpose="dashboard-main-wrapper">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

<aside className="lg:col-span-3 space-y-6" data-purpose="account-navigation-sidebar">

<div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm text-center relative overflow-hidden">
<div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-r from-slate-900 via-slate-800 to-brand-600"></div>
<div className="relative pt-6">
<div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-tr from-brand-600 to-amber-400 p-1 shadow-md">
<div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-white font-extrabold text-2xl">
                RA
              </div>
</div>
<h2 className="text-base font-bold text-slate-900 mt-3">Rahim Ahmed</h2>
<p className="text-xs text-slate-500 font-medium">rahim@techmail.com</p>
<div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-50 text-brand-600 border border-brand-100">
<svg className="w-3 h-3 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
              Verified Member PRO
            </div>
</div>
</div>

<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 space-y-1">

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-brand-50 text-brand-600 font-bold text-sm border-l-4 border-brand-500" href="/dashboard">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Dashboard</span>
</div>
<svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>My Orders</span>
</div>
<span className="bg-slate-100 text-slate-700 font-bold text-xs px-2 py-0.5 rounded-full">12</span>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="/order-tracking">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Track Order</span>
</div>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Wishlist</span>
</div>
<span className="bg-slate-100 text-slate-700 font-bold text-xs px-2 py-0.5 rounded-full">6</span>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="/compare">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Compare</span>
</div>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Reviews</span>
</div>
<span className="bg-slate-100 text-slate-700 font-bold text-xs px-2 py-0.5 rounded-full">6</span>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-amber-50 hover:text-amber-800 font-medium text-sm transition group" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-amber-500 group-hover:scale-110 transition" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" fillRule="evenodd"></path></svg>
<span className="text-amber-700 font-semibold">TechPoints</span>
</div>
<span className="bg-amber-100 text-amber-800 font-bold text-xs px-2 py-0.5 rounded-full">2,450</span>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Coupons</span>
</div>
<span className="bg-brand-100 text-brand-700 font-bold text-xs px-2 py-0.5 rounded-full">1 Active</span>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Notifications</span>
</div>
<span className="bg-red-500 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">3</span>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Addresses</span>
</div>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Payment Methods</span>
</div>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Profile</span>
</div>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="#">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Security</span>
</div>
</a>

<a className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition" href="/settings">
<div className="flex items-center gap-3">
<svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Settings</span>
</div>
</a>
</div>

<div className="bg-white rounded-2xl border border-slate-200 p-2">
<button className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-slate-600 hover:text-red-600 hover:bg-red-50 text-sm font-semibold transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Log Out</span>
</button>
</div>
</aside>

<section className="lg:col-span-9 space-y-6" data-purpose="account-main-dashboard">

<div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-purpose="metrics-summary-grid">

<div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm stat-card-transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Orders</span>
<div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-3xl font-black text-slate-900">12</span>
</div>
<p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              2 ongoing delivery
            </p>
</div>

<div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm stat-card-transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Wishlist</span>
<div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" fillRule="evenodd"></path></svg>
</div>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-3xl font-black text-slate-900">6</span>
</div>
<a className="text-[11px] text-brand-600 font-semibold mt-1 hover:underline block" href="#">
              View saved gadgets →
            </a>
</div>

<div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm stat-card-transition">
<div className="flex items-center justify-between">
<span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reviews</span>
<div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
</div>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-3xl font-black text-slate-900">6</span>
</div>
<p className="text-[11px] text-slate-500 font-medium mt-1">
              5 marked verified helpful
            </p>
</div>

<div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-4 sm:p-5 rounded-2xl border border-amber-400 shadow-sm stat-card-transition">
<div className="flex items-center justify-between">
<span className="text-xs font-bold text-amber-100 uppercase tracking-wider">TechPoints</span>
<div className="w-8 h-8 rounded-lg bg-white/20 text-white flex items-center justify-center backdrop-blur-sm">
<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" fillRule="evenodd"></path></svg>
</div>
</div>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-3xl font-black text-white tracking-tight">2,450</span>
</div>
<p className="text-[11px] text-amber-100 font-semibold mt-1">
              ৳ 245 redeemable cash value
            </p>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

<div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between" data-purpose="recent-orders-card">
<div>
<div className="flex items-center justify-between pb-4 border-b border-slate-100">
<div>
<h3 className="font-bold text-slate-900 text-lg">Recent Orders</h3>
<p className="text-xs text-slate-500">Track and monitor your latest tech purchases</p>
</div>
<a className="text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline flex items-center gap-1" href="#all-orders">
                  View All (12)
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>
</div>

<div className="divide-y divide-slate-100 mt-2">

<div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 p-2 rounded-xl transition">
<div className="flex items-start gap-3">
<div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                      #89
                    </div>
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-slate-900">Order #NZ-892410</span>
<span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Processing</span>
</div>
<p className="text-xs text-slate-500 mt-0.5">3 Items • 11 Sep 2026 • Banani Express</p>
</div>
</div>
<div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
<span className="text-sm font-extrabold text-slate-900">৳ 4,310</span>
<a className="text-xs text-brand-600 font-bold hover:underline" href="#track-package">Track Package →</a>
</div>
</div>

<div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 p-2 rounded-xl transition">
<div className="flex items-start gap-3">
<div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                      #85
                    </div>
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-slate-900">Order #NZ-851294</span>
<span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Shipped</span>
</div>
<p className="text-xs text-slate-500 mt-0.5">1 Item (UGREEN 100W GaN Cable) • 28 Aug 2026</p>
</div>
</div>
<div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
<span className="text-sm font-extrabold text-slate-900">৳ 990</span>
<a className="text-xs text-slate-600 hover:text-slate-900 font-medium" href="#view-invoice">Invoice</a>
</div>
</div>

<div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 p-2 rounded-xl transition">
<div className="flex items-start gap-3">
<div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                      #81
                    </div>
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-slate-900">Order #NZ-819382</span>
<span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Delivered</span>
</div>
<p className="text-xs text-slate-500 mt-0.5">2 Items (Anker PowerCore 20000) • 14 Aug 2026</p>
</div>
</div>
<div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
<span className="text-sm font-extrabold text-slate-900">৳ 3,950</span>
<button className="text-xs text-brand-600 font-bold hover:underline">Reorder</button>
</div>
</div>

<div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 p-2 rounded-xl transition">
<div className="flex items-start gap-3">
<div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                      #78
                    </div>
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-slate-900">Order #NZ-781290</span>
<span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Delivered</span>
</div>
<p className="text-xs text-slate-500 mt-0.5">1 Item (Baseus 8-in-1 Hub) • 02 Jul 2026</p>
</div>
</div>
<div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
<span className="text-sm font-extrabold text-slate-900">৳ 3,490</span>
<a className="text-xs text-slate-600 hover:text-slate-900 font-medium" href="#view-invoice">Invoice</a>
</div>
</div>
</div>
</div>

<div className="pt-4 mt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
<span>Looking for orders older than 6 months?</span>
<a className="font-semibold text-slate-700 hover:text-brand-500" href="#archived">Order Archive</a>
</div>
</div>

<div className="lg:col-span-5 space-y-6">

<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5" data-purpose="loyalty-points-widget">
<div className="flex items-center justify-between pb-3">
<div className="flex items-center gap-2.5">
<div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-black">
                    ★
                  </div>
<div>
<h4 className="font-bold text-slate-900 text-sm">NextZen TechPoints</h4>
<span className="text-[11px] text-slate-500">Tier: Gold Backer</span>
</div>
</div>
<span className="text-xl font-black text-amber-600">2,450 <span className="text-xs font-semibold text-slate-400">pts</span></span>
</div>

<div className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
<div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
<span>Elite Tier Goal</span>
<span className="text-slate-900 font-bold">2,450 / 3,000 pts</span>
</div>
<div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
<div className="bg-gradient-to-r from-amber-500 to-brand-500 h-full rounded-full" style={{ width: "81.6%" }}></div>
</div>
<p className="text-[11px] text-slate-500 mt-2">
                  Earn <strong>550 more points</strong> to unlock free express delivery on all orders!
                </p>
</div>
<div className="mt-4 flex gap-2">
<button className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition text-center shadow-sm">
                  Redeem (৳245 Off)
                </button>
<a className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2.5 px-3 rounded-xl transition text-center" href="#points-history">
                  Points History
                </a>
</div>
</div>

<div className="bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 text-white rounded-2xl p-5 shadow-sm relative overflow-hidden" data-purpose="vip-promo-coupon-card">
<div className="absolute -right-6 -bottom-6 w-28 h-28 bg-brand-500/20 rounded-full blur-2xl"></div>
<div className="flex items-center justify-between">
<span className="text-[10px] font-bold uppercase tracking-wider bg-brand-500 text-white px-2 py-0.5 rounded">Special VIP Offer</span>
<span className="text-xs text-slate-400">Expires: 30 Sep</span>
</div>
<h4 className="text-lg font-black mt-2 leading-tight">
                Get 10% OFF on Audio &amp; GaN Accessories
              </h4>
<p className="text-xs text-slate-300 mt-1">
                Applicable on orders above ৳ 2,500 across all verified brands.
              </p>

<div className="mt-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2.5 flex items-center justify-between">
<div className="font-mono font-bold text-sm text-brand-300 tracking-wider">
                  NEXTZEN10
                </div>
<button className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs px-3 py-1 rounded-lg transition">
                  Copy Code
                </button>
</div>
</div>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-purpose="account-address-and-security">

<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
<div>
<div className="flex items-center justify-between pb-3 border-b border-slate-100">
<div className="flex items-center gap-2">
<div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<h4 className="font-bold text-slate-900 text-sm">Primary Shipping Address</h4>
</div>
<span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-200">Default (Home)</span>
</div>
<div className="mt-3 text-xs text-slate-600 space-y-1">
<p className="font-bold text-slate-900 text-sm">Rahim Ahmed</p>
<p>+880 1712-345678</p>
<p className="text-slate-700 font-medium">House 42, Road 11, Block D, Banani</p>
<p>Dhaka - 1213, Bangladesh</p>
</div>
</div>
<div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
<a className="text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline" href="#manage-addresses">
                Manage Saved Addresses (2) →
              </a>
<button className="text-xs text-slate-500 hover:text-slate-800 font-medium">
                Edit
              </button>
</div>
</div>

<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
<div>
<div className="flex items-center justify-between pb-3 border-b border-slate-100">
<div className="flex items-center gap-2">
<div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<h4 className="font-bold text-slate-900 text-sm">Account Security Status</h4>
</div>
<span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-200">High Protection</span>
</div>
<div className="mt-3 space-y-2 text-xs">
<div className="flex items-center justify-between text-slate-700">
<span className="flex items-center gap-2">
<svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fillRule="evenodd"></path></svg>
                    Two-Factor Authentication (2FA)
                  </span>
<span className="font-bold text-emerald-600">Enabled</span>
</div>
<div className="flex items-center justify-between text-slate-700">
<span className="flex items-center gap-2">
<svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fillRule="evenodd"></path></svg>
                    Email Verified
                  </span>
<span className="font-bold text-slate-500">rahim@***.com</span>
</div>
<div className="flex items-center justify-between text-slate-700">
<span className="flex items-center gap-2">
<svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fillRule="evenodd"></path></svg>
                    Phone Verified
                  </span>
<span className="font-bold text-slate-500">+880 1712-***</span>
</div>
</div>
</div>
<div className="pt-4 mt-3 border-t border-slate-100">
<a className="text-xs font-bold text-slate-700 hover:text-brand-600 transition flex items-center justify-between" href="#security-settings">
<span>Update Password &amp; Security</span>
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>
</div>
</div>
</div>

<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5" data-purpose="recently-viewed-gadgets">
<div className="flex items-center justify-between mb-4">
<div>
<h3 className="font-bold text-slate-900 text-base">Recently Viewed Tech</h3>
<p className="text-xs text-slate-500">Quickly pick up where you left off</p>
</div>
<a className="text-xs font-bold text-slate-500 hover:text-brand-600 transition" href="#">Clear History</a>
</div>
<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

<div className="group border border-slate-100 hover:border-brand-200 rounded-xl p-3 text-center transition bg-slate-50/50 hover:bg-white hover:shadow-md">
<div className="w-full h-24 rounded-lg bg-white flex items-center justify-center p-2 mb-2">
<svg className="w-12 h-12 text-slate-700 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
</svg>
</div>
<h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-brand-600 transition">
                UGREEN 65W GaN Charger
              </h4>
<p className="text-xs font-extrabold text-slate-900 mt-1">৳ 2,490</p>
<button className="mt-2.5 w-full bg-slate-100 group-hover:bg-brand-500 group-hover:text-white text-slate-700 text-[11px] font-bold py-1.5 rounded-lg transition">
                Add to Cart
              </button>
</div>

<div className="group border border-slate-100 hover:border-brand-200 rounded-xl p-3 text-center transition bg-slate-50/50 hover:bg-white hover:shadow-md">
<div className="w-full h-24 rounded-lg bg-white flex items-center justify-center p-2 mb-2">
<svg className="w-12 h-12 text-slate-700 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
</svg>
</div>
<h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-brand-600 transition">
                Amazfit Smart Watch GTR
              </h4>
<p className="text-xs font-extrabold text-slate-900 mt-1">৳ 12,290</p>
<button className="mt-2.5 w-full bg-slate-100 group-hover:bg-brand-500 group-hover:text-white text-slate-700 text-[11px] font-bold py-1.5 rounded-lg transition">
                Add to Cart
              </button>
</div>

<div className="group border border-slate-100 hover:border-brand-200 rounded-xl p-3 text-center transition bg-slate-50/50 hover:bg-white hover:shadow-md">
<div className="w-full h-24 rounded-lg bg-white flex items-center justify-center p-2 mb-2">
<svg className="w-12 h-12 text-slate-700 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
</svg>
</div>
<h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-brand-600 transition">
                Anker Soundcore Space One
              </h4>
<p className="text-xs font-extrabold text-slate-900 mt-1">৳ 8,490</p>
<button className="mt-2.5 w-full bg-slate-100 group-hover:bg-brand-500 group-hover:text-white text-slate-700 text-[11px] font-bold py-1.5 rounded-lg transition">
                Add to Cart
              </button>
</div>

<div className="group border border-slate-100 hover:border-brand-200 rounded-xl p-3 text-center transition bg-slate-50/50 hover:bg-white hover:shadow-md">
<div className="w-full h-24 rounded-lg bg-white flex items-center justify-center p-2 mb-2">
<svg className="w-12 h-12 text-slate-700 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
</svg>
</div>
<h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-brand-600 transition">
                AirPods Pro (2nd Gen) Case
              </h4>
<p className="text-xs font-extrabold text-slate-900 mt-1">৳ 1,290</p>
<button className="mt-2.5 w-full bg-slate-100 group-hover:bg-brand-500 group-hover:text-white text-slate-700 text-[11px] font-bold py-1.5 rounded-lg transition">
                Add to Cart
              </button>
</div>
</div>
</div>
</section>

</div>
</main>
<section className="bg-white border-t border-slate-200 py-8 mt-12" data-purpose="trust-guarantee-banner">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-xl bg-orange-50 text-brand-500 flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-sm font-bold text-slate-900">100% Authentic</h4>
<p className="text-xs text-slate-500">Directly from official brands</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-sm font-bold text-slate-900">Super Fast Dispatch</h4>
<p className="text-xs text-slate-500">Same-day delivery in Dhaka</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-sm font-bold text-slate-900">Secure Payments &amp; COD</h4>
<p className="text-xs text-slate-500">bKash, Nagad, Cards &amp; Cash</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-sm font-bold text-slate-900">24/7 Tech Support</h4>
<p className="text-xs text-slate-500">Dedicated assistance hotline</p>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
