import type { Metadata } from "next";
import ClearCartOnMount from "@/components/cart/ClearCartOnMount";

export const metadata: Metadata = {
  title: "Order Confirmed | NextZen",
  description: "Your NextZen order has been placed successfully.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const orderId = id ? `#${id}` : "your order";
  return (
    <>
<ClearCartOnMount />
<section className="max-w-[1280px] mx-auto w-full px-4 pt-4 pb-2">

<nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
<a className="hover:text-slate-600 transition-colors" href="/">Home</a>
<span>/</span>
<a className="hover:text-slate-600 transition-colors" href="/shop">Shop</a>
<span>/</span>
<a className="hover:text-slate-600 transition-colors" href="/checkout">Checkout</a>
<span>/</span>
<span className="text-brand font-semibold">Order Confirmation</span>
</nav>

<div className="max-w-3xl mx-auto py-2 mb-6">
<div className="flex items-center justify-between relative">

<div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[2px] bg-emerald-500 z-0"></div>

<div className="relative z-10 flex flex-col items-center text-center">
<div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<span className="text-xs font-semibold text-slate-800 mt-1.5">1. Address</span>
<span className="text-[10px] text-slate-400">Banani, Dhaka</span>
</div>

<div className="relative z-10 flex flex-col items-center text-center">
<div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<span className="text-xs font-semibold text-slate-800 mt-1.5">2. Delivery</span>
<span className="text-[10px] text-slate-400">Standard BD</span>
</div>

<div className="relative z-10 flex flex-col items-center text-center">
<div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<span className="text-xs font-semibold text-slate-800 mt-1.5">3. Payment</span>
<span className="text-[10px] text-slate-400">COD Verified</span>
</div>

<div className="relative z-10 flex flex-col items-center text-center">
<div className="w-9 h-9 rounded-full bg-brand text-white flex items-center justify-center font-bold text-xs ring-4 ring-brand/20 shadow-lg shadow-brand/30">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<span className="text-xs font-bold text-brand mt-1">4. Confirmation</span>
<span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded mt-0.5">Order Placed</span>
</div>
</div>
</div>
</section>
<main className="max-w-[1280px] mx-auto w-full px-4 pb-12 flex-1">

<section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm relative overflow-hidden" data-purpose="order-success-hero">

<div className="absolute -right-16 -top-16 w-64 h-64 bg-emerald-50 rounded-full blur-3xl pointer-events-none"></div>
<div className="absolute -left-16 -bottom-16 w-64 h-64 bg-brand/5 rounded-full blur-3xl pointer-events-none"></div>
<div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">

<div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
<div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 shadow-inner">
<svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
</div>
<div>
<div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Order Placed Successfully
            </div>
<h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Thank You, Rahim! Your Order is Confirmed.
            </h1>
<p className="text-sm text-slate-600 mt-1 max-w-xl leading-relaxed">
              We’ve received your order <strong className="text-slate-800">{orderId}</strong> and our dispatch team at the <span className="text-slate-800 font-medium">Banani Tech Fulfillment Center</span> is already preparing your package for shipment.
            </p>

<div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mt-4 pt-1">
<div className="bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 text-slate-700">
<span className="text-slate-400 font-medium">Order ID:</span>
<span className="font-mono font-bold text-slate-900">{orderId}</span>
<button className="text-slate-400 hover:text-brand ml-0.5" title="Copy Order ID">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
<div className="bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 text-slate-700">
<svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Today, 11 Sep 2026 | 08:52 AM</span>
</div>
<div className="bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 text-slate-700">
<span className="w-2 h-2 rounded-full bg-brand"></span>
<span>Payment: <strong>Cash on Delivery (COD)</strong></span>
</div>
<div className="bg-brand/10 border border-brand/20 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 text-brand font-medium">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Estimated Delivery: <strong>13 - 14 Sep 2026</strong></span>
</div>
</div>
</div>
</div>

<div className="flex flex-row lg:flex-col gap-2.5 w-full sm:w-auto shrink-0">
<a className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm shadow-brand/30 transition-all text-xs" href="#live-tracking">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Track Order Status
          </a>
<button className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl border border-slate-300 transition-all text-xs">
<svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Download Invoice (PDF)
          </button>
<button className="text-slate-400 hover:text-slate-600 text-[11px] font-medium text-center py-1 flex items-center justify-center gap-1">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Print Receipt
          </button>
</div>
</div>
</section>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

<div className="lg:col-span-8 space-y-6">

<section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" data-purpose="shipment-timeline-card" id="live-tracking">
<div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-lg bg-orange-100 text-brand flex items-center justify-center">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h2 className="text-base font-bold text-slate-900">Shipment Status &amp; Timeline</h2>
<p className="text-xs text-slate-500">Courier Partner: <span className="font-medium text-slate-800">Paperfly / Steadfast BD</span> (Standard Delivery)</p>
</div>
</div>
<div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Fulfillment in Progress
            </div>
</div>

<div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-3 before:w-0.5 before:bg-slate-200">

<div className="relative flex items-start gap-4">
<div className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-4 ring-white shadow-sm">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<div className="flex-1">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<h3 className="text-sm font-bold text-slate-900">Order Placed &amp; Verified</h3>
<span className="text-xs font-mono text-emerald-600 font-semibold">11 Sep, 08:52 AM</span>
</div>
<p className="text-xs text-slate-500 mt-0.5">Order confirmed via Verified Member COD quota. Banani warehouse assigned.</p>
</div>
</div>

<div className="relative flex items-start gap-4">
<div className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-brand text-white flex items-center justify-center ring-4 ring-brand/20 shadow-sm animate-pulse">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div className="flex-1 bg-[#FFF8F5] border border-brand/20 rounded-xl p-3">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<div className="flex items-center gap-2">
<h3 className="text-sm font-bold text-brand">Processing &amp; Packaging</h3>
<span className="bg-brand text-white text-[9px] font-bold px-1.5 py-0.2 rounded uppercase tracking-wider">Current Stage</span>
</div>
<span className="text-xs font-mono text-slate-600">Est: Today, 02:00 PM</span>
</div>
<p className="text-xs text-slate-600 mt-1">Products are being picked, quality checked, and packed in secure tamper-evident bubble bags.</p>
</div>
</div>

<div className="relative flex items-start gap-4 opacity-70">
<div className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-100 border-2 border-slate-300 text-slate-400 flex items-center justify-center ring-4 ring-white">
<span className="w-2 h-2 rounded-full bg-slate-300"></span>
</div>
<div className="flex-1">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<h3 className="text-sm font-semibold text-slate-700">Handover to Courier Partner</h3>
<span className="text-xs font-mono text-slate-400">Est: 12 Sep, 10:00 AM</span>
</div>
<p className="text-xs text-slate-400 mt-0.5">Package will be dispatched via Paperfly Express dispatch hub.</p>
</div>
</div>

<div className="relative flex items-start gap-4 opacity-70">
<div className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-100 border-2 border-slate-300 text-slate-400 flex items-center justify-center ring-4 ring-white">
<span className="w-2 h-2 rounded-full bg-slate-300"></span>
</div>
<div className="flex-1">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<h3 className="text-sm font-semibold text-slate-700">Out for Delivery</h3>
<span className="text-xs font-mono text-slate-400">Est: 13 Sep, 11:00 AM</span>
</div>
<p className="text-xs text-slate-400 mt-0.5">Assigned rider will contact you prior to arriving at your Banani address.</p>
</div>
</div>

<div className="relative flex items-start gap-4 opacity-70">
<div className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-100 border-2 border-slate-300 text-slate-400 flex items-center justify-center ring-4 ring-white">
<span className="w-2 h-2 rounded-full bg-slate-300"></span>
</div>
<div className="flex-1">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<h3 className="text-sm font-semibold text-slate-700">Delivered &amp; Payment Received</h3>
<span className="text-xs font-mono text-slate-400">Est: 13 - 14 Sep 2026</span>
</div>
<p className="text-xs text-slate-400 mt-0.5">Cash collection of ৳ 4,310 upon receiving and inspecting packages.</p>
</div>
</div>
</div>

<div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center gap-3 text-xs text-slate-600">
<svg className="w-5 h-5 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<div>
              You will receive automated real-time SMS notifications with live tracking links at <strong className="text-slate-800 font-mono">+880 1712-345678</strong> once dispatched.
            </div>
</div>
</section>

<section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" data-purpose="purchased-items-card">
<div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
<div className="flex items-center gap-2">
<h2 className="text-base font-bold text-slate-900">Items in this Order</h2>
<span className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full">3 Items</span>
</div>
<span className="text-xs text-slate-400">Standard Packaging</span>
</div>

<div className="divide-y divide-slate-100">

<article className="py-4 flex items-center justify-between gap-4">
<div className="flex items-center gap-4">

<div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0 relative overflow-hidden">
<span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">UGREEN</span>
<span className="absolute bottom-0 inset-x-0 bg-slate-200 text-slate-600 text-[8px] font-bold text-center py-0.5">GaN 65W</span>
</div>
<div>
<span className="inline-block text-[10px] font-bold text-brand bg-brand/10 px-1.5 py-0.2 rounded mb-0.5">GaN Fast Charger</span>
<h3 className="text-sm font-bold text-slate-900 leading-snug">UGREEN 65W GaN Fast Charger (3-Port USB-C &amp; USB-A)</h3>
<div className="flex flex-wrap items-center gap-x-3 text-xs text-slate-500 mt-1">
<span>Color: <strong className="text-slate-700">Space Gray</strong></span>
<span>Plug: <strong className="text-slate-700">UK 3-Pin</strong></span>
<span>SKU: <span className="font-mono text-[11px]">UG-GAN65-BLK</span></span>
<span className="text-emerald-600 font-medium">✓ 18M Warranty</span>
</div>
</div>
</div>
<div className="text-right shrink-0">
<div className="text-sm font-extrabold text-slate-900">৳ 2,490</div>
<div className="text-xs text-slate-400 line-through">৳ 3,290</div>
<div className="text-[11px] text-slate-500 mt-0.5 font-medium">Qty: 1</div>
</div>
</article>

<article className="py-4 flex items-center justify-between gap-4">
<div className="flex items-center gap-4">
<div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0 relative overflow-hidden">
<span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">ANKER</span>
<span className="absolute bottom-0 inset-x-0 bg-slate-200 text-slate-600 text-[8px] font-bold text-center py-0.5">140W</span>
</div>
<div>
<span className="inline-block text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded mb-0.5">Power Delivery 3.1</span>
<h3 className="text-sm font-bold text-slate-900 leading-snug">Anker 543 Bio-Braided C-to-C Cable (140W, 6ft)</h3>
<div className="flex flex-wrap items-center gap-x-3 text-xs text-slate-500 mt-1">
<span>Color: <strong className="text-slate-700">Phantom Black</strong></span>
<span>Length: <strong className="text-slate-700">1.8m (6ft)</strong></span>
<span className="text-emerald-600 font-medium">✓ 24M Warranty</span>
</div>
</div>
</div>
<div className="text-right shrink-0">
<div className="text-sm font-extrabold text-slate-900">৳ 1,290</div>
<div className="text-xs text-slate-400 line-through">৳ 1,450</div>
<div className="text-[11px] text-slate-500 mt-0.5 font-medium">Qty: 1</div>
</div>
</article>

<article className="py-4 flex items-center justify-between gap-4">
<div className="flex items-center gap-4">
<div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0 relative overflow-hidden">
<span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">BASEUS</span>
<span className="absolute bottom-0 inset-x-0 bg-slate-200 text-slate-600 text-[8px] font-bold text-center py-0.5">EVA Shell</span>
</div>
<div>
<span className="inline-block text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.2 rounded mb-0.5">Gadget Organizer</span>
<h3 className="text-sm font-bold text-slate-900 leading-snug">Baseus Shockproof Protective Hard Travel Pouch</h3>
<div className="flex flex-wrap items-center gap-x-3 text-xs text-slate-500 mt-1">
<span>Color: <strong className="text-slate-700">Charcoal Gray</strong></span>
<span>Shell: <strong className="text-slate-700">Water Repellent EVA</strong></span>
<span className="text-slate-600">Size: Medium</span>
</div>
</div>
</div>
<div className="text-right shrink-0">
<div className="text-sm font-extrabold text-slate-900">৳ 770</div>
<div className="text-xs text-slate-400 line-through">৳ 950</div>
<div className="text-[11px] text-slate-500 mt-0.5 font-medium">Qty: 1</div>
</div>
</article>
</div>
</section>

<section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" data-purpose="delivery-and-payment-meta">
<h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
            Delivery &amp; Recipient Information
          </h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">

<div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
<div className="flex items-center justify-between">
<span className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Shipping Address
                </span>
<span className="bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.2 rounded text-[10px]">HOME</span>
</div>
<div className="text-slate-700 leading-relaxed pt-1">
<p className="font-bold text-slate-900 text-sm">Rahim Ahmed</p>
<p className="font-mono text-slate-600">+880 1712-345678</p>
<p className="mt-1">House 42, Road 11, Block D, Banani</p>
<p>Dhaka - 1213, Bangladesh</p>
</div>
<div className="mt-3 pt-2 border-t border-slate-200 text-slate-500">
<span className="font-semibold text-slate-700">Rider Note:</span> "Call before arrival. Deliver at apartment 4B."
              </div>
</div>

<div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
<div className="flex items-center justify-between">
<span className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Payment &amp; Billing Details
                </span>
<span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.2 rounded text-[10px]">PAY AT DOORSTEP</span>
</div>
<div className="text-slate-700 leading-relaxed pt-1">
<p className="font-semibold text-slate-900">Cash on Delivery (COD)</p>
<p className="text-slate-500">Member Status: <span className="text-brand font-semibold">Verified Member PRO</span></p>
<p className="text-slate-500 mt-1">Verification Method: <span className="text-slate-800 font-medium">Auto-waived for phone-verified account</span></p>
</div>
<div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between">
<span className="font-semibold text-slate-700">Cash to Pay Rider:</span>
<span className="text-base font-extrabold text-brand">৳ 4,310</span>
</div>
</div>
</div>
</section>
</div>

<div className="lg:col-span-4 space-y-6">

<section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" data-purpose="pricing-breakdown-card">
<div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
<h2 className="text-base font-bold text-slate-900">Payment Summary</h2>
<span className="text-xs bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded">Paid via COD</span>
</div>

<div className="space-y-3 text-xs text-slate-600">
<div className="flex justify-between items-center">
<span>Cart Subtotal (3 Items)</span>
<span className="font-semibold text-slate-800">৳ 4,550</span>
</div>
<div className="flex justify-between items-center">
<span className="flex items-center gap-1">
                Shipping Fee
                <span className="text-[10px] text-slate-400">(Standard BD)</span>
</span>
<span className="font-semibold text-slate-800">৳ 60</span>
</div>
<div className="flex justify-between items-center text-emerald-600 font-medium">
<span className="flex items-center gap-1">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Voucher (WELCOME10)
              </span>
<span className="font-bold">-৳ 300</span>
</div>
<div className="flex justify-between items-center">
<span>COD Verification Handling</span>
<span className="text-emerald-600 font-medium">FREE (Waived)</span>
</div>
<div className="flex justify-between items-center text-slate-500">
<span>Estimated VAT / TAX (0%)</span>
<span className="text-slate-600">Included</span>
</div>
<div className="dashed-line pt-2 mt-2"></div>

<div className="pt-2 flex justify-between items-baseline">
<div>
<div className="text-sm font-bold text-slate-900">Total Payable</div>
<div className="text-[10px] text-slate-400">Inclusive of all local duties</div>
</div>
<div className="text-2xl font-black text-brand tracking-tight">৳ 4,310</div>
</div>

<div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3 text-center mt-4">
<p className="text-xs font-bold text-amber-800">
                🎉 You are saving ৳ 1,100 on this order!
              </p>
<p className="text-[10px] text-amber-700/80 mt-0.5">Original Combined Value: ৳ 5,410</p>
</div>
</div>

<div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-[11px] text-slate-500">
<div className="flex items-center gap-2">
<svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Bank-grade 256-bit SSL encrypted order</span>
</div>
<div className="flex items-center gap-2">
<svg className="w-4 h-4 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>7 Days hassle-free replacement guarantee</span>
</div>
</div>
</section>

<section className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-white border border-amber-200 rounded-2xl p-5 shadow-sm" data-purpose="loyalty-techpoints-card">
<div className="flex items-start gap-3">
<div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-sm shadow-amber-500/30">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div className="flex-1">
<span className="text-[10px] font-bold text-amber-800 uppercase tracking-wide bg-amber-100 px-2 py-0.5 rounded">Loyalty Perk</span>
<h3 className="text-sm font-bold text-slate-900 mt-1">+225 NextZen TechPoints Earned!</h3>
<p className="text-xs text-slate-600 mt-1 leading-normal">
                These points have been credited to your member balance. Redeemable as <strong className="text-slate-800">৳ 22.50 instant discount</strong> on future checkout.
              </p>
<div className="mt-3 pt-2 border-t border-amber-200/60 flex items-center justify-between text-xs">
<span className="text-slate-600">New Balance: <strong className="text-amber-800 font-bold">2,675 Points</strong></span>
<a className="text-brand font-semibold hover:underline flex items-center gap-0.5" href="/techpoints">View Rewards →</a>
</div>
</div>
</div>
</section>

<section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm" data-purpose="customer-support-card">
<div className="flex items-center gap-3 mb-3">
<div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h3 className="text-sm font-bold text-slate-900">Need Help with Order?</h3>
<p className="text-xs text-slate-500">Dedicated representative available 24/7</p>
</div>
</div>
<div className="space-y-2 text-xs text-slate-600 pt-1">
<div className="flex items-center justify-between">
<span>Hotline Assistance:</span>
<a className="font-bold text-slate-900 hover:text-brand" href="tel:09612-NEXTZEN">09612-NEXTZEN</a>
</div>
<div className="flex items-center justify-between">
<span>Email Support:</span>
<a className="font-medium text-slate-900 hover:text-brand" href="mailto:support@nextzen.com.bd">support@nextzen.com.bd</a>
</div>
</div>
<button className="w-full mt-4 bg-slate-100 hover:bg-brand hover:text-white text-slate-700 font-semibold py-2.5 rounded-xl transition-all text-xs flex items-center justify-center gap-2">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Start Live Chat with Support
          </button>
</section>
</div>
</div>

<section className="mt-14 pt-8 border-t border-slate-200" data-purpose="recommended-cross-sells">
<div className="flex items-center justify-between mb-6">
<div>
<h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Complementary Gadgets for Your Setup</h2>
<p className="text-xs text-slate-500 mt-0.5">Frequently purchased together with fast chargers and travel accessories</p>
</div>
<div className="flex items-center gap-2">
<button className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
<button className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

<article className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow relative flex flex-col justify-between">
<span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">Popular</span>
<div className="w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3 relative overflow-hidden">
<svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path></svg>
<span className="absolute bottom-2 text-[10px] font-bold text-slate-400 uppercase">20,000mAh 100W</span>
</div>
<div>
<div className="flex items-center gap-1 text-xs text-amber-500 font-semibold mb-1">
<span>★ 4.9</span>
<span className="text-slate-400 font-normal">(312)</span>
</div>
<h3 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">Baseus Blade 100W Ultra-Thin Laptop Power Bank 20,000mAh</h3>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-base font-extrabold text-slate-900">৳ 5,490</span>
<span className="text-xs text-slate-400 line-through">৳ 6,200</span>
</div>
</div>
<button className="w-full mt-3 bg-slate-50 hover:bg-brand hover:text-white text-slate-700 text-xs font-semibold py-2 rounded-xl border border-slate-200 hover:border-brand transition-all flex items-center justify-center gap-1.5">
            + Add to Cart
          </button>
</article>

<article className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow relative flex flex-col justify-between">
<span className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">Apple Orig</span>
<div className="w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3 relative overflow-hidden">
<svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path></svg>
<span className="absolute bottom-2 text-[10px] font-bold text-slate-400 uppercase">MagSafe USB-C</span>
</div>
<div>
<div className="flex items-center gap-1 text-xs text-amber-500 font-semibold mb-1">
<span>★ 5.0</span>
<span className="text-slate-400 font-normal">(840)</span>
</div>
<h3 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">Apple AirPods Pro (2nd Gen) with MagSafe Case (USB-C)</h3>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-base font-extrabold text-slate-900">৳ 18,990</span>
<span className="text-xs text-slate-400 line-through">৳ 21,500</span>
</div>
</div>
<button className="w-full mt-3 bg-slate-50 hover:bg-brand hover:text-white text-slate-700 text-xs font-semibold py-2 rounded-xl border border-slate-200 hover:border-brand transition-all flex items-center justify-center gap-1.5">
            + Add to Cart
          </button>
</article>

<article className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow relative flex flex-col justify-between">
<span className="absolute top-3 left-3 bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">Pro Tech</span>
<div className="w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3 relative overflow-hidden">
<svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path></svg>
<span className="absolute bottom-2 text-[10px] font-bold text-slate-400 uppercase">Quiet Clicks 8K</span>
</div>
<div>
<div className="flex items-center gap-1 text-xs text-amber-500 font-semibold mb-1">
<span>★ 4.8</span>
<span className="text-slate-400 font-normal">(195)</span>
</div>
<h3 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">Logitech MX Master 3S Wireless Performance Ergonomic Mouse</h3>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-base font-extrabold text-slate-900">৳ 10,990</span>
</div>
</div>
<button className="w-full mt-3 bg-slate-50 hover:bg-brand hover:text-white text-slate-700 text-xs font-semibold py-2 rounded-xl border border-slate-200 hover:border-brand transition-all flex items-center justify-center gap-1.5">
            + Add to Cart
          </button>
</article>

<article className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow relative flex flex-col justify-between">
<span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">-15%</span>
<div className="w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3 relative overflow-hidden">
<svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path></svg>
<span className="absolute bottom-2 text-[10px] font-bold text-slate-400 uppercase">30W PIQ 3.0</span>
</div>
<div>
<div className="flex items-center gap-1 text-xs text-amber-500 font-semibold mb-1">
<span>★ 4.9</span>
<span className="text-slate-400 font-normal">(420)</span>
</div>
<h3 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">Anker 511 Nano 3 30W PIQ 3.0 Ultra-Compact Wall Charger</h3>
<div className="mt-2 flex items-baseline gap-2">
<span className="text-base font-extrabold text-slate-900">৳ 1,690</span>
<span className="text-xs text-slate-400 line-through">৳ 1,990</span>
</div>
</div>
<button className="w-full mt-3 bg-slate-50 hover:bg-brand hover:text-white text-slate-700 text-xs font-semibold py-2 rounded-xl border border-slate-200 hover:border-brand transition-all flex items-center justify-center gap-1.5">
            + Add to Cart
          </button>
</article>
</div>

<div className="mt-10 text-center">
<a className="inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white text-sm font-bold px-8 py-3.5 rounded-full transition-all shadow-sm" href="/shop">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          Continue Shopping &amp; Explore More Deals
        </a>
</div>
</section>

</main>
<section className="bg-white border-t border-slate-200 py-6" data-purpose="service-guarantee-strip">
<div className="max-w-[1280px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-red-50 text-brand flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">100% Authentic</h4>
<p className="text-[11px] text-slate-500">Direct authorized warranty</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-orange-50 text-brand flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">Super Fast Dispatch</h4>
<p className="text-[11px] text-slate-500">Same day &amp; next day BD</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">Secure Payments &amp; COD</h4>
<p className="text-[11px] text-slate-500">bKash, Nagad, Cards &amp; Cash</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">24/7 Tech Support</h4>
<p className="text-[11px] text-slate-500">Dedicated expert team</p>
</div>
</div>
</div>
</section>
    </>
  );
}
