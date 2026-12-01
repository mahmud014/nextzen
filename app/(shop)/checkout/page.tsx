import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | NextZen",
  description: "Complete your order with bKash, Nagad, Rocket or Cash on Delivery at NextZen.",
};

export default function Page() {
  return (
    <>
<section className="bg-white border-b border-gray-200 py-4" data-purpose="checkout-stepper">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

<nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-neutral-500 mb-4">
<a className="hover:text-[#F0441E] transition-colors" href="/">Home</a>
<svg className="w-3 h-3 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<a className="hover:text-[#F0441E] transition-colors" href="/shop">Shop</a>
<svg className="w-3 h-3 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<a className="hover:text-[#F0441E] transition-colors" href="#">Cart (3)</a>
<svg className="w-3 h-3 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span className="text-[#F0441E] font-medium">Checkout</span>
</nav>

<div className="py-2">
<div className="max-w-3xl mx-auto flex items-center justify-between relative">

<div className="flex flex-col items-center relative z-10">
<div className="w-9 h-9 rounded-full bg-[#F0441E] text-white flex items-center justify-center font-bold text-sm ring-4 ring-[#FFF1EC] shadow-sm">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<span className="text-xs font-bold text-neutral-900 mt-1.5">1. Address</span>
<span className="text-[10px] text-emerald-600 font-medium">Banani, Dhaka</span>
</div>

<div className="flex-1 h-0.5 bg-[#F0441E] -mt-5 mx-2"></div>

<div className="flex flex-col items-center relative z-10">
<div className="w-9 h-9 rounded-full bg-[#F0441E] text-white flex items-center justify-center font-bold text-sm ring-4 ring-[#FFF1EC] shadow-sm">
              2
            </div>
<span className="text-xs font-bold text-[#F0441E] mt-1.5">2. Delivery</span>
<span className="text-[10px] text-neutral-400 font-medium">Standard (2-3 d)</span>
</div>

<div className="flex-1 h-0.5 bg-neutral-200 -mt-5 mx-2"></div>

<div className="flex flex-col items-center relative z-10">
<div className="w-9 h-9 rounded-full bg-white border-2 border-neutral-300 text-neutral-400 flex items-center justify-center font-bold text-sm">
              3
            </div>
<span className="text-xs font-medium text-neutral-500 mt-1.5">3. Payment</span>
<span className="text-[10px] text-neutral-400 font-normal">Method selection</span>
</div>

<div className="flex-1 h-0.5 bg-neutral-200 -mt-5 mx-2"></div>

<div className="flex flex-col items-center relative z-10">
<div className="w-9 h-9 rounded-full bg-white border-2 border-neutral-300 text-neutral-400 flex items-center justify-center font-bold text-sm">
              4
            </div>
<span className="text-xs font-medium text-neutral-500 mt-1.5">4. Confirmation</span>
<span className="text-[10px] text-neutral-400 font-normal">Order Review</span>
</div>
</div>
</div>
</div>
</section>
<main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

<div className="lg:col-span-8 space-y-6">

<section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs relative" data-purpose="step-address">
<div className="flex items-center justify-between pb-4 border-b border-gray-100">
<div className="flex items-center gap-3">
<div className="w-7 h-7 rounded-full bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center text-xs font-bold">1</div>
<h2 className="text-base font-bold text-neutral-900">Delivery Address</h2>
</div>
<button className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0441E] hover:text-[#D93616] bg-[#FFF1EC] hover:bg-[#FEE7E0] px-3 py-1.5 rounded-lg transition-colors" type="button">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              + Add New Address
            </button>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">

<label className="relative flex flex-col p-4 rounded-xl border-2 border-[#F0441E] bg-[#FFF1EC]/30 cursor-pointer shadow-xs transition-all">
<input defaultChecked className="sr-only" name="delivery_address" type="radio" defaultValue="home" />
<div className="flex items-start justify-between">
<div className="flex items-center gap-2">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#F0441E] text-white uppercase tracking-wider">Home</span>
<span className="text-[10px] text-neutral-500 font-medium">(Default Delivery)</span>
</div>
<div className="w-4 h-4 rounded-full bg-[#F0441E] flex items-center justify-center text-white">
<svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>
</div>
</div>
<div className="mt-3">
<div className="flex items-baseline justify-between">
<h3 className="text-sm font-bold text-neutral-900">Rahim Ahmed</h3>
<button className="text-xs text-[#F0441E] font-medium hover:underline" type="button">Edit</button>
</div>
<p className="text-xs text-neutral-600 mt-0.5 font-mono">+880 1712-345678</p>
<p className="text-xs text-neutral-700 mt-2 leading-relaxed">
                  House 42, Road 11, Block D, Banani,<br />
                  Dhaka - 1213, Bangladesh
                </p>
</div>
<div className="mt-3 pt-2.5 border-t border-orange-200/60 flex items-center justify-between text-[11px] text-neutral-600">
<span className="flex items-center gap-1 text-emerald-700 font-medium">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Selected Address
                </span>
<span className="text-neutral-400">Regular Receiver</span>
</div>
</label>

<label className="relative flex flex-col p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 cursor-pointer shadow-xs transition-all">
<input className="sr-only" name="delivery_address" type="radio" defaultValue="office" />
<div className="flex items-start justify-between">
<div className="flex items-center gap-2">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-100 text-neutral-700 uppercase tracking-wider">Office</span>
<span className="text-[10px] text-neutral-500 font-medium">Gulshan Tech Hub</span>
</div>
<div className="w-4 h-4 rounded-full border border-gray-300"></div>
</div>
<div className="mt-3">
<div className="flex items-baseline justify-between">
<h3 className="text-sm font-bold text-neutral-900">Rahim Ahmed (Work)</h3>
<button className="text-xs text-neutral-500 hover:text-neutral-700" type="button">Edit</button>
</div>
<p className="text-xs text-neutral-600 mt-0.5 font-mono">+880 1819-987654</p>
<p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                  Level 7, Tech Tower, Plot 14, North Avenue,<br />
                  Gulshan-2, Dhaka - 1212
                </p>
</div>
<div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] text-neutral-500">
<span>9:00 AM - 6:00 PM Delivery</span>
<span className="text-[#F0441E] hover:underline cursor-pointer">Deliver here</span>
</div>
</label>
</div>
</section>

<section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs" data-purpose="step-delivery-method">
<div className="flex items-center justify-between pb-4 border-b border-gray-100">
<div className="flex items-center gap-3">
<div className="w-7 h-7 rounded-full bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center text-xs font-bold">2</div>
<div>
<h2 className="text-base font-bold text-neutral-900">Delivery Method</h2>
<p className="text-xs text-neutral-500">Select courier speed and preferential delivery timeline</p>
</div>
</div>
<span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Fast BD Couriers
            </span>
</div>
<div className="space-y-3 mt-5">

<label className="flex items-center justify-between p-4 rounded-xl border-2 border-[#F0441E] bg-[#FFF1EC]/20 cursor-pointer transition-all">
<div className="flex items-center space-x-3.5">
<input defaultChecked className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="delivery_method" type="radio" defaultValue="standard" />
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-neutral-900">Standard Delivery</span>
<span className="bg-neutral-100 text-neutral-600 text-[10px] font-semibold px-2 py-0.5 rounded">Most Popular</span>
</div>
<p className="text-xs text-neutral-500 mt-0.5">Estimated Delivery: 2 to 3 Business Days (Paperfly / Steadfast)</p>
</div>
</div>
<div className="text-right">
<span className="text-sm font-extrabold text-neutral-900">৳ 60</span>
<p className="text-[10px] text-neutral-400">Regular Fee</p>
</div>
</label>

<label className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-300 bg-white cursor-pointer transition-all">
<div className="flex items-center space-x-3.5">
<input className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="delivery_method" type="radio" defaultValue="express" />
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-semibold text-neutral-800">Express Delivery (Next Day)</span>
<span className="bg-amber-100 text-amber-800 text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1">
<svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"></path></svg>
                      Within 24 Hours
                    </span>
</div>
<p className="text-xs text-neutral-500 mt-0.5">Priority dispatch via Pathao Express Courier</p>
</div>
</div>
<div className="text-right">
<span className="text-sm font-bold text-neutral-900">৳ 120</span>
<p className="text-[10px] text-neutral-400">+৳60 Priority</p>
</div>
</label>

<label className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-300 bg-white cursor-pointer transition-all">
<div className="flex items-center space-x-3.5">
<input className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="delivery_method" type="radio" defaultValue="same_day" />
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-semibold text-neutral-800">Same Day Urgent Delivery</span>
<span className="bg-red-100 text-red-700 text-[10px] font-semibold px-2 py-0.5 rounded">Dhaka Metro Only</span>
</div>
<p className="text-xs text-neutral-500 mt-0.5">Dispatched within 4 to 6 hours if ordered before 2:00 PM</p>
</div>
</div>
<div className="text-right">
<span className="text-sm font-bold text-neutral-900">৳ 200</span>
<p className="text-[10px] text-neutral-400">On-demand Rider</p>
</div>
</label>
</div>

<div className="mt-4 flex items-center gap-2.5 bg-neutral-50 border border-neutral-200/70 rounded-xl px-3.5 py-2.5 text-xs text-neutral-600">
<svg className="w-4 h-4 text-[#F0441E] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Guaranteed live package tracking via SMS notifications immediately after warehouse packaging.</span>
</div>
</section>

<section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs" data-purpose="step-payment-method">
<div className="flex items-center justify-between pb-4 border-b border-gray-100">
<div className="flex items-center gap-3">
<div className="w-7 h-7 rounded-full bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center text-xs font-bold">3</div>
<div>
<h2 className="text-base font-bold text-neutral-900">Payment Method</h2>
<p className="text-xs text-neutral-500">All transactions are encrypted with 256-bit bank-grade security</p>
</div>
</div>
<div className="flex items-center gap-1 text-[11px] text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-md">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>SSLCommerz Secured</span>
</div>
</div>

<div className="space-y-3.5 mt-5">

<div className="rounded-xl border-2 border-[#F0441E] bg-[#FFF1EC]/15 overflow-hidden transition-all">
<label className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center space-x-3.5">
<input defaultChecked className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="payment_method" type="radio" defaultValue="cod" />
<div className="flex items-center gap-2.5">
<div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      COD
                    </div>
<div>
<span className="text-sm font-bold text-neutral-900">Cash on Delivery (COD)</span>
<p className="text-xs text-neutral-500">Pay with cash upon receipt of products at your doorstep</p>
</div>
</div>
</div>
<span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">Free Handling</span>
</label>

<div className="px-4 pb-4 pt-1 text-xs text-neutral-600 border-t border-orange-100 flex items-center gap-2">
<svg className="w-4 h-4 text-[#F0441E] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Standard ৳30 COD verification fee has been <strong className="text-emerald-700 font-semibold">WAIVED</strong> for Verified Member (Rahim Ahmed).</span>
</div>
</div>

<label className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-[#E2136E]/40 hover:bg-[#E2136E]/5 cursor-pointer transition-all">
<div className="flex items-center space-x-3.5">
<input className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="payment_method" type="radio" defaultValue="bkash" />
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-lg bg-[#E2136E] text-white flex items-center justify-center font-black text-[11px] shadow-xs">
                    bK
                  </div>
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-neutral-800">bKash Online Payment</span>
<span className="bg-[#E2136E]/10 text-[#E2136E] text-[10px] font-bold px-1.5 py-0.5 rounded">1.5% Cashback</span>
</div>
<p className="text-xs text-neutral-500">Direct gateway with instant verification OTP</p>
</div>
</div>
</div>
<svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</label>

<label className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-[#F7941D]/40 hover:bg-[#F7941D]/5 cursor-pointer transition-all">
<div className="flex items-center space-x-3.5">
<input className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="payment_method" type="radio" defaultValue="nagad" />
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-lg bg-[#F7941D] text-white flex items-center justify-center font-black text-[11px] shadow-xs">
                    NG
                  </div>
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-neutral-800">Nagad Instant Gateway</span>
<span className="bg-[#F7941D]/15 text-[#D97706] text-[10px] font-bold px-1.5 py-0.5 rounded">Fast Checkout</span>
</div>
<p className="text-xs text-neutral-500">Pay securely via official Nagad digital payment system</p>
</div>
</div>
</div>
<svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</label>

<div className="rounded-xl border border-gray-200 p-4 transition-all">
<label className="flex items-center justify-between cursor-pointer">
<div className="flex items-center space-x-3.5">
<input className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="payment_method" type="radio" defaultValue="card" />
<div>
<div className="flex items-center gap-2">
<span className="text-sm font-bold text-neutral-800">Credit / Debit Card</span>
<div className="flex items-center gap-1 ml-1">
<span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">VISA</span>
<span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Mastercard</span>
<span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 px-1.5 py-0.5 rounded">Amex</span>
</div>
</div>
<p className="text-xs text-neutral-500">Local &amp; International 3D Secure Bank Cards</p>
</div>
</div>
<svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</label>
</div>

<label className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-300 bg-white cursor-pointer transition-all">
<div className="flex items-center space-x-3.5">
<input className="w-4 h-4 text-[#F0441E] focus:ring-[#F0441E]" name="payment_method" type="radio" defaultValue="netbanking" />
<div className="flex items-center gap-2.5">
<div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<span className="text-sm font-semibold text-neutral-800">Internet Banking &amp; Rocket</span>
<p className="text-xs text-neutral-500">City Touch, EBL Skybanking, BRAC Bank, Rocket, Upay</p>
</div>
</div>
</div>
<svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</label>
</div>

<div className="mt-5 pt-4 border-t border-gray-100 flex items-center">
<input defaultChecked className="h-4 w-4 text-[#F0441E] focus:ring-[#F0441E] border-gray-300 rounded cursor-pointer" id="same_billing" type="checkbox" />
<label className="ml-2 text-xs text-neutral-700 cursor-pointer select-none" htmlFor="same_billing">
              Billing address is the same as my selected delivery address
            </label>
</div>
</section>

<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
<a className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors" href="#">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Return to Cart (Edit items)
          </a>

<button className="w-full sm:w-auto px-8 py-3.5 bg-[#F0441E] hover:bg-[#D93616] active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-3 transition-all" type="button">
<span>Place Order &amp; Pay ৳ 4,310</span>
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</button>
</div>
</div>

<div className="lg:col-span-4 sticky top-28 space-y-6">

<div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs" data-purpose="order-summary-card">
<div className="flex items-center justify-between pb-4 border-b border-gray-100">
<h3 className="text-base font-bold text-neutral-900">Order Summary</h3>
<span className="text-xs bg-neutral-100 font-semibold px-2 py-0.5 rounded text-neutral-600">3 Items</span>
</div>

<div className="divide-y divide-gray-100 my-4 max-h-[260px] overflow-y-auto pr-1">

<div className="py-3 flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-12 h-12 rounded-lg bg-neutral-100 border border-gray-200 shrink-0 flex items-center justify-center p-1 relative">
<span className="text-[10px] font-bold text-neutral-400">UGREEN</span>
<span className="absolute -top-1.5 -right-1.5 bg-neutral-700 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
</div>
<div className="min-w-0">
<h4 className="text-xs font-bold text-neutral-800 truncate" title="UGREEN 65W GaN Fast Charger">UGREEN 65W GaN Fast Charger</h4>
<p className="text-[11px] text-neutral-500 truncate">Space Gray | 3-Port UK</p>
</div>
</div>
<div className="text-right shrink-0">
<span className="text-xs font-bold text-neutral-900">৳ 2,490</span>
<span className="block text-[10px] text-neutral-400 line-through">৳ 3,290</span>
</div>
</div>

<div className="py-3 flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-12 h-12 rounded-lg bg-neutral-100 border border-gray-200 shrink-0 flex items-center justify-center p-1 relative">
<span className="text-[10px] font-bold text-neutral-400">ANKER</span>
<span className="absolute -top-1.5 -right-1.5 bg-neutral-700 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
</div>
<div className="min-w-0">
<h4 className="text-xs font-bold text-neutral-800 truncate" title="Anker 543 Bio USB-C to USB-C">Anker 543 Bio-Braided C-to-C</h4>
<p className="text-[11px] text-neutral-500 truncate">140W | 6ft Phantom Black</p>
</div>
</div>
<div className="text-right shrink-0">
<span className="text-xs font-bold text-neutral-900">৳ 1,290</span>
<span className="block text-[10px] text-neutral-400 line-through">৳ 1,450</span>
</div>
</div>

<div className="py-3 flex items-center justify-between gap-3">
<div className="flex items-center gap-3 min-w-0">
<div className="w-12 h-12 rounded-lg bg-neutral-100 border border-gray-200 shrink-0 flex items-center justify-center p-1 relative">
<span className="text-[10px] font-bold text-neutral-400">BASEUS</span>
<span className="absolute -top-1.5 -right-1.5 bg-neutral-700 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
</div>
<div className="min-w-0">
<h4 className="text-xs font-bold text-neutral-800 truncate" title="Baseus Shockproof Travel Pouch">Baseus Shockproof Travel Pouch</h4>
<p className="text-[11px] text-neutral-500 truncate">Waterproof EVA Shell</p>
</div>
</div>
<div className="text-right shrink-0">
<span className="text-xs font-bold text-neutral-900">৳ 770</span>
<span className="block text-[10px] text-neutral-400 line-through">৳ 950</span>
</div>
</div>
</div>

<div className="my-4 pt-3 border-t border-gray-100">
<label className="block text-xs font-semibold text-neutral-700 mb-1.5">Apply Promo Code</label>
<div className="flex gap-2">
<div className="relative flex-1">
<input className="w-full bg-[#F8F9FB] border border-emerald-500 rounded-lg px-3 py-2 text-xs font-mono uppercase text-emerald-700 font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500" type="text" defaultValue="NEXTZEN10" />
<svg className="w-4 h-4 text-emerald-600 absolute right-2.5 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<button className="bg-neutral-800 hover:bg-neutral-900 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
                Applied
              </button>
</div>

<div className="mt-2 flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 text-xs text-emerald-800">
<div className="flex items-center gap-1.5 truncate">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" fillRule="evenodd"></path></svg>
<span className="truncate font-semibold">NEXTZEN10 applied</span>
</div>
<span className="font-bold shrink-0">-৳ 300</span>
</div>
</div>

<div className="space-y-2.5 text-xs text-neutral-600 pt-3 border-t border-gray-100">
<div className="flex justify-between">
<span>Cart Subtotal</span>
<span className="font-semibold text-neutral-900">৳ 4,550</span>
</div>
<div className="flex justify-between items-center">
<span>Shipping (Standard BD)</span>
<span className="font-semibold text-neutral-900">৳ 60</span>
</div>
<div className="flex justify-between items-center text-emerald-700 font-medium">
<span>Voucher Discount</span>
<span className="font-bold">-৳ 300</span>
</div>
<div className="flex justify-between items-center text-neutral-500">
<span>Estimated VAT / TAX (0%)</span>
<span>Included</span>
</div>

<div className="pt-3 mt-2 border-t-2 border-dashed border-gray-200 flex justify-between items-baseline">
<div>
<span className="text-sm font-bold text-neutral-900 block">Total Payable</span>
<span className="text-[10px] text-neutral-400">Inclusive of all local duties</span>
</div>
<div className="text-right">
<span className="text-2xl font-black text-[#F0441E]">৳ 4,310</span>
</div>
</div>
</div>

<div className="mt-4 bg-[#FFF1EC] rounded-xl p-3 text-center border border-orange-200/70">
<p className="text-xs font-bold text-[#F0441E]">
              🎉 You are saving ৳ 1,100 on this order!
            </p>
<p className="text-[10px] text-neutral-500 mt-0.5">Original Retail Value: ৳ 5,410</p>
</div>

<div className="mt-5 pt-4 border-t border-gray-100 space-y-2.5 text-[11px] text-neutral-600">
<div className="flex items-center gap-2.5">
<svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span><strong>256-bit SSL</strong> Bank Encrypted Payment</span>
</div>
<div className="flex items-center gap-2.5">
<svg className="w-4 h-4 text-[#F0441E] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span><strong>7 Days</strong> Hassle-free Replacement Guarantee</span>
</div>
<div className="flex items-center gap-2.5">
<svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Earn <strong className="text-neutral-800">225 NextZen TechPoints</strong> on this order</span>
</div>
</div>
</div>

<div className="bg-white rounded-xl border border-gray-200 p-4 text-xs text-neutral-600 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<p className="font-bold text-neutral-900">Need help with checkout?</p>
<p className="text-[11px] text-neutral-400">Call support: 09612-NEXTZEN</p>
</div>
</div>
<a className="text-[#F0441E] font-bold text-xs hover:underline" href="#">Live Chat</a>
</div>
</div>
</div>
</main>
<section className="bg-white border-t border-gray-200 py-6 mt-12" data-purpose="features-bar">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
<div className="flex items-center justify-center md:justify-start gap-3">
<div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">100% Authentic</h5>
<p className="text-[11px] text-neutral-500">Official Brand Warranty</p>
</div>
</div>
<div className="flex items-center justify-center md:justify-start gap-3">
<div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">Super Fast Dispatch</h5>
<p className="text-[11px] text-neutral-500">Same Day &amp; Next Day BD</p>
</div>
</div>
<div className="flex items-center justify-center md:justify-start gap-3">
<div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">Secure Payments &amp; COD</h5>
<p className="text-[11px] text-neutral-500">bKash, Nagad, Cards &amp; Cash</p>
</div>
</div>
<div className="flex items-center justify-center md:justify-start gap-3">
<div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#F0441E] flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">24/7 Tech Support</h5>
<p className="text-[11px] text-neutral-500">Dedicated Expert Team</p>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
