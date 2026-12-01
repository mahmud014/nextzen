import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Products | NextZen",
  description: "Compare tech products side by side at NextZen.",
};

export default function Page() {
  return (
    <>
<div className="bg-neutral-100/60 border-b border-surface-border py-2.5" data-purpose="breadcrumbs">
<div className="max-w-7xl mx-auto px-4">
<ol className="flex items-center space-x-2 text-xs text-neutral-500">
<li><a className="hover:text-brand transition-colors" href="/">Home</a></li>
<li><span>/</span></li>
<li><a className="hover:text-brand transition-colors" href="/shop">Shop</a></li>
<li><span>/</span></li>
<li><a className="hover:text-brand transition-colors" href="#">GaN Fast Chargers</a></li>
<li><span>/</span></li>
<li className="font-bold text-neutral-800">Compare Products</li>
</ol>
</div>
</div>
<main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">

<div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-surface-border gap-4" data-purpose="compare-page-header">
<div>
<div className="flex items-center gap-3">
<h1 className="text-2xl lg:text-3xl font-black tracking-tight text-neutral-900">Compare Tech Gadgets</h1>
<span className="bg-brand/10 text-brand text-xs font-bold px-3 py-1 rounded-full border border-brand/20">3 / 4 Selected</span>
</div>
<p className="text-neutral-500 text-sm mt-1">Side-by-side technical specification, verified performance benchmarks, and pricing comparison.</p>
</div>

<div className="flex flex-wrap items-center gap-3">

<label className="flex items-center gap-2 cursor-pointer bg-white px-3.5 py-2 rounded-xl border border-neutral-200 shadow-sm hover:border-neutral-300 select-none transition-all">
<input defaultChecked className="w-4 h-4 text-brand rounded focus:ring-brand accent-brand" id="diffToggle" type="checkbox" />
<span className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
<span className="w-2 h-2 rounded-full bg-brand animate-ping inline-block"></span>
            Highlight Differences Only
          </span>
</label>

<button className="bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-colors">
<svg className="w-3.5 h-3.5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          Share
        </button>

<button className="text-neutral-400 hover:text-red-600 text-xs font-semibold px-3 py-2 transition-colors flex items-center gap-1">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          Clear All
        </button>
</div>
</div>

<div className="flex items-center gap-2 py-4 overflow-x-auto text-xs font-medium" data-purpose="category-pills">
<span className="text-neutral-400 font-semibold mr-1">Active Set:</span>
<button className="bg-brand text-white px-3.5 py-1.5 rounded-full font-bold shadow-sm shadow-brand/20">Fast Chargers (GaN) • 3</button>
<button className="bg-white hover:bg-neutral-100 text-neutral-600 border border-neutral-200 px-3.5 py-1.5 rounded-full transition-colors">Audio &amp; TWS Earbuds (0)</button>
<button className="bg-white hover:bg-neutral-100 text-neutral-600 border border-neutral-200 px-3.5 py-1.5 rounded-full transition-colors">Smartwatches (0)</button>
<button className="bg-white hover:bg-neutral-100 text-neutral-600 border border-neutral-200 px-3.5 py-1.5 rounded-full transition-colors">Power Banks (0)</button>
</div>

<div className="mt-4 bg-white rounded-2xl border border-surface-border shadow-card overflow-hidden" data-purpose="comparison-matrix">
<div className="overflow-x-auto compare-scroll">
<div className="min-w-[960px] w-full">

<div className="grid grid-cols-12 bg-white border-b-2 border-surface-border sticky top-[69px] z-20 shadow-sticky">

<div className="col-span-3 p-5 bg-neutral-50/80 border-r border-surface-border flex flex-col justify-end">
<span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Specifications &amp; Features</span>
<p className="text-xs text-neutral-600 font-semibold mt-1">Comparing 3 Selected Models</p>
<span className="text-[11px] text-brand font-medium flex items-center gap-1 mt-2">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Differences highlighted in orange tint
              </span>
</div>

<div className="col-span-3 p-4 border-r border-surface-border relative flex flex-col justify-between bg-white hover:bg-neutral-50/40 transition-colors">
<button className="absolute top-3 right-3 text-neutral-400 hover:text-red-500 p-1 rounded-full hover:bg-neutral-100 transition-colors" title="Remove from comparison">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
<div className="flex flex-col items-center text-center">

<div className="w-28 h-28 p-2 bg-neutral-50 rounded-xl border border-neutral-100 flex items-center justify-center mb-3">

<svg className="w-20 h-20 text-neutral-800 drop-shadow-md" fill="none" viewBox="0 0 100 100">
<rect fill="#1e293b" height="70" rx="8" width="56" x="22" y="15"></rect>
<rect fill="#334155" height="62" rx="6" width="48" x="26" y="19"></rect>
<rect fill="#0f172a" height="8" rx="2" width="28" x="36" y="30"></rect>
<rect fill="#0f172a" height="8" rx="2" width="28" x="36" y="44"></rect>
<rect fill="#f0441e" height="14" rx="3" width="32" x="34" y="58"></rect>
<rect fill="#0f172a" height="6" rx="1" width="24" x="38" y="62"></rect>
<circle cx="50" cy="24" fill="#38bdf8" r="1.5"></circle>
</svg>
</div>
<span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">UGREEN</span>
<h3 className="text-sm font-bold text-neutral-900 line-clamp-2 leading-snug hover:text-brand transition-colors">
                  UGREEN 65W GaN Fast Charger (3-Port Foldable)
                </h3>

<div className="flex items-center gap-1.5 mt-2">
<div className="flex text-amber-400">
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current text-neutral-300" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
</div>
<span className="text-xs font-bold text-neutral-700">4.8</span>
<span className="text-[11px] text-neutral-400">(124)</span>
</div>

<div className="mt-3 text-center">
<div className="flex items-center justify-center gap-2">
<span className="text-lg font-black text-brand">৳ 2,490</span>
<span className="text-xs text-neutral-400 line-through">৳ 3,290</span>
<span className="bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded">-24%</span>
</div>
<span className="inline-block mt-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    • In Stock (Dhaka Hub)
                  </span>
</div>
</div>

<div className="mt-4 pt-3 border-t border-neutral-100 flex flex-col gap-2">
<button className="w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-md shadow-brand/20 flex items-center justify-center gap-1.5 transition-all">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Add to Cart
                </button>
</div>
</div>

<div className="col-span-3 p-4 border-r border-surface-border relative flex flex-col justify-between bg-white hover:bg-neutral-50/40 transition-colors">
<span className="absolute top-2 left-2 bg-neutral-900 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">Editor's Pick</span>
<button className="absolute top-3 right-3 text-neutral-400 hover:text-red-500 p-1 rounded-full hover:bg-neutral-100 transition-colors" title="Remove from comparison">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
<div className="flex flex-col items-center text-center">

<div className="w-28 h-28 p-2 bg-neutral-50 rounded-xl border border-neutral-100 flex items-center justify-center mb-3">

<svg className="w-20 h-20 text-neutral-800 drop-shadow-md" fill="none" viewBox="0 0 100 100">
<rect fill="#1e293b" height="64" rx="7" width="52" x="24" y="18"></rect>
<rect fill="#475569" height="56" rx="5" width="44" x="28" y="22"></rect>
<rect fill="#0284c7" height="7" rx="2" width="28" x="36" y="32"></rect>
<rect fill="#0284c7" height="7" rx="2" width="28" x="36" y="44"></rect>
<rect fill="#0284c7" height="12" rx="2" width="32" x="34" y="56"></rect>
</svg>
</div>
<span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">ANKER</span>
<h3 className="text-sm font-bold text-neutral-900 line-clamp-2 leading-snug hover:text-brand transition-colors">
                  Anker 735 GaNPrime 65W (PowerIQ 4.0 Fast)
                </h3>

<div className="flex items-center gap-1.5 mt-2">
<div className="flex text-amber-400">
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
</div>
<span className="text-xs font-bold text-neutral-700">4.9</span>
<span className="text-[11px] text-neutral-400">(215)</span>
</div>

<div className="mt-3 text-center">
<div className="flex items-center justify-center gap-2">
<span className="text-lg font-black text-brand">৳ 3,450</span>
<span className="text-xs text-neutral-400 line-through">৳ 3,900</span>
<span className="bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded">-11%</span>
</div>
<span className="inline-block mt-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    • In Stock (Official Anker BD)
                  </span>
</div>
</div>

<div className="mt-4 pt-3 border-t border-neutral-100 flex flex-col gap-2">
<button className="w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-md shadow-brand/20 flex items-center justify-center gap-1.5 transition-all">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Add to Cart
                </button>
</div>
</div>

<div className="col-span-3 p-4 border-r border-surface-border relative flex flex-col justify-between bg-white hover:bg-neutral-50/40 transition-colors">
<span className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">Best Value</span>
<button className="absolute top-3 right-3 text-neutral-400 hover:text-red-500 p-1 rounded-full hover:bg-neutral-100 transition-colors" title="Remove from comparison">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</button>
<div className="flex flex-col items-center text-center">

<div className="w-28 h-28 p-2 bg-neutral-50 rounded-xl border border-neutral-100 flex items-center justify-center mb-3">

<svg className="w-20 h-20 text-neutral-800 drop-shadow-md" fill="none" viewBox="0 0 100 100">
<rect fill="#1e293b" height="76" rx="6" width="44" x="28" y="12"></rect>
<rect fill="#0f172a" height="68" rx="4" width="36" x="32" y="16"></rect>
<rect fill="#38bdf8" height="7" rx="2" width="24" x="38" y="28"></rect>
<rect fill="#38bdf8" height="7" rx="2" width="24" x="38" y="40"></rect>
<rect fill="#eab308" height="12" rx="2" width="28" x="36" y="52"></rect>
<circle cx="50" cy="74" fill="none" r="3" stroke="#38bdf8" strokeWidth="1.5"></circle>
</svg>
</div>
<span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">BASEUS</span>
<h3 className="text-sm font-bold text-neutral-900 line-clamp-2 leading-snug hover:text-brand transition-colors">
                  Baseus GaN5 Pro 65W Fast Wall Charger
                </h3>

<div className="flex items-center gap-1.5 mt-2">
<div className="flex text-amber-400">
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
<svg className="w-3.5 h-3.5 fill-current text-neutral-300" viewBox="0 0 20 20"><path d="M10 1l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L.5 7.9l6.6-.9L10 1z"></path></svg>
</div>
<span className="text-xs font-bold text-neutral-700">4.7</span>
<span className="text-[11px] text-neutral-400">(98)</span>
</div>

<div className="mt-3 text-center">
<div className="flex items-center justify-center gap-2">
<span className="text-lg font-black text-brand">৳ 2,190</span>
<span className="text-xs text-neutral-400 line-through">৳ 2,750</span>
<span className="bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded">-20%</span>
</div>
<span className="inline-block mt-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    • In Stock (Express Dispatch)
                  </span>
</div>
</div>

<div className="mt-4 pt-3 border-t border-neutral-100 flex flex-col gap-2">
<button className="w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-md shadow-brand/20 flex items-center justify-center gap-1.5 transition-all">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Add to Cart
                </button>
</div>
</div>

<div className="col-span-3 p-5 bg-neutral-50/50 flex flex-col items-center justify-center text-center">
<div className="border-2 border-dashed border-neutral-300 rounded-2xl w-full h-full min-h-[260px] flex flex-col items-center justify-center p-4 hover:border-brand hover:bg-brand-subtle/30 transition-all cursor-pointer group">
<div className="w-12 h-12 rounded-full bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-neutral-400 group-hover:text-brand group-hover:border-brand transition-colors mb-2">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
</div>
<span className="text-sm font-bold text-neutral-700 group-hover:text-brand transition-colors">Add 4th Device</span>
<p className="text-[11px] text-neutral-400 mt-1 max-w-[140px]">Search &amp; compare any other charger or gadget</p>
<span className="mt-3 text-[10px] font-semibold text-brand bg-white px-2.5 py-1 rounded-full border border-brand/20 shadow-xs">
                  + Browse Catalog
                </span>
</div>
</div>
</div>

<div className="bg-neutral-100/70 px-5 py-2.5 font-bold text-xs text-neutral-700 uppercase tracking-wider border-b border-surface-border flex items-center gap-2">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Section A: Quick Verdict &amp; Key Highlights
          </div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Best For</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-medium">Travel &amp; Everyday Carry (Compact fold)</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-medium">Multi-device Heavy Workloads &amp; Thermal Guard</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-medium">Budget Performance &amp; Long Wall Reach</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50">Overall Rating</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-bold">4.8 / 5.0</div>
<div className="col-span-3 p-3.5 text-neutral-900 font-bold flex items-center gap-1.5">
<span>4.9 / 5.0</span>
<span className="bg-brand text-white text-[9px] px-1.5 py-0.2 rounded font-black">WINNER</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-bold">4.7 / 5.0</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Price-to-Value Ratio</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 font-semibold text-neutral-800">Excellent (Balanced)</div>
<div className="col-span-3 p-3.5 font-semibold text-neutral-800">Premium Tier</div>
<div className="col-span-3 p-3.5 font-bold text-emerald-700">Highest Bang for ৳ (Best Value)</div>
</div>

<div className="bg-neutral-100/70 px-5 py-2.5 font-bold text-xs text-neutral-700 uppercase tracking-wider border-b border-surface-border flex items-center gap-2">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Section B: Power, Protocols &amp; Charging Output
          </div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50">Max Output Power</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-bold">65W Max</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-bold">65W Max</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-bold">65W Max</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50">Port Layout</div>
<div className="col-span-3 p-3.5 text-neutral-800">3 Ports: 2x USB-C + 1x USB-A</div>
<div className="col-span-3 p-3.5 text-neutral-800">3 Ports: 2x USB-C + 1x USB-A</div>
<div className="col-span-3 p-3.5 text-neutral-800">3 Ports: 2x USB-C + 1x USB-A</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>GaN Semiconductor</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-semibold">GaNFast III System</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-semibold">GaNPrime with Minimized Loss</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-semibold">GaN5 Pro Technology</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Fast Charging Standards</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800">PD 3.0, QC 4.0+, PPS (45W Samsung 2.0), SCP</div>
<div className="col-span-3 p-3.5 text-neutral-800">PowerIQ 4.0, PD 3.0, PPS, Quick Charge 3.0</div>
<div className="col-span-3 p-3.5 text-neutral-800">PD 3.0, QC 3.0, AFC, SCP, Apple 2.4A</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50">MacBook / Laptop (65W)</div>
<div className="col-span-3 p-3.5 text-emerald-600 font-bold flex items-center gap-1">
<svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Yes (Full Speed Air / 13" Pro)
            </div>
<div className="col-span-3 p-3.5 text-emerald-600 font-bold flex items-center gap-1">
<svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Yes (Full Speed Air / 13" Pro)
            </div>
<div className="col-span-3 p-3.5 text-emerald-600 font-bold flex items-center gap-1">
<svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Yes (Full Speed Air / 13" Pro)
            </div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Dual Port Split (C1 + C2)</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800">Fixed 45W + 20W</div>
<div className="col-span-3 p-3.5 text-brand font-bold">Dynamic Smart Allocator (PowerIQ 4.0)</div>
<div className="col-span-3 p-3.5 text-neutral-800">Fixed 45W + 20W</div>
</div>

<div className="bg-neutral-100/70 px-5 py-2.5 font-bold text-xs text-neutral-700 uppercase tracking-wider border-b border-surface-border flex items-center gap-2">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Section C: Build, Form Factor &amp; Thermal Safety
          </div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Plug Configuration</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-semibold text-emerald-700">UK 3-Pin Foldable (Direct BD socket)</div>
<div className="col-span-3 p-3.5 text-neutral-800">UK 3-Pin Fixed Pin</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-semibold text-emerald-700">UK 3-Pin Foldable (Direct BD socket)</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Dimensions &amp; Weight</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800">65 x 40 x 31 mm • <strong>128g</strong></div>
<div className="col-span-3 p-3.5 text-neutral-800">38 x 29 x 66 mm • <strong>132g</strong></div>
<div className="col-span-3 p-3.5 text-neutral-800">98 x 36 x 32 mm • <strong>120g (Lightest)</strong></div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Thermal Management</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800">UGREEN Thermal Guard (800k checks/hr)</div>
<div className="col-span-3 p-3.5 text-neutral-900 font-bold text-brand">ActiveShield 2.0 (3 Million checks/day)</div>
<div className="col-span-3 p-3.5 text-neutral-800">BCT Heat Dissipation Architecture</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>LED Power Status</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800">Soft Ice-Blue Pinpoint LED</div>
<div className="col-span-3 p-3.5 text-neutral-400">No LED Indicator</div>
<div className="col-span-3 p-3.5 text-neutral-800">Circular Blue Halo Indicator</div>
</div>

<div className="bg-neutral-100/70 px-5 py-2.5 font-bold text-xs text-neutral-700 uppercase tracking-wider border-b border-surface-border flex items-center gap-2">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Section D: Official BD Warranty &amp; Verification
          </div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Official Warranty</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 font-bold text-neutral-900">18 Months Official Replacement</div>
<div className="col-span-3 p-3.5 font-bold text-brand">24 Months Official Anker BD (Longest)</div>
<div className="col-span-3 p-3.5 font-bold text-neutral-900">12 Months Official BD Replacement</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Authenticity Verification</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800">Verified Hologram + Serial Check</div>
<div className="col-span-3 p-3.5 text-neutral-800">Verified QR Code + Anker Cloud Reg.</div>
<div className="col-span-3 p-3.5 text-neutral-800">Verified Scratch Code on Box</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Certifications</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-700 font-mono text-[11px]">CE, FCC, RoHS, UKCA</div>
<div className="col-span-3 p-3.5 text-neutral-700 font-mono text-[11px]">CE, FCC, UL Listed, PSE, UKCA</div>
<div className="col-span-3 p-3.5 text-neutral-700 font-mono text-[11px]">CE, FCC, RoHS</div>
</div>

<div className="bg-neutral-100/70 px-5 py-2.5 font-bold text-xs text-neutral-700 uppercase tracking-wider border-b border-surface-border flex items-center gap-2">
<svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Section E: Delivery Speed &amp; Fulfillment
          </div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs diff-active">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50 flex items-center justify-between">
<span>Estimated Dhaka Delivery</span>
<span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">DIFF</span>
</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-medium">Standard 24 - 48 Hours</div>
<div className="col-span-3 p-3.5 text-emerald-700 font-bold">Same-Day Express Available (Order before 1 PM)</div>
<div className="col-span-3 p-3.5 text-neutral-800 font-medium">Standard 24 - 48 Hours</div>
</div>

<div className="grid grid-cols-12 border-b border-surface-border text-xs">
<div className="col-span-3 p-3.5 font-semibold text-neutral-600 bg-neutral-50/50">Cash on Delivery (COD)</div>
<div className="col-span-3 p-3.5 text-emerald-600 font-semibold flex items-center gap-1">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Nationwide Available
            </div>
<div className="col-span-3 p-3.5 text-emerald-600 font-semibold flex items-center gap-1">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Nationwide Available
            </div>
<div className="col-span-3 p-3.5 text-emerald-600 font-semibold flex items-center gap-1">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Nationwide Available
            </div>
</div>

<div className="grid grid-cols-12 bg-neutral-50/80 p-4 border-t border-surface-border items-center">
<div className="col-span-3 font-bold text-xs text-neutral-500 uppercase tracking-wider pl-1">
              Instant Order
            </div>
<div className="col-span-3 px-2">
<button className="w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 rounded-xl shadow transition-colors">
                Order UGREEN (৳ 2,490)
              </button>
</div>
<div className="col-span-3 px-2">
<button className="w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 rounded-xl shadow transition-colors">
                Order Anker (৳ 3,450)
              </button>
</div>
<div className="col-span-3 px-2">
<button className="w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 rounded-xl shadow transition-colors">
                Order Baseus (৳ 2,190)
              </button>
</div>
</div>
</div>
</div>
</div>

<div className="mt-10 bg-gradient-to-r from-neutral-900 via-stone-900 to-brand-dark rounded-2xl p-6 lg:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6" data-purpose="expert-recommendation-banner">
<div className="flex items-start gap-4">
<div className="w-12 h-12 rounded-xl bg-brand/20 border border-brand/40 flex items-center justify-center flex-shrink-0 text-brand">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-base lg:text-lg font-bold">Not sure which GaN charger fits your setup best?</h4>
<p className="text-xs text-neutral-300 mt-1 max-w-xl leading-relaxed">
            Read our verified <strong className="text-white">GaN Buying Guide 2026</strong> for power wattage matching, or chat live with our certified Tech Specialists to choose the right gear for your phone and laptop.
          </p>
</div>
</div>
<div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto justify-end">
<a className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-xl border border-white/15 transition-colors" href="#">
          Read Buying Guide
        </a>
<a className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition-colors" href="https://wa.me/" target="_blank">

<svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"></path></svg>
          Ask a Tech Specialist
        </a>
</div>
</div>

<div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-purpose="trust-features-strip">
<div className="bg-white p-4 rounded-xl border border-surface-border shadow-subtle flex items-center gap-3.5">
<div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">100% Authentic Products</h5>
<p className="text-[11px] text-neutral-500">Official import seals &amp; serials</p>
</div>
</div>
<div className="bg-white p-4 rounded-xl border border-surface-border shadow-subtle flex items-center gap-3.5">
<div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">Super Fast Dispatch</h5>
<p className="text-[11px] text-neutral-500">Within 24-48 Hours across BD</p>
</div>
</div>
<div className="bg-white p-4 rounded-xl border border-surface-border shadow-subtle flex items-center gap-3.5">
<div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">Secure Payments &amp; COD</h5>
<p className="text-[11px] text-neutral-500">bKash, Nagad, Cards &amp; Cash</p>
</div>
</div>
<div className="bg-white p-4 rounded-xl border border-surface-border shadow-subtle flex items-center gap-3.5">
<div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h5 className="text-xs font-bold text-neutral-900">24/7 Tech Support</h5>
<p className="text-[11px] text-neutral-500">Dedicated gadget specialists</p>
</div>
</div>
</div>

</main>
    </>
  );
}
