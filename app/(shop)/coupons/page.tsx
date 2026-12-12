import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coupons & Discounts | NextZen",
  description: "Latest NextZen coupon codes and discount offers.",
};

export default function Page() {
  return (
    <>
<section className="max-w-7xl mx-auto w-full px-4 pt-5 pb-2" data-purpose="breadcrumbs-and-title">
<nav aria-label="Breadcrumb" className="flex text-xs text-slate-500 mb-3">
<ol className="inline-flex items-center space-x-1 md:space-x-2">
<li className="inline-flex items-center">
<a className="hover:text-brand inline-flex items-center" href="/">Home</a>
</li>
<li>
<div className="flex items-center">
<span className="mx-1.5 text-slate-300">/</span>
<a className="hover:text-brand" href="/dashboard">My Account</a>
</div>
</li>
<li aria-current="page">
<div className="flex items-center">
<span className="mx-1.5 text-slate-300">/</span>
<span className="text-brand font-semibold">Coupons &amp; Promo Codes</span>
</div>
</li>
</ol>
</nav>

<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
<div>
<div className="flex items-center gap-3">
<h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Coupons &amp; Exclusive Discounts</h1>
<span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            4 Active Vouchers
          </span>
</div>
<p className="text-sm text-slate-500 mt-1 max-w-2xl">
          Apply coupons directly at checkout, unlock VIP tier discounts, and redeem TechPoints for instant promo codes.
        </p>
</div>

<div className="flex flex-wrap items-center gap-3">
<form className="flex items-center bg-white border border-slate-300 rounded-xl p-1 shadow-sm focus-within:ring-2 focus-within:ring-brand/20 focus-within:border-brand" id="applyCodeForm">
<div className="pl-2 pr-1 text-slate-400">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<input className="text-xs uppercase font-mono-code font-bold py-1.5 px-2 border-none focus:ring-0 text-slate-800 placeholder:normal-case placeholder:font-sans placeholder:font-normal w-36 sm:w-44 outline-none" id="manualVoucherInput" placeholder="Enter Promo Code..." type="text" />
<button className="bg-slate-900 hover:bg-brand text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors" type="submit">
            Apply Code
          </button>
</form>
<a className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold px-3.5 py-2 rounded-xl transition-colors shadow-sm" href="#techpoints-section">
<svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<span>Redeem TechPoints Vouchers</span>
</a>
</div>
</div>
</section>
<section className="max-w-7xl mx-auto w-full px-4 my-4" data-purpose="vip-hero-callout">
<div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-850 p-6 md:p-8 text-white shadow-xl border border-slate-800">

<div className="absolute -right-20 -top-24 w-80 h-80 bg-brand/30 rounded-full blur-3xl pointer-events-none"></div>
<div className="absolute -left-10 -bottom-20 w-60 h-60 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
<div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
<div className="max-w-3xl">
<div className="flex items-center gap-2 mb-2">
<span className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded shadow">
              VIP Gold Member Privilege
            </span>
<span className="text-xs text-amber-200/90 font-medium flex items-center gap-1">
<svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" fillRule="evenodd"></path></svg>
              Valid until 30 Sep 2026
            </span>
</div>
<h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight leading-snug">
            Extra <span className="text-brand">10% OFF</span> on all GaN Chargers &amp; Audio Accessories with code: <span className="text-amber-400 font-mono-code">GOLDVIP10</span>
</h2>
<p className="text-xs sm:text-sm text-slate-300 mt-2 font-normal">
            Exclusively pre-loaded to Rahim Ahmed's account. No minimum spend required. Can be combined with standard store flash sale rates.
          </p>
</div>

<div className="flex-shrink-0 w-full sm:w-auto bg-slate-800/80 backdrop-blur border border-slate-700/80 rounded-xl p-4 flex flex-col items-center gap-3">
<div className="text-center">
<span className="text-[10px] text-slate-400 uppercase font-semibold block tracking-wider">Your Exclusive Promo Code</span>
<div className="font-mono-code text-lg sm:text-xl font-black tracking-wider text-amber-400 mt-0.5 select-all">
              GOLDVIP10
            </div>
</div>
<button className="w-full sm:w-auto bg-brand hover:bg-brand-dark text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Copy Code</span>
</button>
</div>
</div>
</div>
</section>
<main className="max-w-7xl mx-auto w-full px-4 py-4 flex-1" data-purpose="coupon-grid-and-filters">

<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-6">

<div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none" id="filterTabs">
<button className="tab-btn active bg-brand text-white text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all shadow-sm">
          All Coupons (7)
        </button>
<button className="tab-btn bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors">
          Active &amp; Usable (4)
        </button>
<button className="tab-btn bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors">
          VIP Exclusive (2)
        </button>
<button className="tab-btn bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors">
          Brand Specific (2)
        </button>
<button className="tab-btn bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors">
          Expired / Used (3)
        </button>
</div>

<div className="flex items-center gap-2 text-xs font-medium text-slate-500 self-end sm:self-center">
<span>Sort by:</span>
<select className="text-xs font-semibold border-slate-300 rounded-lg py-1 px-2.5 bg-white text-slate-800 focus:border-brand focus:ring-1 focus:ring-brand">
<option>Highest Discount First</option>
<option>Expiring Soonest</option>
<option>Recently Added</option>
</select>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="couponsContainer">

<div className="coupon-card group relative bg-white border border-slate-200 rounded-2xl p-5 shadow-card hover:shadow-highlight transition-all duration-300 flex flex-col justify-between" data-category="active">
<div className="coupon-notch-left"></div>
<div className="coupon-notch-right"></div>
<div>

<div className="flex items-center justify-between gap-2 mb-3">
<span className="bg-orange-100 text-brand font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide">
              New Customer / Welcome Gift
            </span>
<span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ACTIVE
            </span>
</div>

<div className="mb-3">
<div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-baseline gap-1.5">
<span>৳ 200</span>
<span className="text-xs uppercase font-bold tracking-wider text-slate-400">FLAT OFF</span>
</div>
<h3 className="text-sm font-semibold text-slate-700 mt-0.5">Welcome Starter Pack Bonus</h3>
</div>

<p className="text-xs text-slate-500 leading-relaxed mb-4 pb-4 border-b border-dashed border-slate-200">
            Valid on all store categories for orders over <strong className="text-slate-700">৳ 1,500</strong>. Available on your next purchase.
          </p>

<div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between mb-4">
<div>
<span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">Voucher Code</span>
<span className="font-mono-code font-extrabold text-slate-900 text-sm">WELCOME10</span>
</div>
<button className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg transition shadow-xs flex items-center gap-1">
<svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Copy</span>
</button>
</div>
</div>

<div className="flex items-center justify-between pt-1 text-xs">
<span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Expires in 18 days
          </span>
<a className="text-brand hover:text-brand-dark font-bold text-xs flex items-center gap-1 transition-colors" href="/shop">
<span>Shop Eligible Gear</span>
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</a>
</div>
</div>

<div className="coupon-card group relative bg-white border border-brand/30 rounded-2xl p-5 shadow-card hover:shadow-highlight transition-all duration-300 flex flex-col justify-between ring-1 ring-brand/10" data-category="active">
<div className="coupon-notch-left"></div>
<div className="coupon-notch-right"></div>
<div>

<div className="flex items-center justify-between gap-2 mb-3">
<span className="bg-red-100 text-brand font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide flex items-center gap-1">
<svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"></path></svg>
              Category Spotlight
            </span>
<span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ACTIVE
            </span>
</div>

<div className="mb-3">
<div className="text-2xl sm:text-3xl font-extrabold text-brand tracking-tight flex items-baseline gap-1.5">
<span>15% OFF</span>
<span className="text-xs uppercase font-bold tracking-wider text-slate-500">GaN Fast Chargers</span>
</div>
<h3 className="text-sm font-semibold text-slate-700 mt-0.5">High-Speed Power Up Season</h3>
</div>

<p className="text-xs text-slate-500 leading-relaxed mb-4 pb-4 border-b border-dashed border-slate-200">
            Valid on UGREEN, Anker &amp; Baseus chargers over <strong className="text-slate-700">৳ 2,000</strong>. Maximum discount cap: ৳ 500.
          </p>

<div className="bg-brand-surface border border-brand/20 rounded-xl p-2.5 flex items-center justify-between mb-4">
<div>
<span className="text-[9px] uppercase tracking-wider text-brand font-bold block">Voucher Code</span>
<span className="font-mono-code font-black text-brand text-sm tracking-wider">GAN2026</span>
</div>
<button className="bg-brand hover:bg-brand-dark text-white text-xs font-bold px-3.5 py-1.5 rounded-lg transition shadow-xs flex items-center gap-1">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Copy</span>
</button>
</div>
</div>

<div className="flex items-center justify-between pt-1 text-xs">
<span className="text-amber-600 text-[11px] font-bold flex items-center gap-1">
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Expires in 5 days
          </span>
<button className="text-slate-900 bg-slate-100 hover:bg-slate-200 font-bold text-xs px-2.5 py-1 rounded transition">
            Apply to Cart
          </button>
</div>
</div>

<div className="coupon-card group relative bg-white border border-slate-200 rounded-2xl p-5 shadow-card hover:shadow-highlight transition-all duration-300 flex flex-col justify-between" data-category="active">
<div className="coupon-notch-left"></div>
<div className="coupon-notch-right"></div>
<div>

<div className="flex items-center justify-between gap-2 mb-3">
<span className="bg-blue-100 text-blue-700 font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide">
              Shipping Pass
            </span>
<span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ACTIVE
            </span>
</div>

<div className="mb-3">
<div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-baseline gap-1.5">
<span>100% FREE</span>
<span className="text-xs uppercase font-bold tracking-wider text-slate-400">EXPRESS DELIVERY</span>
</div>
<h3 className="text-sm font-semibold text-slate-700 mt-0.5">Metropolitan Express Shipping</h3>
</div>

<p className="text-xs text-slate-500 leading-relaxed mb-4 pb-4 border-b border-dashed border-slate-200">
            Free courier delivery across Dhaka Metropolitan on any order over <strong className="text-slate-700">৳ 1,000</strong>.
          </p>

<div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between mb-4">
<div>
<span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">Voucher Code</span>
<span className="font-mono-code font-extrabold text-slate-900 text-sm">FREESHIPBD</span>
</div>
<button className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg transition shadow-xs flex items-center gap-1">
<svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Copy</span>
</button>
</div>
</div>

<div className="flex items-center justify-between pt-1 text-xs">
<span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Expires in 12 days
          </span>
<button className="text-slate-900 bg-slate-100 hover:bg-slate-200 font-bold text-xs px-2.5 py-1 rounded transition">
            Apply to Cart
          </button>
</div>
</div>

<div className="coupon-card group relative bg-white border border-amber-300 rounded-2xl p-5 shadow-card hover:shadow-highlight transition-all duration-300 flex flex-col justify-between ring-1 ring-amber-200" data-category="vip">
<div className="coupon-notch-left"></div>
<div className="coupon-notch-right"></div>
<div>

<div className="flex items-center justify-between gap-2 mb-3">
<span className="bg-amber-100 text-amber-900 font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide flex items-center gap-1">
<svg className="w-2.5 h-2.5 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
              VIP Gold Reward
            </span>
<span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ACTIVE
            </span>
</div>

<div className="mb-3">
<div className="text-2xl sm:text-3xl font-extrabold text-amber-700 tracking-tight flex items-baseline gap-1.5">
<span>৳ 500 OFF</span>
<span className="text-xs uppercase font-bold tracking-wider text-slate-400">VIP VOUCHER</span>
</div>
<h3 className="text-sm font-semibold text-slate-700 mt-0.5">TechPoints Loyalty Redemption</h3>
</div>

<p className="text-xs text-slate-500 leading-relaxed mb-4 pb-4 border-b border-dashed border-slate-200">
            Redeemed via 5,000 TechPoints. Valid on mechanical keyboards, smartwatches, &amp; audio gear above ৳ 3,500.
          </p>

<div className="bg-amber-50/70 border border-amber-200 rounded-xl p-2.5 flex items-center justify-between mb-4">
<div>
<span className="text-[9px] uppercase tracking-wider text-amber-800 block font-bold">Voucher Code</span>
<span className="font-mono-code font-bold text-slate-900 text-sm">TECHGOLD500</span>
</div>
<button className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition shadow-xs flex items-center gap-1">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Copy</span>
</button>
</div>
</div>

<div className="flex items-center justify-between pt-1 text-xs">
<span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Expires in 28 days
          </span>
<button className="text-slate-900 bg-slate-100 hover:bg-slate-200 font-bold text-xs px-2.5 py-1 rounded transition">
            Apply to Cart
          </button>
</div>
</div>

<div className="coupon-card group relative bg-white border border-slate-200 rounded-2xl p-5 shadow-card hover:shadow-highlight transition-all duration-300 flex flex-col justify-between" data-category="brand">
<div className="coupon-notch-left"></div>
<div className="coupon-notch-right"></div>
<div>

<div className="flex items-center justify-between gap-2 mb-3">
<span className="bg-sky-100 text-sky-800 font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide">
              Official Brand Partner
            </span>
<span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ACTIVE
            </span>
</div>

<div className="mb-3">
<div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-baseline gap-1.5">
<span>15% OFF</span>
<span className="text-xs uppercase font-bold tracking-wider text-slate-400">ALL OFFICIAL ANKER</span>
</div>
<h3 className="text-sm font-semibold text-slate-700 mt-0.5">Anker Bangladesh Official Brand Pass</h3>
</div>

<p className="text-xs text-slate-500 leading-relaxed mb-4 pb-4 border-b border-dashed border-slate-200">
            Valid exclusively on official Anker soundcore earbuds, power banks &amp; hubs. 24-Month official warranty guaranteed.
          </p>

<div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between mb-4">
<div>
<span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">Voucher Code</span>
<span className="font-mono-code font-extrabold text-slate-900 text-sm">ANKER15OFF</span>
</div>
<button className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg transition shadow-xs flex items-center gap-1">
<svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Copy</span>
</button>
</div>
</div>

<div className="flex items-center justify-between pt-1 text-xs">
<span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Valid till 31 Dec 2026
          </span>
<a className="text-brand hover:text-brand-dark font-bold text-xs flex items-center gap-1 transition-colors" href="/shop?brand=Anker">
<span>Anker Store</span>
<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</a>
</div>
</div>

<div className="coupon-card group relative bg-slate-50 border border-slate-200/80 rounded-2xl p-5 shadow-none opacity-65 grayscale hover:grayscale-0 transition-all duration-300 flex flex-col justify-between" data-category="expired">
<div className="coupon-notch-left"></div>
<div className="coupon-notch-right"></div>
<div>

<div className="flex items-center justify-between gap-2 mb-3">
<span className="bg-slate-200 text-slate-700 font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide">
              Flash Deal Tier 1
            </span>
<span className="text-[11px] font-bold text-rose-600 flex items-center gap-1">
<svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" fillRule="evenodd"></path></svg>
              Redeemed / Limit Reached
            </span>
</div>

<div className="mb-3">
<div className="text-2xl sm:text-3xl font-bold text-slate-500 tracking-tight flex items-baseline gap-1.5 line-through">
<span>50% OFF</span>
<span className="text-xs uppercase font-medium tracking-wider text-slate-400 no-underline">FLASH DEALS</span>
</div>
<h3 className="text-sm font-semibold text-slate-600 mt-0.5">Mega Midnight Flash Drop</h3>
</div>

<p className="text-xs text-slate-400 leading-relaxed mb-4 pb-4 border-b border-dashed border-slate-200">
            Limited to the first 100 orders on Flash Sale Day. Allocation exhausted for Rahim Ahmed's account.
          </p>

<div className="bg-slate-100 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between mb-4">
<div>
<span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">Voucher Code</span>
<span className="font-mono-code font-bold text-slate-500 text-sm line-through">FLASH50</span>
</div>
<button className="bg-slate-200 text-slate-400 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-not-allowed" disabled>
              Expired
            </button>
</div>
</div>

<div className="flex items-center justify-between pt-1 text-xs">
<span className="text-slate-400 text-[11px]">Expired on 15 Aug 2026</span>
<span className="text-slate-400 text-xs font-semibold">Not Usable</span>
</div>
</div>
</div>
</main>
<section className="max-w-7xl mx-auto w-full px-4 my-8" data-purpose="how-to-use-guide" id="techpoints-section">
<div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-card">
<div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
<div>
<span className="text-brand text-xs font-black uppercase tracking-wider">Simple &amp; Transparent</span>
<h2 className="text-xl md:text-2xl font-black text-slate-900 mt-1">How to Claim &amp; Use Coupons at NextZen</h2>
<p className="text-xs md:text-sm text-slate-500 mt-1">
            Follow three quick steps to ensure maximum price reductions on high-end gadgets and accessories.
          </p>
</div>

<div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3.5 flex items-center gap-4 w-full lg:w-auto">
<div className="w-10 h-10 rounded-lg bg-amber-400 text-slate-950 font-bold flex items-center justify-center text-lg flex-shrink-0">
            ৳
          </div>
<div>
<span className="text-[10px] uppercase font-bold text-amber-900 tracking-wider block">Your Point Balance</span>
<span className="text-base font-black text-slate-950">2,450 TechPoints</span>
</div>
<button className="ml-auto bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg transition shadow-xs whitespace-nowrap">
            Convert to ৳ 250 Voucher
          </button>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">

<div className="flex items-start gap-4">
<div className="w-9 h-9 rounded-full bg-brand-light text-brand font-black text-sm flex items-center justify-center flex-shrink-0 border border-brand/20">
            1
          </div>
<div>
<h4 className="text-sm font-bold text-slate-900">Copy or Claim Voucher</h4>
<p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Click the <strong className="text-slate-700">"Copy Code"</strong> button on any active card above. The code is immediately saved to your clipboard.
            </p>
</div>
</div>

<div className="flex items-start gap-4">
<div className="w-9 h-9 rounded-full bg-brand-light text-brand font-black text-sm flex items-center justify-center flex-shrink-0 border border-brand/20">
            2
          </div>
<div>
<h4 className="text-sm font-bold text-slate-900">Add Eligible Tech to Cart</h4>
<p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Ensure your cart items meet the minimum threshold requirement or brand conditions specified on the coupon ticket.
            </p>
</div>
</div>

<div className="flex items-start gap-4">
<div className="w-9 h-9 rounded-full bg-brand-light text-brand font-black text-sm flex items-center justify-center flex-shrink-0 border border-brand/20">
            3
          </div>
<div>
<h4 className="text-sm font-bold text-slate-900">Auto-Apply at Checkout</h4>
<p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Paste the promo code in the checkout order summary box or simply click <strong className="text-slate-700">"Apply to Cart"</strong> for 1-click execution.
            </p>
</div>
</div>
</div>
</div>
</section>
<section className="max-w-7xl mx-auto w-full px-4 py-6" data-purpose="trust-guarantee-strip">
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-orange-50 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<span className="text-xs font-bold text-slate-900 block">100% Authentic</span>
<span className="text-[11px] text-slate-500">Official Brand Warranties</span>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<span className="text-xs font-bold text-slate-900 block">Fast Dispatch</span>
<span className="text-[11px] text-slate-500">24-48 Hours in Dhaka</span>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<span className="text-xs font-bold text-slate-900 block">Secure Payments</span>
<span className="text-[11px] text-slate-500">bKash, Cards &amp; COD</span>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<span className="text-xs font-bold text-slate-900 block">24/7 Tech Support</span>
<span className="text-[11px] text-slate-500">Expert Troubleshooting</span>
</div>
</div>
</div>
</section>
    </>
  );
}
