import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart | NextZen",
  description: "Review your cart and checkout securely at NextZen.",
};

export default function Page() {
  return (
    <>
<section className="max-w-[1360px] w-full mx-auto px-4 pt-5 pb-3" data-purpose="breadcrumbs-and-title">

<nav className="flex items-center text-xs text-gray-500 space-x-2 mb-3">
<a className="hover:text-brand-500 transition-colors" href="/"><i className="fa-solid fa-house text-gray-400 mr-1"></i>Home</a>
<span className="text-gray-300">/</span>
<a className="hover:text-brand-500 transition-colors" href="/shop">Shop</a>
<span className="text-gray-300">/</span>
<span className="text-gray-900 font-medium">Cart</span>
</nav>

<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4">
<div>
<h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 tracking-tight">
          Your Cart <span className="text-brand-500 font-semibold text-lg md:text-xl">(3 items)</span>
</h1>
<p className="text-xs md:text-sm text-gray-500 mt-1">Review your selected items, apply promotional vouchers, and proceed to checkout.</p>
</div>

<div className="bg-white border border-brand-200 rounded-xl p-3 shadow-xs max-w-md w-full md:w-auto" data-purpose="shipping-progress">
<div className="flex items-center justify-between text-xs mb-1.5">
<span className="font-medium text-gray-700 flex items-center gap-1.5">
<i className="fa-solid fa-truck-ramp-box text-brand-500"></i> Free Express Delivery
          </span>
<span className="font-bold text-brand-600">৳450 away</span>
</div>
<div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
<div className="bg-brand-500 h-2 rounded-full transition-all duration-500" style={{ width: "82%" }}></div>
</div>
<p className="text-[11px] text-gray-500 mt-1.5 leading-tight">
          Add just <strong className="text-gray-800">৳450</strong> more to qualify for <strong className="text-brand-600">Free Express Delivery</strong> nationwide!
        </p>
</div>
</div>
</section>
<main className="max-w-[1360px] w-full mx-auto px-4 py-4 flex-1" data-purpose="cart-layout-container">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

<div className="lg:col-span-8 space-y-4" data-purpose="cart-items-column">

<div className="hidden sm:grid grid-cols-12 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-100/80 px-4 py-3 rounded-lg border border-gray-200">
<div className="col-span-6">Product Details</div>
<div className="col-span-2 text-center">Unit Price</div>
<div className="col-span-2 text-center">Quantity</div>
<div className="col-span-2 text-right">Subtotal</div>
</div>

<div className="bg-white rounded-xl border border-surface-border shadow-xs divide-y divide-gray-100 overflow-hidden">

<article className="p-4 sm:p-5 hover:bg-slate-50/50 transition-colors" data-purpose="cart-item">
<div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">

<div className="sm:col-span-6 flex gap-4">
<div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-gray-50 border border-gray-200 flex-shrink-0 p-2 flex items-center justify-center relative group">

<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-plug text-2xl text-gray-400"></i>
</div>
<span className="absolute top-1 left-1 bg-brand-500 text-white text-[9px] font-bold px-1.5 py-0.2 rounded">-24%</span>
</div>
<div className="flex flex-col justify-between">
<div>
<span className="inline-block text-[10px] font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full mb-1">
                      GaN Fast Charger
                    </span>
<h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
<a className="hover:text-brand-500 transition-colors" href="#">UGREEN 65W GaN Fast Charger (3-Port USB-C &amp; USB-A)</a>
</h3>
<div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
<span>Color: <strong className="text-gray-700">Space Gray</strong></span>
<span className="text-gray-300">|</span>
<span>Plug: <strong className="text-gray-700">UK 3-Pin</strong></span>
</div>
</div>
<div className="flex items-center gap-3 mt-2 text-xs">
<span className="text-emerald-600 font-medium flex items-center gap-1">
<i className="fa-solid fa-circle-check text-[10px]"></i> In Stock
                    </span>
<span className="text-gray-400 text-[11px]">• 18 Months Official Warranty</span>
</div>
</div>
</div>

<div className="sm:col-span-2 sm:text-center flex sm:flex-col items-baseline sm:items-center justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0">
<span className="sm:hidden text-xs text-gray-500">Price:</span>
<div>
<div className="text-sm font-bold text-gray-900">৳ 2,490</div>
<div className="text-xs text-gray-400 line-through">৳ 3,290</div>
</div>
</div>

<div className="sm:col-span-2 flex items-center sm:justify-center justify-between">
<span className="sm:hidden text-xs text-gray-500">Quantity:</span>
<div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-2xs">
<button aria-label="Decrease quantity" className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-500 transition-colors" type="button">
<i className="fa-solid fa-minus text-[10px]"></i>
</button>
<input className="w-9 h-8 text-center text-xs font-semibold text-gray-900 border-0 focus:ring-0 p-0 bg-transparent" readOnly type="text" defaultValue="1" />
<button aria-label="Increase quantity" className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-500 transition-colors" type="button">
<i className="fa-solid fa-plus text-[10px]"></i>
</button>
</div>
</div>

<div className="sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-2 sm:pt-0">
<div className="text-sm sm:text-base font-bold text-brand-600">৳ 2,490</div>

<div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
<button className="hover:text-brand-500 transition-colors text-gray-500 flex items-center gap-1 text-[11px]" title="Save for later">
<i className="fa-regular fa-bookmark"></i>
<span className="hidden xl:inline">Save</span>
</button>
<button className="hover:text-red-600 transition-colors text-gray-400 hover:text-red-500 p-1" title="Remove item">
<i className="fa-regular fa-trash-can text-sm"></i>
</button>
</div>
</div>
</div>
</article>

<article className="p-4 sm:p-5 hover:bg-slate-50/50 transition-colors" data-purpose="cart-item">
<div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">

<div className="sm:col-span-6 flex gap-4">
<div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-gray-50 border border-gray-200 flex-shrink-0 p-2 flex items-center justify-center relative">
<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-network-wired text-2xl text-gray-400"></i>
</div>
</div>
<div className="flex flex-col justify-between">
<div>
<span className="inline-block text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full mb-1">
                      Power Delivery 3.1
                    </span>
<h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
<a className="hover:text-brand-500 transition-colors" href="#">Anker 543 USB-C to USB-C Bio-Braided Fast Cable (140W, 6ft)</a>
</h3>
<div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
<span>Color: <strong className="text-gray-700">Phantom Black</strong></span>
<span className="text-gray-300">|</span>
<span>Length: <strong className="text-gray-700">1.8m (6ft)</strong></span>
</div>
</div>
<div className="flex items-center gap-3 mt-2 text-xs">
<span className="text-emerald-600 font-medium flex items-center gap-1">
<i className="fa-solid fa-circle-check text-[10px]"></i> In Stock
                    </span>
<span className="text-gray-400 text-[11px]">• 24 Months Warranty</span>
</div>
</div>
</div>

<div className="sm:col-span-2 sm:text-center flex sm:flex-col items-baseline sm:items-center justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0">
<span className="sm:hidden text-xs text-gray-500">Price:</span>
<div>
<div className="text-sm font-bold text-gray-900">৳ 1,290</div>
</div>
</div>

<div className="sm:col-span-2 flex items-center sm:justify-center justify-between">
<span className="sm:hidden text-xs text-gray-500">Quantity:</span>
<div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-2xs">
<button aria-label="Decrease quantity" className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-500 transition-colors" type="button">
<i className="fa-solid fa-minus text-[10px]"></i>
</button>
<input className="w-9 h-8 text-center text-xs font-semibold text-gray-900 border-0 focus:ring-0 p-0 bg-transparent" readOnly type="text" defaultValue="1" />
<button aria-label="Increase quantity" className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-500 transition-colors" type="button">
<i className="fa-solid fa-plus text-[10px]"></i>
</button>
</div>
</div>

<div className="sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-2 sm:pt-0">
<div className="text-sm sm:text-base font-bold text-brand-600">৳ 1,290</div>

<div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
<button className="hover:text-brand-500 transition-colors text-gray-500 flex items-center gap-1 text-[11px]" title="Save for later">
<i className="fa-regular fa-bookmark"></i>
<span className="hidden xl:inline">Save</span>
</button>
<button className="hover:text-red-600 transition-colors text-gray-400 hover:text-red-500 p-1" title="Remove item">
<i className="fa-regular fa-trash-can text-sm"></i>
</button>
</div>
</div>
</div>
</article>

<article className="p-4 sm:p-5 hover:bg-slate-50/50 transition-colors" data-purpose="cart-item">
<div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">

<div className="sm:col-span-6 flex gap-4">
<div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-gray-50 border border-gray-200 flex-shrink-0 p-2 flex items-center justify-center relative">
<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-box-archive text-2xl text-gray-400"></i>
</div>
</div>
<div className="flex flex-col justify-between">
<div>
<span className="inline-block text-[10px] font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full mb-1">
                      Gadget Organizer
                    </span>
<h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
<a className="hover:text-brand-500 transition-colors" href="#">Baseus Shockproof Protective Hard Travel Pouch</a>
</h3>
<div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
<span>Size: <strong className="text-gray-700">Medium (Compact)</strong></span>
<span className="text-gray-300">|</span>
<span>Color: <strong className="text-gray-700">Charcoal Gray</strong></span>
</div>
</div>
<div className="flex items-center gap-3 mt-2 text-xs">
<span className="text-emerald-600 font-medium flex items-center gap-1">
<i className="fa-solid fa-circle-check text-[10px]"></i> In Stock
                    </span>
<span className="text-gray-400 text-[11px]">• Water Repellent Nylon</span>
</div>
</div>
</div>

<div className="sm:col-span-2 sm:text-center flex sm:flex-col items-baseline sm:items-center justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0">
<span className="sm:hidden text-xs text-gray-500">Price:</span>
<div>
<div className="text-sm font-bold text-gray-900">৳ 770</div>
<div className="text-xs text-gray-400 line-through">৳ 950</div>
</div>
</div>

<div className="sm:col-span-2 flex items-center sm:justify-center justify-between">
<span className="sm:hidden text-xs text-gray-500">Quantity:</span>
<div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-2xs">
<button aria-label="Decrease quantity" className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-500 transition-colors" type="button">
<i className="fa-solid fa-minus text-[10px]"></i>
</button>
<input className="w-9 h-8 text-center text-xs font-semibold text-gray-900 border-0 focus:ring-0 p-0 bg-transparent" readOnly type="text" defaultValue="1" />
<button aria-label="Increase quantity" className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-brand-500 transition-colors" type="button">
<i className="fa-solid fa-plus text-[10px]"></i>
</button>
</div>
</div>

<div className="sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-2 sm:pt-0">
<div className="text-sm sm:text-base font-bold text-brand-600">৳ 770</div>

<div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
<button className="hover:text-brand-500 transition-colors text-gray-500 flex items-center gap-1 text-[11px]" title="Save for later">
<i className="fa-regular fa-bookmark"></i>
<span className="hidden xl:inline">Save</span>
</button>
<button className="hover:text-red-600 transition-colors text-gray-400 hover:text-red-500 p-1" title="Remove item">
<i className="fa-regular fa-trash-can text-sm"></i>
</button>
</div>
</div>
</div>
</article>
</div>

<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
<a className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 hover:text-brand-600 transition-colors" href="/shop">
<i className="fa-solid fa-arrow-left text-xs"></i>
<span>Continue Shopping</span>
</a>
<div className="flex items-center space-x-4">
<button className="text-xs text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1.5" type="button">
<i className="fa-regular fa-trash-can"></i>
<span>Clear Cart</span>
</button>
<button className="text-xs font-medium text-gray-700 hover:text-brand-500 transition-colors border border-gray-300 rounded-lg px-3 py-2 bg-white hover:bg-gray-50" type="button">
<i className="fa-solid fa-rotate-right mr-1 text-gray-400"></i> Update Cart
            </button>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">

<div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
<div className="flex items-center gap-2 mb-2 text-xs font-semibold text-gray-800">
<i className="fa-solid fa-location-dot text-brand-500"></i>
<span>Estimate Delivery Time to Your Area</span>
</div>
<div className="flex gap-2">
<input className="text-xs rounded-lg border-gray-300 flex-1 focus:ring-brand-500 focus:border-brand-500" placeholder="Enter Area or Zip Code (e.g. 1206)" type="text" />
<button className="bg-gray-900 hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors">Check</button>
</div>
<span className="text-[11px] text-gray-400 mt-2">Standard Delivery inside Dhaka: 24-48 Hours</span>
</div>

<div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-center gap-3.5">
<div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm font-bold text-lg">
<i className="fa-solid fa-coins"></i>
</div>
<div>
<h4 className="text-xs font-bold text-amber-900">Earn 225 NextZen TechPoints</h4>
<p className="text-[11px] text-amber-700 leading-snug mt-0.5">
                Complete this purchase to automatically accumulate loyalty points redeemable for instant checkout discounts.
              </p>
</div>
</div>
</div>
</div>

<div className="lg:col-span-4" data-purpose="order-summary-column">
<div className="bg-white rounded-xl border border-surface-border shadow-sm p-6 sticky top-24 space-y-6">
<div className="border-b border-gray-100 pb-4">
<h2 className="text-lg font-heading font-bold text-gray-900 flex items-center justify-between">
<span>Order Summary</span>
<span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">3 Items</span>
</h2>
</div>

<div className="space-y-3 text-xs text-gray-600 border-b border-gray-100 pb-5">
<div className="flex justify-between items-center">
<span>Subtotal (3 items)</span>
<span className="font-semibold text-gray-900 text-sm">৳ 4,550</span>
</div>
<div className="flex justify-between items-center">
<span className="flex items-center gap-1.5">
<span>Estimated Shipping</span>
<i className="fa-solid fa-circle-info text-gray-400 text-[11px]" title="Standard Home Delivery"></i>
</span>
<span className="font-semibold text-gray-900">৳ 60</span>
</div>
<div className="flex justify-between items-center text-emerald-600">
<span className="flex items-center gap-1">
<i className="fa-solid fa-tag"></i> Special Flash Discount
              </span>
<span className="font-semibold">-৳ 300</span>
</div>
<div className="flex justify-between items-center text-gray-500">
<span>Estimated Tax / VAT</span>
<span className="text-gray-600 font-medium">Included</span>
</div>
</div>

<div className="space-y-2">
<label className="text-xs font-semibold text-gray-700 block">Apply Voucher or Promo Code</label>
<div className="flex gap-2">
<div className="relative flex-1">
<i className="fa-solid fa-ticket absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
<input className="w-full pl-8 pr-3 py-2 text-xs font-mono font-medium rounded-lg border-gray-300 focus:ring-brand-500 focus:border-brand-500 uppercase" placeholder="Enter coupon code" type="text" defaultValue="NEXTZEN10" />
</div>
<button className="bg-gray-800 hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
                Applied
              </button>
</div>

<div className="bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1.5 flex items-center justify-between text-xs text-emerald-800">
<span className="flex items-center gap-1.5 font-medium">
<i className="fa-solid fa-check text-emerald-600"></i> Code <strong>NEXTZEN10</strong> applied (-৳300)
              </span>
<button className="text-emerald-700 hover:text-emerald-900 text-xs"><i className="fa-solid fa-xmark"></i></button>
</div>
</div>

<div className="bg-gray-50 -mx-6 px-6 py-4 border-y border-gray-100">
<div className="flex justify-between items-baseline">
<div>
<span className="text-sm font-bold text-gray-900 block">Total Amount</span>
<span className="text-[11px] text-gray-500">Inclusive of all local taxes</span>
</div>
<div className="text-right">
<div className="text-2xl font-extrabold text-brand-500 font-heading">৳ 4,310</div>
<div className="text-[11px] font-semibold text-emerald-600">You saved ৳ 1,100 on this order!</div>
</div>
</div>
</div>

<div className="space-y-3">
<a className="w-full bg-brand-500 hover:bg-brand-600 text-white font-heading font-bold text-sm sm:text-base py-3.5 px-4 rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-brand-500/25 transition-all transform active:scale-[0.99] text-center" href="/checkout">
<span>Proceed to Checkout</span>
<i className="fa-solid fa-arrow-right"></i>
</a>
<div className="text-center">
<a className="text-xs text-gray-500 hover:text-gray-800 underline transition-colors" href="#">
                or Continue Shopping in Accessories
              </a>
</div>
</div>

<div className="border-t border-gray-100 pt-4 space-y-3">
<div className="flex items-center justify-center gap-2 text-xs text-gray-500">
<i className="fa-solid fa-shield-halved text-emerald-600"></i>
<span className="font-medium text-gray-700">Bank-grade 256-bit SSL Secure Checkout</span>
</div>

<div className="flex items-center justify-center gap-3 pt-1 flex-wrap text-gray-600">
<span className="px-2 py-1 bg-gray-100 rounded text-[11px] font-semibold">bKash</span>
<span className="px-2 py-1 bg-gray-100 rounded text-[11px] font-semibold">Nagad</span>
<span className="px-2 py-1 bg-gray-100 rounded text-[11px] font-semibold">VISA</span>
<span className="px-2 py-1 bg-gray-100 rounded text-[11px] font-semibold">MasterCard</span>
<span className="px-2 py-1 bg-gray-100 rounded text-[11px] font-semibold">Cash on Delivery</span>
</div>

<ul className="text-[11px] text-gray-500 space-y-1.5 pt-2 border-t border-gray-50">
<li className="flex items-center gap-2">
<i className="fa-solid fa-arrow-rotate-left text-brand-500"></i>
<span>7-Day Hassle-Free Return Policy</span>
</li>
<li className="flex items-center gap-2">
<i className="fa-solid fa-certificate text-brand-500"></i>
<span>100% Guaranteed Authentic Tech</span>
</li>
</ul>
</div>
</div>
</div>
</div>
</main>
<section className="max-w-[1360px] w-full mx-auto px-4 py-8 mt-6" data-purpose="recommended-cross-sells">
<div className="flex items-center justify-between mb-5">
<div>
<h2 className="text-xl font-heading font-bold text-gray-900">You May Also Like</h2>
<p className="text-xs text-gray-500 mt-0.5">Frequently added together by verified NextZen tech buyers</p>
</div>
<div className="flex items-center gap-2">
<button aria-label="Previous" className="w-8 h-8 rounded-full border border-gray-300 bg-white hover:bg-gray-100 flex items-center justify-center text-xs text-gray-600 transition-colors">
<i className="fa-solid fa-chevron-left"></i>
</button>
<button aria-label="Next" className="w-8 h-8 rounded-full border border-gray-300 bg-white hover:bg-gray-100 flex items-center justify-center text-xs text-gray-600 transition-colors">
<i className="fa-solid fa-chevron-right"></i>
</button>
</div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">

<div className="bg-white rounded-xl border border-surface-border p-4 hover:shadow-md transition-shadow flex flex-col justify-between group">
<div>
<div className="relative bg-gray-50 rounded-lg p-4 mb-3 flex items-center justify-center aspect-square">
<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-battery-three-quarters text-3xl text-gray-400"></i>
</div>
<span className="absolute top-2 left-2 bg-brand-100 text-brand-600 text-[10px] font-bold px-2 py-0.5 rounded">Popular</span>
<button className="absolute top-2 right-2 text-gray-400 hover:text-brand-500 transition-colors">
<i className="fa-regular fa-heart"></i>
</button>
</div>
<div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
<i className="fa-solid fa-star"></i>
<span className="text-gray-700 font-semibold text-xs ml-0.5">4.9</span>
<span className="text-gray-400 text-[11px]">(312)</span>
</div>
<h3 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-brand-500 transition-colors">
            Baseus Blade 100W Ultra-Thin Laptop Power Bank 20,000mAh
          </h3>
</div>
<div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
<div>
<span className="text-xs font-bold text-gray-900 block">৳ 5,490</span>
<span className="text-[10px] text-gray-400 line-through">৳ 6,200</span>
</div>
<button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
<i className="fa-solid fa-plus text-[10px]"></i> Add
          </button>
</div>
</div>

<div className="bg-white rounded-xl border border-surface-border p-4 hover:shadow-md transition-shadow flex flex-col justify-between group">
<div>
<div className="relative bg-gray-50 rounded-lg p-4 mb-3 flex items-center justify-center aspect-square">
<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-headphones text-3xl text-gray-400"></i>
</div>
<span className="absolute top-2 left-2 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded">Apple Orig</span>
<button className="absolute top-2 right-2 text-gray-400 hover:text-brand-500 transition-colors">
<i className="fa-regular fa-heart"></i>
</button>
</div>
<div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
<i className="fa-solid fa-star"></i>
<span className="text-gray-700 font-semibold text-xs ml-0.5">5.0</span>
<span className="text-gray-400 text-[11px]">(840)</span>
</div>
<h3 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-brand-500 transition-colors">
            Apple AirPods Pro (2nd Gen) with MagSafe Case (USB-C)
          </h3>
</div>
<div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
<div>
<span className="text-xs font-bold text-gray-900 block">৳ 18,990</span>
<span className="text-[10px] text-gray-400 line-through">৳ 21,500</span>
</div>
<button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
<i className="fa-solid fa-plus text-[10px]"></i> Add
          </button>
</div>
</div>

<div className="bg-white rounded-xl border border-surface-border p-4 hover:shadow-md transition-shadow flex flex-col justify-between group">
<div>
<div className="relative bg-gray-50 rounded-lg p-4 mb-3 flex items-center justify-center aspect-square">
<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-computer-mouse text-3xl text-gray-400"></i>
</div>
<span className="absolute top-2 left-2 bg-gray-900 text-white text-[10px] font-bold px-2 py-0.5 rounded">Pro Tech</span>
<button className="absolute top-2 right-2 text-gray-400 hover:text-brand-500 transition-colors">
<i className="fa-regular fa-heart"></i>
</button>
</div>
<div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
<i className="fa-solid fa-star"></i>
<span className="text-gray-700 font-semibold text-xs ml-0.5">4.8</span>
<span className="text-gray-400 text-[11px]">(195)</span>
</div>
<h3 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-brand-500 transition-colors">
            Logitech MX Master 3S Wireless Performance Ergonomic Mouse
          </h3>
</div>
<div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
<div>
<span className="text-xs font-bold text-gray-900 block">৳ 10,990</span>
</div>
<button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
<i className="fa-solid fa-plus text-[10px]"></i> Add
          </button>
</div>
</div>

<div className="bg-white rounded-xl border border-surface-border p-4 hover:shadow-md transition-shadow flex flex-col justify-between group">
<div>
<div className="relative bg-gray-50 rounded-lg p-4 mb-3 flex items-center justify-center aspect-square">
<div className="w-full h-full rounded bg-gray-200 flex items-center justify-center text-gray-400">
<i className="fa-solid fa-charging-station text-3xl text-gray-400"></i>
</div>
<span className="absolute top-2 left-2 bg-brand-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">-15%</span>
<button className="absolute top-2 right-2 text-gray-400 hover:text-brand-500 transition-colors">
<i className="fa-regular fa-heart"></i>
</button>
</div>
<div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
<i className="fa-solid fa-star"></i>
<span className="text-gray-700 font-semibold text-xs ml-0.5">4.9</span>
<span className="text-gray-400 text-[11px]">(420)</span>
</div>
<h3 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-brand-500 transition-colors">
            Anker 511 Nano 3 30W PIQ 3.0 Ultra-Compact Wall Charger
          </h3>
</div>
<div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
<div>
<span className="text-xs font-bold text-gray-900 block">৳ 1,690</span>
<span className="text-[10px] text-gray-400 line-through">৳ 1,990</span>
</div>
<button className="bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
<i className="fa-solid fa-plus text-[10px]"></i> Add
          </button>
</div>
</div>
</div>
</section>
<section className="border-t border-b border-gray-200 bg-white py-8 my-6" data-purpose="guarantee-value-props">
<div className="max-w-[1360px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
<div className="flex items-center gap-3.5">
<div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0 text-xl">
<i className="fa-solid fa-award"></i>
</div>
<div>
<h4 className="text-xs sm:text-sm font-bold text-gray-900">100% Authentic</h4>
<p className="text-[11px] text-gray-500 leading-tight mt-0.5">Sourced directly from authorized brand distributors</p>
</div>
</div>
<div className="flex items-center gap-3.5">
<div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0 text-xl">
<i className="fa-solid fa-truck-bolt"></i>
</div>
<div>
<h4 className="text-xs sm:text-sm font-bold text-gray-900">Fast Delivery</h4>
<p className="text-[11px] text-gray-500 leading-tight mt-0.5">24h inside Dhaka, 48-72h nationwide delivery</p>
</div>
</div>
<div className="flex items-center gap-3.5">
<div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0 text-xl">
<i className="fa-solid fa-shield-check"></i>
</div>
<div>
<h4 className="text-xs sm:text-sm font-bold text-gray-900">Secure Payments</h4>
<p className="text-[11px] text-gray-500 leading-tight mt-0.5">SSL encrypted bKash, Card &amp; Cash on Delivery</p>
</div>
</div>
<div className="flex items-center gap-3.5">
<div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0 text-xl">
<i className="fa-solid fa-headset"></i>
</div>
<div>
<h4 className="text-xs sm:text-sm font-bold text-gray-900">24/7 Tech Support</h4>
<p className="text-[11px] text-gray-500 leading-tight mt-0.5">Dedicated specialist assistance anytime you need</p>
</div>
</div>
</div>
</section>
    </>
  );
}
