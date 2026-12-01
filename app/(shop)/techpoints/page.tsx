import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TechPoints Rewards | NextZen",
  description: "Earn and redeem TechPoints on every NextZen order.",
};

export default function Page() {
  return (
    <>
<main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">

<nav aria-label="Breadcrumb" className="flex items-center text-xs text-gray-500 mb-5">
<a className="hover:text-brand transition" href="/">Home</a>
<span className="mx-2 text-gray-400">/</span>
<a className="hover:text-brand transition" href="/dashboard">My Account</a>
<span className="mx-2 text-gray-400">/</span>
<span className="text-gray-900 font-semibold">TechPoints Rewards</span>
</nav>

<section className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 lg:p-8 mb-8 relative overflow-hidden gold-radial" data-purpose="loyalty-hero-banner">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">

<div className="lg:col-span-6 space-y-3">
<div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold text-amber-900">
<span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            NextZen Kinetic Loyalty Club
          </div>
<h1 className="text-2xl lg:text-3xl font-black text-gray-900 tracking-tight">
            Earn Points. Unlock Tech. <br /><span className="text-brand">Save Instantly at Checkout.</span>
</h1>
<p className="text-sm text-gray-600 leading-relaxed max-w-lg">
            Turn every purchase into rewards. Earn TechPoints with every taka spent, gadget reviewed, or friend referred. Exchange points for official vouchers and members-only VIP perks.
          </p>
<div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-gray-700">
<div className="flex items-center gap-1.5">
<svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
              10 TechPoints = ৳ 1 BDT
            </div>
<div className="flex items-center gap-1.5">
<svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
              No Expiry for Active Users
            </div>
<div className="flex items-center gap-1.5">
<svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
              Direct Cash Back on Checkout
            </div>
</div>
</div>

<div className="lg:col-span-6">
<div className="bg-gradient-to-br from-gray-900 via-navy-800 to-navy-900 text-white p-6 sm:p-7 rounded-xl shadow-xl border border-amber-500/30 relative overflow-hidden">

<div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl"></div>
<div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-4">
<div>
<div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Available TechPoints</div>
<div className="flex items-baseline gap-2 mt-1">
<span className="text-4xl font-black text-amber-400 tracking-tight">2,450</span>
<span className="text-sm font-bold text-gray-300">PTS</span>
</div>
</div>
<div className="text-right">
<span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">
<svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                  GOLD BACKER TIER
                </span>
<div className="text-xs text-emerald-400 font-medium mt-1">≈ ৳ 245 BDT Cash Value</div>
</div>
</div>

<div className="py-4">
<div className="flex justify-between text-xs font-semibold mb-1.5 text-gray-300">
<span>Tier Progress: 2,450 / 3,000 PTS</span>
<span className="text-amber-400">81% Complete</span>
</div>
<div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-gray-700">
<div className="bg-gradient-to-r from-amber-500 to-amber-300 h-1.5 rounded-full" style={{ width: "81.6%" }}></div>
</div>
<p className="text-[11px] text-gray-400 mt-2">
                ⚡ Earn <span className="text-white font-bold">550 more points</span> to unlock <span className="text-amber-300 font-bold">Platinum Elite</span> (permanent Free Express Delivery &amp; 1.5x earning multiplier).
              </p>
</div>

<div className="flex flex-wrap items-center gap-3 pt-2">
<a className="bg-brand hover:bg-brand-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition shadow-md flex items-center gap-1.5" href="#redeem-section">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Redeem for Voucher
              </a>
<a className="bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold px-4 py-2.5 rounded-lg transition border border-gray-700" href="#ways-to-earn">
                How to Earn More
              </a>
<a className="text-xs text-amber-400 hover:text-amber-300 font-medium underline ml-auto transition" href="#activity-ledger">
                View History
              </a>
</div>
</div>
</div>
</div>
</section>

<section className="mb-12" data-purpose="ways-to-earn" id="ways-to-earn">
<div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
<div>
<span className="text-xs font-bold text-brand uppercase tracking-wider">Accumulate Faster</span>
<h2 className="text-xl sm:text-2xl font-black text-gray-900">Ways to Earn TechPoints</h2>
</div>
<p className="text-xs text-gray-500 mt-1 sm:mt-0">Points are automatically credited to your balance upon action completion.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

<div className="bg-white p-5 rounded-xl border border-gray-200 hover:border-brand/50 hover:shadow-md transition group">
<div className="w-12 h-12 rounded-lg bg-red-50 text-brand flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div className="flex items-center justify-between mb-1">
<h3 className="font-bold text-gray-900 text-sm">Shop Tech Gear</h3>
<span className="text-[10px] font-extrabold bg-red-50 text-brand px-2 py-0.5 rounded">1x - 2x PTS</span>
</div>
<p className="text-xs text-gray-600 leading-relaxed">
            Earn 1 TechPoint for every ৳ 10 spent on original GaN chargers, earphone cables, power banks &amp; smart accessories.
          </p>
<div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-brand group-hover:translate-x-1 transition">
            Shop Catalog →
          </div>
</div>

<div className="bg-white p-5 rounded-xl border border-gray-200 hover:border-brand/50 hover:shadow-md transition group">
<div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div className="flex items-center justify-between mb-1">
<h3 className="font-bold text-gray-900 text-sm">Write Reviews</h3>
<span className="text-[10px] font-extrabold bg-amber-50 text-amber-700 px-2 py-0.5 rounded">Up to 75 PTS</span>
</div>
<p className="text-xs text-gray-600 leading-relaxed">
            Get 50 TechPoints for a verified review, plus 25 extra points when you include unboxing photos or testing benchmarks.
          </p>
<div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-amber-700 group-hover:translate-x-1 transition">
            Pending Reviews (2) →
          </div>
</div>

<div className="bg-white p-5 rounded-xl border border-gray-200 hover:border-brand/50 hover:shadow-md transition group">
<div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div className="flex items-center justify-between mb-1">
<h3 className="font-bold text-gray-900 text-sm">Refer a Friend</h3>
<span className="text-[10px] font-extrabold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">300 PTS</span>
</div>
<p className="text-xs text-gray-600 leading-relaxed">
            Gift your friend ৳ 200 off their first order. You receive 300 TechPoints instantly once their package is marked delivered.
          </p>
<div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-emerald-700 group-hover:translate-x-1 transition">
            Copy Referral Link →
          </div>
</div>

<div className="bg-white p-5 rounded-xl border border-gray-200 hover:border-brand/50 hover:shadow-md transition group">
<div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div className="flex items-center justify-between mb-1">
<h3 className="font-bold text-gray-900 text-sm">Daily App Drops</h3>
<span className="text-[10px] font-extrabold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">10 - 50 PTS</span>
</div>
<p className="text-xs text-gray-600 leading-relaxed">
            Check-in via the mobile app daily, participate in weekly tech trivia polls, and claim sudden flash streak bonuses.
          </p>
<div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-blue-700 group-hover:translate-x-1 transition">
            Claim Daily Check-in →
          </div>
</div>
</div>
</section>

<section className="mb-12" data-purpose="redeem-catalog" id="redeem-section">
<div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
<div>
<span className="text-xs font-bold text-brand uppercase tracking-wider">Instant Redemptions</span>
<h2 className="text-xl sm:text-2xl font-black text-gray-900">Redeem Points for Vouchers &amp; Perks</h2>
</div>
<div className="text-xs text-gray-500 font-medium">Your Balance: <strong className="text-gray-900 font-bold">2,450 TechPoints</strong></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

<div className="bg-white border-2 border-brand/20 rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="absolute -top-3 -right-3 bg-brand/10 text-brand text-[10px] font-black px-4 py-1 rounded-bl-xl border-l border-b border-brand/20 uppercase tracking-widest">
            POPULAR
          </div>
<div>
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center font-black text-lg">
                ৳
              </div>
<div>
<span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Checkout Discount</span>
<h3 className="text-lg font-black text-gray-900">৳ 200 Flat Tech Voucher</h3>
</div>
</div>
<p className="text-xs text-gray-600 mb-3">
              Apply at checkout on any order above ৳ 1,500. Valid on all chargers, cables, and wearables.
            </p>
<div className="bg-gray-50 p-2.5 rounded-lg text-xs font-medium text-gray-600 flex justify-between items-center mb-4">
<span>Required Cost:</span>
<span className="text-brand font-bold text-sm">2,000 PTS</span>
</div>
</div>
<button className="w-full bg-brand hover:bg-brand-hover text-white py-2.5 rounded-lg text-xs font-bold transition shadow-sm flex items-center justify-center gap-1.5">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Redeem Voucher Now
          </button>
</div>

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-gray-300 transition">
<div>
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-black text-lg">
                ৳
              </div>
<div>
<span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Quick Discount</span>
<h3 className="text-lg font-black text-gray-900">৳ 100 Instant Discount</h3>
</div>
</div>
<p className="text-xs text-gray-600 mb-3">
              Instant coupon valid with zero minimum cart requirement. Applicable on all products.
            </p>
<div className="bg-gray-50 p-2.5 rounded-lg text-xs font-medium text-gray-600 flex justify-between items-center mb-4">
<span>Required Cost:</span>
<span className="text-amber-700 font-bold text-sm">1,000 PTS</span>
</div>
</div>
<button className="w-full bg-brand hover:bg-brand-hover text-white py-2.5 rounded-lg text-xs font-bold transition shadow-sm flex items-center justify-center gap-1.5">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Redeem Voucher Now
          </button>
</div>

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-gray-300 transition">
<div>
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-lg">
                🚀
              </div>
<div>
<span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Shipping Benefit</span>
<h3 className="text-lg font-black text-gray-900">Free Express Delivery Pass</h3>
</div>
</div>
<p className="text-xs text-gray-600 mb-3">
              Enjoy 100% free same-day or next-day express courier anywhere within metropolitan Dhaka.
            </p>
<div className="bg-gray-50 p-2.5 rounded-lg text-xs font-medium text-gray-600 flex justify-between items-center mb-4">
<span>Required Cost:</span>
<span className="text-emerald-700 font-bold text-sm">500 PTS</span>
</div>
</div>
<button className="w-full bg-brand hover:bg-brand-hover text-white py-2.5 rounded-lg text-xs font-bold transition shadow-sm flex items-center justify-center gap-1.5">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Redeem Delivery Pass
          </button>
</div>

<div className="bg-gray-50/70 border border-gray-200 rounded-xl p-5 shadow-inner relative flex flex-col justify-between opacity-80">
<div>
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-lg bg-gray-200 text-gray-500 flex items-center justify-center font-black text-lg">
                🔒
              </div>
<div>
<span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">VIP Exclusive</span>
<h3 className="text-lg font-bold text-gray-700">৳ 500 VIP Tech Voucher</h3>
</div>
</div>
<p className="text-xs text-gray-500 mb-3">
              Maximum discount pass for premium chargers, mechanical keyboards, and wireless earphones.
            </p>
<div className="bg-white p-2.5 rounded-lg border border-gray-200 text-xs mb-3">
<div className="flex justify-between items-center mb-1 text-gray-600">
<span>Progress: 2,450 / 5,000 PTS</span>
<span className="font-bold text-gray-800">49%</span>
</div>
<div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
<div className="bg-gray-500 h-1.5 rounded-full" style={{ width: "49%" }}></div>
</div>
</div>
</div>
<button className="w-full bg-gray-200 text-gray-400 py-2.5 rounded-lg text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5" disabled>
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Locked (Need 2,550 more PTS)
          </button>
</div>

<div className="bg-gray-50/70 border border-gray-200 rounded-xl p-5 shadow-inner relative flex flex-col justify-between opacity-80">
<div>
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-lg bg-gray-200 text-gray-500 flex items-center justify-center font-black text-lg">
                🎁
              </div>
<div>
<span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Physical Reward</span>
<h3 className="text-lg font-bold text-gray-700">NextZen 100W Braided Cable</h3>
</div>
</div>
<p className="text-xs text-gray-500 mb-3">
              Claim our signature military-grade 1.2m 100W Type-C to Type-C fast-charging cable for free.
            </p>
<div className="bg-white p-2.5 rounded-lg border border-gray-200 text-xs mb-3">
<div className="flex justify-between items-center mb-1 text-gray-600">
<span>Progress: 2,450 / 3,500 PTS</span>
<span className="font-bold text-gray-800">70%</span>
</div>
<div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
<div className="bg-gray-500 h-1.5 rounded-full" style={{ width: "70%" }}></div>
</div>
</div>
</div>
<button className="w-full bg-gray-200 text-gray-400 py-2.5 rounded-lg text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5" disabled>
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Locked (Need 1,050 more PTS)
          </button>
</div>

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm relative flex flex-col justify-between hover:border-gray-300 transition">
<div>
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg">
                ⚡
              </div>
<div>
<span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Brand Spotlight</span>
<h3 className="text-lg font-black text-gray-900">UGREEN 15% OFF Pass</h3>
</div>
</div>
<p className="text-xs text-gray-600 mb-3">
              Get an extra 15% discount code on any authentic UGREEN charger, power hub, or audio adapter.
            </p>
<div className="bg-gray-50 p-2.5 rounded-lg text-xs font-medium text-gray-600 flex justify-between items-center mb-4">
<span>Required Cost:</span>
<span className="text-indigo-700 font-bold text-sm">1,500 PTS</span>
</div>
</div>
<button className="w-full bg-brand hover:bg-brand-hover text-white py-2.5 rounded-lg text-xs font-bold transition shadow-sm flex items-center justify-center gap-1.5">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Redeem Brand Voucher
          </button>
</div>
</div>
</section>

<section className="mb-12" data-purpose="tier-comparison">
<div className="text-center max-w-2xl mx-auto mb-8">
<span className="text-xs font-bold text-brand uppercase tracking-wider">Ascend the Ranks</span>
<h2 className="text-2xl font-black text-gray-900">NextZen VIP Membership Tiers</h2>
<p className="text-xs text-gray-600 mt-1">Tier upgrades are calculated on rolling lifetime points and unlock lifetime shopping privileges.</p>
</div>
<div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
<div className="overflow-x-auto">
<table className="w-full text-left text-sm border-collapse">
<thead>
<tr className="border-b border-gray-200 bg-gray-50/80">
<th className="py-4 px-6 font-bold text-gray-700 w-1/4">Perks &amp; Benefits</th>

<th className="py-4 px-6 text-center w-1/4">
<div className="text-gray-500 font-bold text-xs uppercase tracking-wider">Tier 01</div>
<div className="text-base font-extrabold text-gray-700">Silver Scout</div>
<span className="text-[11px] text-gray-400 font-medium">0 - 999 PTS</span>
</th>

<th className="py-4 px-6 text-center w-1/4 bg-amber-50/50 border-x-2 border-amber-400 relative">
<span className="absolute -top-0 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[9px] font-black uppercase tracking-widest px-3 py-0.5 rounded-b">
                    YOUR CURRENT TIER
                  </span>
<div className="text-amber-800 font-bold text-xs uppercase tracking-wider mt-1">Tier 02</div>
<div className="text-base font-extrabold text-amber-900 flex items-center justify-center gap-1">
                    Gold Backer 👑
                  </div>
<span className="text-[11px] text-amber-700 font-medium">1,000 - 2,999 PTS</span>
</th>

<th className="py-4 px-6 text-center w-1/4">
<div className="text-indigo-600 font-bold text-xs uppercase tracking-wider">Tier 03</div>
<div className="text-base font-extrabold text-gray-900">Platinum Elite</div>
<span className="text-[11px] text-gray-500 font-medium">3,000+ PTS</span>
</th>
</tr>
</thead>
<tbody className="divide-y divide-gray-100 text-xs">
<tr>
<td className="py-3.5 px-6 font-semibold text-gray-900">Point Earning Multiplier</td>
<td className="py-3.5 px-6 text-center text-gray-600">1x (Standard Rate)</td>
<td className="py-3.5 px-6 text-center font-bold text-amber-900 bg-amber-50/30 border-x-2 border-amber-400">1.25x Points Boost</td>
<td className="py-3.5 px-6 text-center font-bold text-indigo-700">1.5x Turbo Points</td>
</tr>
<tr>
<td className="py-3.5 px-6 font-semibold text-gray-900">Birthday Month Bonus</td>
<td className="py-3.5 px-6 text-center text-gray-600">100 TechPoints</td>
<td className="py-3.5 px-6 text-center font-bold text-amber-900 bg-amber-50/30 border-x-2 border-amber-400">300 TechPoints</td>
<td className="py-3.5 px-6 text-center font-bold text-indigo-700">750 TechPoints + Gift</td>
</tr>
<tr>
<td className="py-3.5 px-6 font-semibold text-gray-900">Free Express Delivery</td>
<td className="py-3.5 px-6 text-center text-gray-400">—</td>
<td className="py-3.5 px-6 text-center font-medium text-amber-900 bg-amber-50/30 border-x-2 border-amber-400">1 Free Pass / Month</td>
<td className="py-3.5 px-6 text-center font-bold text-emerald-600">Permanent Unlimited</td>
</tr>
<tr>
<td className="py-3.5 px-6 font-semibold text-gray-900">Flash Sale Early Access</td>
<td className="py-3.5 px-6 text-center text-gray-400">—</td>
<td className="py-3.5 px-6 text-center font-medium text-amber-900 bg-amber-50/30 border-x-2 border-amber-400">1 Hour Early Access</td>
<td className="py-3.5 px-6 text-center font-bold text-indigo-700">6 Hours Early Access</td>
</tr>
<tr>
<td className="py-3.5 px-6 font-semibold text-gray-900">Dedicated Support Concierge</td>
<td className="py-3.5 px-6 text-center text-gray-600">Standard Ticket</td>
<td className="py-3.5 px-6 text-center font-medium text-amber-900 bg-amber-50/30 border-x-2 border-amber-400">Priority WhatsApp Support</td>
<td className="py-3.5 px-6 text-center font-bold text-indigo-700">24/7 Dedicated Account Rep</td>
</tr>
</tbody>
</table>
</div>
</div>
</section>

<section className="mb-14" data-purpose="point-history" id="activity-ledger">
<div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-5">
<div>
<h2 className="text-lg font-black text-gray-900">TechPoints Activity Ledger</h2>
<p className="text-xs text-gray-500">Real-time transactional audit log for Rahim Ahmed</p>
</div>

<div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-lg text-xs font-semibold">
<button className="bg-white text-gray-900 px-3 py-1.5 rounded-md shadow-xs">All Activity</button>
<button className="text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-md transition">Earned</button>
<button className="text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-md transition">Redeemed</button>
<button className="text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-md transition">Expiring Soon</button>
</div>
</div>

<div className="divide-y divide-gray-100 text-sm">

<div className="py-3.5 flex items-center justify-between gap-4 hover:bg-gray-50/60 px-2 rounded-lg transition">
<div className="flex items-center gap-3.5">
<div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold flex-shrink-0">
                +
              </div>
<div>
<div className="font-bold text-gray-900 text-xs sm:text-sm">Order #NZ-892410 (UGREEN 65W GaN Charger)</div>
<div className="text-[11px] text-gray-400">11 Sep 2026, 08:32 AM • 1.25x Gold Backer multiplier applied</div>
</div>
</div>
<div className="text-right">
<span className="font-black text-emerald-600 text-sm sm:text-base">+245 PTS</span>
<div className="text-[10px] text-gray-400 font-medium">Completed</div>
</div>
</div>

<div className="py-3.5 flex items-center justify-between gap-4 hover:bg-gray-50/60 px-2 rounded-lg transition">
<div className="flex items-center gap-3.5">
<div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold flex-shrink-0">
                ★
              </div>
<div>
<div className="font-bold text-gray-900 text-xs sm:text-sm">Verified Product Review with Unboxing Photo</div>
<div className="text-[11px] text-gray-400">08 Sep 2026, 04:15 PM • AirPods Pro Case unboxing evaluation</div>
</div>
</div>
<div className="text-right">
<span className="font-black text-emerald-600 text-sm sm:text-base">+75 PTS</span>
<div className="text-[10px] text-gray-400 font-medium">Verified</div>
</div>
</div>

<div className="py-3.5 flex items-center justify-between gap-4 hover:bg-gray-50/60 px-2 rounded-lg transition">
<div className="flex items-center gap-3.5">
<div className="w-9 h-9 rounded-lg bg-red-50 text-brand flex items-center justify-center font-bold flex-shrink-0">
                −
              </div>
<div>
<div className="font-bold text-gray-900 text-xs sm:text-sm">Redeemed Discount Voucher #VCH-9921</div>
<div className="text-[11px] text-gray-400">02 Sep 2026, 11:20 AM • Instant ৳ 50 off checkout on Anker Power Bank</div>
</div>
</div>
<div className="text-right">
<span className="font-black text-brand text-sm sm:text-base">-500 PTS</span>
<div className="text-[10px] text-gray-400 font-medium">Redeemed</div>
</div>
</div>

<div className="py-3.5 flex items-center justify-between gap-4 hover:bg-gray-50/60 px-2 rounded-lg transition">
<div className="flex items-center gap-3.5">
<div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
                👥
              </div>
<div>
<div className="font-bold text-gray-900 text-xs sm:text-sm">Referral Bonus: Sabbir Hossain Joined &amp; Ordered</div>
<div className="text-[11px] text-gray-400">28 Aug 2026, 06:44 PM • Order successfully delivered to Dhanmondi</div>
</div>
</div>
<div className="text-right">
<span className="font-black text-emerald-600 text-sm sm:text-base">+300 PTS</span>
<div className="text-[10px] text-gray-400 font-medium">Referral Approved</div>
</div>
</div>
</div>
<div className="mt-4 pt-3 border-t border-gray-100 text-center">
<button className="text-xs font-bold text-brand hover:text-brand-hover transition flex items-center justify-center gap-1 mx-auto">
<span>Download Statement (PDF / CSV)</span>
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>
</section>

<section className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-t border-gray-200 text-gray-700 mb-6" data-purpose="trust-strip">
<div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
<div className="w-9 h-9 rounded-lg bg-red-50 text-brand flex items-center justify-center font-black">
          ✓
        </div>
<div>
<div className="text-xs font-black text-gray-900">100% Authentic</div>
<div className="text-[11px] text-gray-500">Official Brand Warranties</div>
</div>
</div>
<div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
<div className="w-9 h-9 rounded-lg bg-red-50 text-brand flex items-center justify-center font-black">
          ⚡
        </div>
<div>
<div className="text-xs font-black text-gray-900">Fast Dispatch</div>
<div className="text-[11px] text-gray-500">24-48 Hours in Dhaka</div>
</div>
</div>
<div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
<div className="w-9 h-9 rounded-lg bg-red-50 text-brand flex items-center justify-center font-black">
          🛡️
        </div>
<div>
<div className="text-xs font-black text-gray-900">Secure Payments</div>
<div className="text-[11px] text-gray-500">bKash, Cards &amp; COD</div>
</div>
</div>
<div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
<div className="w-9 h-9 rounded-lg bg-red-50 text-brand flex items-center justify-center font-black">
          🎧
        </div>
<div>
<div className="text-xs font-black text-gray-900">24/7 Tech Support</div>
<div className="text-[11px] text-gray-500">Expert Troubleshooting</div>
</div>
</div>
</section>

</main>
    </>
  );
}
