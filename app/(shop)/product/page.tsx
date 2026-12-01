import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Details | NextZen",
  description: "Product details, specifications, reviews and best price in Bangladesh at NextZen.",
};

export default function Page() {
  return (
    <>
<main className="flex-1 max-w-[1360px] mx-auto w-full px-4 py-5 space-y-6">

<section className="flex flex-wrap items-center justify-between gap-3 text-xs" data-purpose="breadcrumbs-section">
<nav className="flex items-center space-x-2 text-slate-500 font-medium">
<a className="hover:text-brand transition" href="/">Home</a>
<span>/</span>
<a className="hover:text-brand transition" href="/shop">Shop</a>
<span>/</span>
<a className="hover:text-brand transition" href="#">Charging &amp; GaN Power</a>
<span>/</span>
<span className="text-slate-800 font-semibold truncate max-w-xs md:max-w-md">UGREEN 65W GaN Fast Charger</span>
</nav>
<div className="flex items-center space-x-2">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 font-semibold rounded-full border border-emerald-200">
<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          In Stock - Ready to Ship
        </span>
<span className="text-slate-400">|</span>
<span className="text-slate-500 font-mono">SKU: UG-GAN65-BLK</span>
</div>
</section>

<section className="bg-white rounded-xl border border-slate-200 p-4 lg:p-6 shadow-sm" data-purpose="product-main-grid">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

<div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">

<div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto sm:w-20 flex-shrink-0" data-purpose="thumbnail-strip">

<button className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border-2 border-brand p-1 bg-slate-50 flex items-center justify-center focus:outline-none">
<div className="w-full h-full bg-slate-900 rounded-md flex items-center justify-center text-white text-[10px] font-mono tracking-tighter">
                FRONT
              </div>
</button>

<button className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border border-slate-200 p-1 bg-slate-50 flex items-center justify-center hover:border-slate-300 transition focus:outline-none">
<div className="w-full h-full bg-slate-800 rounded-md flex items-center justify-center text-slate-300 text-[10px] font-mono tracking-tighter">
                3 PORTS
              </div>
</button>

<button className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border border-slate-200 p-1 bg-slate-50 flex items-center justify-center hover:border-slate-300 transition focus:outline-none">
<div className="w-full h-full bg-slate-700 rounded-md flex items-center justify-center text-slate-300 text-[10px] font-mono tracking-tighter">
                FOLD PIN
              </div>
</button>

<button className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border border-slate-200 p-1 bg-slate-50 flex items-center justify-center hover:border-slate-300 transition focus:outline-none">
<div className="w-full h-full bg-slate-600 rounded-md flex items-center justify-center text-slate-300 text-[10px] font-mono tracking-tighter">
                SCALE
              </div>
</button>
</div>

<div className="flex-1 flex flex-col">
<div className="relative w-full aspect-square bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center p-6 group overflow-hidden">

<div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
<span className="bg-brand text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm">-24% OFF</span>
<span className="bg-slate-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">Official Warranty</span>
<span className="bg-blue-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">GaN III Tech</span>
</div>

<div className="absolute top-4 right-4 z-10">
<button className="bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 p-2 rounded-full border border-slate-200 shadow-sm transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>

<div className="w-64 h-64 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl shadow-2xl flex flex-col items-center justify-between p-6 border-4 border-slate-700 relative transform transition duration-500 group-hover:scale-105">
<div className="w-full flex justify-between items-center">
<span className="text-xs font-black tracking-widest text-slate-400">UGREEN</span>
<span className="text-[10px] font-mono bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">GaN 65W</span>
</div>
<div className="text-center py-4">
<div className="text-3xl font-black text-slate-100 tracking-wider">Nexode</div>
<div className="text-[11px] text-slate-400 mt-1">Smart Fast Charging</div>
</div>

<div className="w-full bg-slate-950/80 rounded-xl p-2.5 border border-slate-700 flex flex-col gap-2">
<div className="flex items-center justify-between text-[9px] font-mono text-slate-400 px-1">
<span>USB-C1 (65W)</span>
<div className="w-5 h-1.5 bg-brand rounded"></div>
</div>
<div className="flex items-center justify-between text-[9px] font-mono text-slate-400 px-1">
<span>USB-C2 (65W)</span>
<div className="w-5 h-1.5 bg-brand rounded"></div>
</div>
<div className="flex items-center justify-between text-[9px] font-mono text-slate-400 px-1">
<span>USB-A (22.5W)</span>
<div className="w-6 h-2 bg-purple-500 rounded-sm"></div>
</div>
</div>
</div>
</div>

<div className="flex items-center justify-around py-3 mt-2 border-t border-slate-100 text-xs font-semibold text-slate-600">
<button className="flex items-center gap-1.5 hover:text-brand transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Add to Wishlist
              </button>
<span className="text-slate-300">|</span>
<button className="flex items-center gap-1.5 hover:text-brand transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Compare
              </button>
<span className="text-slate-300">|</span>
<button className="flex items-center gap-1.5 hover:text-brand transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Share
              </button>
</div>
</div>
</div>

<div className="lg:col-span-6 flex flex-col justify-between" data-purpose="product-details-pane">
<div>

<div className="flex items-center justify-between gap-2">
<a className="text-xs font-bold uppercase tracking-wider text-brand hover:underline" href="#ugreen">UGREEN Official Store</a>
<span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
<svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                Authentic Reseller Partner
              </span>
</div>

<h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2 leading-tight">
              UGREEN 65W GaN Fast Charger (3-Port USB-C &amp; USB-A Desktop &amp; Travel Adapter)
            </h1>

<div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-600 pb-3 border-b border-slate-100">
<div className="flex items-center text-amber-500">
<div className="flex">
<svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
<svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
</div>
<span className="ml-1.5 font-bold text-slate-800 text-sm">4.9</span>
</div>
<span className="text-slate-300">•</span>
<a className="text-brand font-medium hover:underline" href="#reviews">128 Verified Ratings</a>
<span className="text-slate-300">•</span>
<span>46 Answered Questions</span>
<span className="text-slate-300">•</span>
<span className="text-emerald-700 font-semibold">1,420+ Sold</span>
</div>

<div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
<div className="flex items-baseline gap-3">
<span className="text-3xl sm:text-4xl font-black text-slate-900">৳ 2,490</span>
<span className="text-lg text-slate-400 line-through">৳ 3,290</span>
<span className="bg-brand/10 text-brand text-xs font-bold px-2.5 py-1 rounded">Save ৳800 (24% Off)</span>
</div>
<div className="mt-2 flex items-center gap-2 text-xs font-medium text-amber-700">
<svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"></path></svg>
<span>Earn <strong>125 NextZen TechPoints</strong> on this purchase (approx. ৳125 store value).</span>
</div>
</div>

<ul className="mt-4 space-y-2 text-xs text-slate-600" data-purpose="product-highlights">
<li className="flex items-start gap-2">
<svg className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
<span><strong>65W Max High-Speed Fast Charging:</strong> Powers MacBook Pro 13" from 0 to 100% in 1.8 hrs.</span>
</li>
<li className="flex items-start gap-2">
<svg className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
<span><strong>Latest GaN III Technology:</strong> 50% more compact footprint and runs cooler during heavy loads.</span>
</li>
<li className="flex items-start gap-2">
<svg className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
<span><strong>3 Multi-Device Ports:</strong> 2x USB-C PD 3.0 + 1x USB-A QC 4.0 with Smart Power Distribution.</span>
</li>
<li className="flex items-start gap-2">
<svg className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
<span><strong>Safety Certified:</strong> Includes Over-Voltage Protection and TempGuard™ 2.0 thermal monitoring.</span>
</li>
</ul>

<div className="mt-5 pt-4 border-t border-slate-100 space-y-4">

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1.5">Color: <span className="text-slate-900 font-bold">Space Gray / Matte Black</span></label>
<div className="flex items-center gap-2">
<button className="px-3 py-1.5 rounded-md border-2 border-brand text-xs font-bold bg-white text-slate-900 flex items-center gap-2 shadow-xs">
<span className="w-3.5 h-3.5 rounded-full bg-slate-800 border border-slate-300"></span>
                    Space Gray
                  </button>
<button className="px-3 py-1.5 rounded-md border border-slate-200 text-xs font-medium bg-white text-slate-600 hover:border-slate-300 flex items-center gap-2">
<span className="w-3.5 h-3.5 rounded-full bg-white border border-slate-400"></span>
                    Glacier White
                  </button>
</div>
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1.5">Plug Variant: <span className="text-slate-900 font-bold">UK 3-Pin (Standard BD)</span></label>
<div className="flex items-center gap-2">
<button className="px-3 py-1.5 rounded-md border-2 border-brand text-xs font-bold bg-white text-slate-900">
                    UK 3-Pin (Standard)
                  </button>
<button className="px-3 py-1.5 rounded-md border border-slate-200 text-xs font-medium bg-white text-slate-600 hover:border-slate-300">
                    US Foldable 2-Pin
                  </button>
</div>
</div>
</div>

<div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
<div className="flex flex-wrap items-center gap-3">

<div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden h-12">
<button className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 transition text-base font-bold">-</button>
<input className="w-12 text-center text-sm font-bold text-slate-800 border-none ring-0 focus:ring-0 p-0" readOnly type="text" defaultValue="1" />
<button className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 transition text-base font-bold">+</button>
</div>

<button className="flex-1 bg-brand hover:bg-brand-600 text-white font-bold h-12 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 text-sm shadow-sm hover:shadow-md">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Add to Cart
                </button>

<button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 px-8 rounded-lg transition duration-200 text-sm shadow-sm hover:shadow-md">
                  Buy Now
                </button>
</div>

<div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 pt-1">
<span>⚡ Maximum limit: 5 units per verified account.</span>
<span className="text-slate-700 font-semibold">EMI starts from <strong>৳415/mo</strong> on 12+ leading banks</span>
</div>
</div>

<div className="mt-6 p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3" data-purpose="delivery-checker-box">
<div className="flex items-center gap-2">
<div className="relative flex-1">
<input className="w-full text-xs py-2 px-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-brand" placeholder="Enter Delivery Area (e.g. Gulshan-2, Dhaka)" type="text" />
</div>
<button className="bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-slate-700 transition">
                  Check
                </button>
</div>
<div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
<div className="flex items-center gap-1.5 text-slate-700">
<svg className="w-3.5 h-3.5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Standard Delivery (24-48h, ৳60)</span>
</div>
<div className="flex items-center gap-1.5 text-slate-700">
<svg className="w-3.5 h-3.5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Express Same-Day Dhaka Available</span>
</div>
<div className="flex items-center gap-1.5 text-slate-700">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>18 Months Official Warranty</span>
</div>
<div className="flex items-center gap-1.5 text-slate-700">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>7 Days Easy Return Policy</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

<section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm" data-purpose="frequently-bought-together">
<div className="flex items-center justify-between mb-4">
<h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
<span className="w-2.5 h-2.5 rounded-full bg-brand"></span>
          Frequently Bought Together
        </h2>
<span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Save ৳550 on combo</span>
</div>
<div className="flex flex-col lg:flex-row items-center gap-6 justify-between">

<div className="flex flex-wrap items-center gap-3">

<div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
<div className="w-12 h-12 bg-slate-900 text-white rounded flex items-center justify-center text-[9px] font-mono">
              65W GaN
            </div>
<div className="text-xs">
<span className="font-bold text-slate-900 block truncate max-w-[140px]">UGREEN 65W GaN</span>
<span className="text-brand font-bold">৳ 2,490</span>
</div>
</div>
<span className="text-slate-400 font-bold text-lg">+</span>

<div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
<div className="w-12 h-12 bg-slate-200 rounded flex items-center justify-center text-slate-700 text-[9px] font-mono font-bold">
              100W C-C
            </div>
<div className="text-xs">
<span className="font-bold text-slate-900 block truncate max-w-[140px]">UGREEN 100W C-to-C (2m)</span>
<span className="text-brand font-bold">৳ 990</span>
</div>
</div>
<span className="text-slate-400 font-bold text-lg">+</span>

<div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
<div className="w-12 h-12 bg-slate-300 rounded flex items-center justify-center text-slate-800 text-[9px] font-mono font-bold">
              POUCH
            </div>
<div className="text-xs">
<span className="font-bold text-slate-900 block truncate max-w-[140px]">Shockproof Travel Case</span>
<span className="text-brand font-bold">৳ 520</span>
</div>
</div>
</div>

<div className="flex items-center gap-4 border-t lg:border-t-0 lg:border-l border-slate-200 pt-3 lg:pt-0 lg:pl-6 w-full lg:w-auto justify-between">
<div>
<div className="text-xs text-slate-500">Combo Total (3 items):</div>
<div className="flex items-baseline gap-2">
<span className="text-xl font-extrabold text-slate-900">৳ 3,450</span>
<span className="text-xs text-slate-400 line-through">৳ 4,000</span>
</div>
</div>
<button className="bg-slate-900 hover:bg-brand text-white text-xs font-bold px-5 py-2.5 rounded-lg transition duration-200 shadow-sm flex items-center gap-1.5">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Add All 3 to Cart
          </button>
</div>
</div>
</section>

<section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden" data-purpose="product-tabs-section">

<div className="flex border-b border-slate-200 bg-slate-50/70 overflow-x-auto">
<button className="px-6 py-3.5 text-xs font-bold text-brand border-b-2 border-brand bg-white whitespace-nowrap">
          Description &amp; Overview
        </button>
<button className="px-6 py-3.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">
          Technical Specifications
        </button>
<button className="px-6 py-3.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">
          Customer Reviews (128)
        </button>
<button className="px-6 py-3.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">
          Shipping &amp; Warranty Policy
        </button>
<button className="px-6 py-3.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">
          Q&amp;A (46)
        </button>
</div>

<div className="p-6 space-y-6">
<div>
<h3 className="text-lg font-extrabold text-slate-900 mb-2">Powerful. Compact. Future Ready.</h3>
<p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
            The UGREEN Nexode 65W GaN Fast Charger is engineered to be your quintessential single charging solution. Powered by next-generation Gallium Nitride (GaN III) semiconductors, it packs an astonishing 65 Watts of high-velocity output into an ultra-portable housing smaller than the palm of your hand. Whether powering power-hungry laptops like the Apple MacBook Pro or quickly topping up an iPhone, Samsung Galaxy, or tablet simultaneously, this adapter delivers optimized, safe, and balanced power with industry-leading thermal efficiency.
          </p>
</div>

<div className="space-y-3">
<h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Intelligent Power Distribution Matrix</h4>
<div className="overflow-x-auto">
<table className="w-full text-xs text-left border border-slate-200 rounded-lg overflow-hidden">
<thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
<tr>
<th className="p-2.5">Port Configuration</th>
<th className="p-2.5">USB-C1 Output</th>
<th className="p-2.5">USB-C2 Output</th>
<th className="p-2.5">USB-A Output</th>
<th className="p-2.5">Total Wattage</th>
</tr>
</thead>
<tbody className="divide-y divide-slate-200 text-slate-600">
<tr>
<td className="p-2.5 font-semibold text-slate-800">Single Port Used</td>
<td className="p-2.5 text-brand font-bold">65W Max</td>
<td className="p-2.5 text-brand font-bold">65W Max</td>
<td className="p-2.5 text-brand font-bold">22.5W Max</td>
<td className="p-2.5 font-mono">65W Max</td>
</tr>
<tr>
<td className="p-2.5 font-semibold text-slate-800">Dual Port (C1 + C2)</td>
<td className="p-2.5">45W PD</td>
<td className="p-2.5">20W PD</td>
<td className="p-2.5 text-slate-400">—</td>
<td className="p-2.5 font-mono">65W Max</td>
</tr>
<tr>
<td className="p-2.5 font-semibold text-slate-800">Dual Port (C1 + A)</td>
<td className="p-2.5">45W PD</td>
<td className="p-2.5 text-slate-400">—</td>
<td className="p-2.5">18W QC</td>
<td className="p-2.5 font-mono">63W Max</td>
</tr>
<tr>
<td className="p-2.5 font-semibold text-slate-800">Triple Port (C1 + C2 + A)</td>
<td className="p-2.5">45W PD</td>
<td className="p-2.5">8.5W Shared</td>
<td className="p-2.5">8.5W Shared</td>
<td className="p-2.5 font-mono">62W Max</td>
</tr>
</tbody>
</table>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
<div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50 space-y-2">
<h4 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1.5">Hardware Specifications</h4>
<div className="grid grid-cols-2 gap-y-1.5 text-xs">
<span className="text-slate-500">Model:</span>
<span className="font-medium text-slate-800">CD244 Nexode GaN</span>
<span className="text-slate-500">Input Voltage:</span>
<span className="font-medium text-slate-800">100-240V ~ 50/60Hz 1.8A Max</span>
<span className="text-slate-500">Dimensions:</span>
<span className="font-medium text-slate-800">65 x 65 x 32 mm</span>
<span className="text-slate-500">Weight:</span>
<span className="font-medium text-slate-800">145 grams</span>
<span className="text-slate-500">Certifications:</span>
<span className="font-medium text-slate-800">CE, FCC, RoHS, PSE</span>
</div>
</div>
<div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50 space-y-2">
<h4 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1.5">Compatibility Profile</h4>
<ul className="text-xs text-slate-600 space-y-1">
<li><strong>Laptops:</strong> MacBook Air M1/M2/M3, MacBook Pro 13/14", Dell XPS 13, ThinkPad X1 Carbon.</li>
<li><strong>Smartphones:</strong> iPhone 16/15/14 series, Samsung Galaxy S24 Ultra / S23 / Fold, Pixel 8 Pro.</li>
<li><strong>Tablets &amp; Consoles:</strong> iPad Pro/Air, Nintendo Switch, Steam Deck, ROG Ally.</li>
<li><strong>Protocols:</strong> PD 3.0 / 2.0, QC 4.0+ / 3.0 / 2.0, PPS, AFC, FCP, SCP 22.5W.</li>
</ul>
</div>
</div>
</div>
</section>

<section className="space-y-4" data-purpose="related-products-carousel">
<div className="flex items-center justify-between">
<div>
<h2 className="text-lg font-bold text-slate-900">You May Also Like</h2>
<p className="text-xs text-slate-500">Complementary gear frequently picked by our verified customers</p>
</div>
<div className="flex items-center space-x-1.5">
<button className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition shadow-xs">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
<button className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition shadow-xs">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>

<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">

<div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col justify-between hover:shadow-md transition group">
<div>
<div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center p-3 relative mb-2">
<span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-18%</span>
<div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white text-[10px] font-mono">
                PODS PRO
              </div>
</div>
<span className="text-[10px] font-semibold text-brand block uppercase">Apple</span>
<h3 className="text-xs font-bold text-slate-900 group-hover:text-brand line-clamp-2 transition mt-0.5">
              AirPods Pro 2nd Gen with USB-C MagSafe Case
            </h3>
<div className="flex items-center text-amber-500 text-[10px] mt-1">
              ★★★★★ <span className="text-slate-400 ml-1">(94)</span>
</div>
</div>
<div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
<span className="font-black text-xs sm:text-sm text-slate-900">৳ 24,990</span>
<button className="p-1.5 bg-slate-100 hover:bg-brand hover:text-white rounded-md text-slate-700 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col justify-between hover:shadow-md transition group">
<div>
<div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center p-3 relative mb-2">
<span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-12%</span>
<div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center text-white text-[10px] font-mono">
                140W CORD
              </div>
</div>
<span className="text-[10px] font-semibold text-brand block uppercase">Anker</span>
<h3 className="text-xs font-bold text-slate-900 group-hover:text-brand line-clamp-2 transition mt-0.5">
              Anker 543 Bio-Braided USB-C Cable 140W (1.8m)
            </h3>
<div className="flex items-center text-amber-500 text-[10px] mt-1">
              ★★★★★ <span className="text-slate-400 ml-1">(62)</span>
</div>
</div>
<div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
<span className="font-black text-xs sm:text-sm text-slate-900">৳ 1,390</span>
<button className="p-1.5 bg-slate-100 hover:bg-brand hover:text-white rounded-md text-slate-700 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col justify-between hover:shadow-md transition group">
<div>
<div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center p-3 relative mb-2">
<span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-15%</span>
<div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center text-white text-[10px] font-mono">
                20K mAh
              </div>
</div>
<span className="text-[10px] font-semibold text-brand block uppercase">Baseus</span>
<h3 className="text-xs font-bold text-slate-900 group-hover:text-brand line-clamp-2 transition mt-0.5">
              Baseus Blade 100W 20000mAh Ultra-Thin Power Bank
            </h3>
<div className="flex items-center text-amber-500 text-[10px] mt-1">
              ★★★★★ <span className="text-slate-400 ml-1">(118)</span>
</div>
</div>
<div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
<span className="font-black text-xs sm:text-sm text-slate-900">৳ 5,490</span>
<button className="p-1.5 bg-slate-100 hover:bg-brand hover:text-white rounded-md text-slate-700 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col justify-between hover:shadow-md transition group">
<div>
<div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center p-3 relative mb-2">
<span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-20%</span>
<div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center text-white text-[10px] font-mono">
                100W GaN
              </div>
</div>
<span className="text-[10px] font-semibold text-brand block uppercase">UGREEN</span>
<h3 className="text-xs font-bold text-slate-900 group-hover:text-brand line-clamp-2 transition mt-0.5">
              UGREEN Nexode 100W 4-Port GaN Desktop Charger
            </h3>
<div className="flex items-center text-amber-500 text-[10px] mt-1">
              ★★★★★ <span className="text-slate-400 ml-1">(210)</span>
</div>
</div>
<div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
<span className="font-black text-xs sm:text-sm text-slate-900">৳ 4,890</span>
<button className="p-1.5 bg-slate-100 hover:bg-brand hover:text-white rounded-md text-slate-700 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col justify-between hover:shadow-md transition group col-span-2 sm:col-span-1">
<div>
<div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center p-3 relative mb-2">
<span className="absolute top-2 left-2 bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-10%</span>
<div className="w-16 h-16 bg-slate-900 rounded-lg flex items-center justify-center text-white text-[10px] font-mono">
                DESK HUB
              </div>
</div>
<span className="text-[10px] font-semibold text-brand block uppercase">Baseus</span>
<h3 className="text-xs font-bold text-slate-900 group-hover:text-brand line-clamp-2 transition mt-0.5">
              Baseus Metal Gleam 9-in-1 USB-C Hub 4K 60Hz
            </h3>
<div className="flex items-center text-amber-500 text-[10px] mt-1">
              ★★★★★ <span className="text-slate-400 ml-1">(49)</span>
</div>
</div>
<div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
<span className="font-black text-xs sm:text-sm text-slate-900">৳ 3,850</span>
<button className="p-1.5 bg-slate-100 hover:bg-brand hover:text-white rounded-md text-slate-700 transition">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
</div>
</div>
</div>
</section>

<section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm" data-purpose="trust-badges-bar">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">100% Authentic Products</h4>
<p className="text-[11px] text-slate-500">Sourced directly from authorized tech brands</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">Fast Nationwide Delivery</h4>
<p className="text-[11px] text-slate-500">Within 24 hours in Dhaka, 48-72 hours countrywide</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">Secure Payments &amp; COD</h4>
<p className="text-[11px] text-slate-500">bKash, Nagad, Cards &amp; Cash on Delivery</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-11 h-11 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">24/7 Dedicated Support</h4>
<p className="text-[11px] text-slate-500">Expert tech advisory &amp; quick replacement care</p>
</div>
</div>
</div>
</section>

</main>
    </>
  );
}
