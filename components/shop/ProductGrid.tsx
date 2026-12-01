export default function ProductGrid() {
  return (
    <section className="lg:col-span-3 space-y-6" data-purpose="product-catalog-grid">
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">

    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-20%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>

    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-24 h-28 bg-neutral-800 rounded-xl shadow-md border-2 border-neutral-700 flex flex-col items-center justify-center text-white text-center p-2">
    <span className="text-[9px] font-mono tracking-widest text-emerald-400">GAN III</span>
    <span className="text-sm font-black mt-1">65W</span>
    <span className="text-[8px] text-gray-400 uppercase tracking-tighter">UGREEN Fast</span>
    <div className="w-6 h-1 bg-brand rounded-full mt-2"></div>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">GaN Tech</span>
    </div>

    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-brand uppercase tracking-wider">UGREEN</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.9</span>
    <span className="text-neutral-muted">(210)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      UGREEN 65W GaN Fast Charger (3-Port USB-C &amp; USB-A Fast Adapter)
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">3-Port Type-C &amp; USB-A | Foldable Pins | PD 3.0</p>
    </div>
    </div>

    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 2,490</span>
    <span className="text-xs text-neutral-muted line-through">৳ 3,100</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-14%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-20 h-32 bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl shadow-md border border-gray-700 flex flex-col items-center justify-between py-3 px-1 text-white">
    <span className="text-[8px] font-bold text-gray-400 uppercase">ANKER</span>
    <div className="w-8 h-8 rounded-full border border-blue-400/40 flex items-center justify-center text-[8px] text-blue-300 font-mono">PD</div>
    <span className="text-[9px] font-bold text-gray-300">20,000mAh</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Heavy Duty</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">ANKER</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.8</span>
    <span className="text-neutral-muted">(145)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Anker PowerCore 20,000mAh PD Fast-Charging Power Bank
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">20W Power Delivery | Dual USB Output | Airline Approved</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 3,950</span>
    <span className="text-xs text-neutral-muted line-through">৳ 4,600</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <div className="flex gap-1">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-22%</span>
    <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Top Seller</span>
    </div>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4 text-brand fill-brand" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-24 h-20 bg-white rounded-3xl shadow-md border border-neutral-200 flex flex-col items-center justify-center relative">
    <div className="w-2 h-2 rounded-full bg-amber-400 mb-1"></div>
    <span className="text-[8px] font-bold text-gray-400">AirPods Gen 2</span>
    <div className="absolute -top-3 w-10 h-3 bg-gray-200 rounded-full"></div>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Original Seal</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Apple</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.9</span>
    <span className="text-neutral-muted">(128)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Apple AirPods Pro (2nd Gen) with USB-C MagSafe Charging Case
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">Active Noise Cancellation | Adaptive Audio | H2 Chip</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 18,990</span>
    <span className="text-xs text-neutral-muted line-through">৳ 24,500</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-15%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-32 h-20 bg-neutral-900 rounded-lg shadow-md border border-neutral-700 flex flex-col justify-between p-2.5 text-white">
    <div className="flex justify-between items-center">
    <span className="text-[7px] text-amber-400 font-bold uppercase tracking-widest">Baseus Blade</span>
    <span className="text-[9px] font-mono text-emerald-400">100W</span>
    </div>
    <div className="text-[12px] font-black text-center text-gray-200 tracking-wider">20000 mAh</div>
    <div className="text-[7px] text-gray-400 truncate">Ultra-Thin 18mm Design</div>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Laptop PD</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Baseus</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.7</span>
    <span className="text-neutral-muted">(89)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Baseus Blade 100W Ultra-Thin Laptop Power Bank (20000mAh)
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">Dual Type-C + Dual USB | Digital Status Screen | 18mm Slim</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 5,490</span>
    <span className="text-xs text-neutral-muted line-through">৳ 6,500</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-15%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-24 h-24 bg-gray-900 rounded-xl shadow-lg border border-gray-700 flex flex-col items-center justify-center text-white">
    <span className="text-[9px] font-bold text-brand uppercase">NEXODE</span>
    <span className="text-xl font-black">100W</span>
    <span className="text-[8px] text-gray-400">4-Port GaN Desktop</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Desktop Hub</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-brand uppercase tracking-wider">UGREEN</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.9</span>
    <span className="text-neutral-muted">(176)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      UGREEN Nexode 100W 4-Port GaN Desktop Charger Adapter
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">3 USB-C + 1 USB-A | MacBook Pro Fast Charging</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 4,890</span>
    <span className="text-xs text-neutral-muted line-through">৳ 5,800</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-23%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-20 h-28 bg-neutral-900 rounded-2xl shadow-md border-2 border-neutral-700 flex flex-col items-center justify-center p-2 text-white">
    <div className="w-14 h-16 rounded-lg bg-black border border-neutral-600 flex flex-col items-center justify-center">
    <span className="text-[10px] font-bold text-red-500">10:42</span>
    <span className="text-[7px] text-gray-400">AMOLED</span>
    </div>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">14-Day Battery</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Amazfit</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.6</span>
    <span className="text-neutral-muted">(73)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Amazfit Active Smartwatch 1.75" HD AMOLED Bluetooth Calling
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">AI Fitness Coach | 5 ATM Waterproof | Heart &amp; SpO2</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 7,490</span>
    <span className="text-xs text-neutral-muted line-through">৳ 9,800</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-16%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-20 h-20 bg-gray-900 rounded-full shadow-md border border-neutral-600 flex flex-col items-center justify-center text-white">
    <span className="text-[9px] font-black text-orange-500">JBL</span>
    <span className="text-[7px] text-gray-400">Pure Bass</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Active NC</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">JBL</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.7</span>
    <span className="text-neutral-muted">(95)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      JBL Tune 230NC TWS True Wireless Earbuds with Pure Bass Sound
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">40 Hours Playtime | 4 Mics for Clear Calls | IPX4 Water</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 6,290</span>
    <span className="text-xs text-neutral-muted line-through">৳ 7,500</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <div className="flex gap-1">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-12%</span>
    <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Pro Grade</span>
    </div>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-20 h-28 bg-neutral-800 rounded-3xl shadow-lg border border-neutral-600 flex flex-col items-center justify-between py-2 text-white">
    <div className="w-4 h-6 rounded-full border border-gray-400 mt-1"></div>
    <span className="text-[8px] font-bold text-gray-300">MX Master 3S</span>
    <span className="text-[7px] text-emerald-400 font-mono">8K DPI</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Official Warranty</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Logitech</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">5.0</span>
    <span className="text-neutral-muted">(312)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Logitech MX Master 3S Wireless Performance Mouse
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">8K DPI Any-Surface Tracking | Quiet Clicks | MagSpeed</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 10,990</span>
    <span className="text-xs text-neutral-muted line-through">৳ 12,500</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-19%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-16 h-16 bg-neutral-900 rounded-xl shadow-md border border-neutral-700 flex flex-col items-center justify-center text-white p-2">
    <span className="text-[8px] font-bold text-sky-400">ANKER</span>
    <span className="text-xs font-black">30W</span>
    <span className="text-[7px] text-gray-400">Nano 3</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Pocket Sized</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Anker</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.8</span>
    <span className="text-neutral-muted">(184)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Anker 511 Charger (Nano 3, 30W PIQ 3.0 Foldable GaN)
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">Fast Charges iPhone 15 Pro / iPads / MacBooks Air</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 1,690</span>
    <span className="text-xs text-neutral-muted line-through">৳ 2,100</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-17%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-24 h-28 rounded-2xl border-4 border-neutral-700 bg-neutral-900 flex flex-col items-center justify-center text-white">
    <span className="text-[9px] font-bold text-amber-400">BASEUS</span>
    <span className="text-xs font-extrabold mt-1">BOWIE H1</span>
    <span className="text-[7px] text-gray-400">40dB ANC</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">70h Battery</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Baseus</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.5</span>
    <span className="text-neutral-muted">(64)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Baseus Bowie H1 ANC Wireless Bluetooth Over-Ear Headphones
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">Hybrid Active Noise Cancelling | Low Latency Gaming Mode</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 4,290</span>
    <span className="text-xs text-neutral-muted line-through">৳ 5,200</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-15%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-28 h-12 bg-gray-800 rounded-lg shadow border border-gray-600 flex items-center justify-around px-2 text-white">
    <span className="text-[8px] text-gray-300 font-mono">HDMI 4K</span>
    <span className="text-[8px] text-emerald-400 font-bold">100W PD</span>
    <span className="text-[8px] text-sky-300">USB 3.0</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">Aluminum Body</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-brand uppercase tracking-wider">UGREEN</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.8</span>
    <span className="text-neutral-muted">(112)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      UGREEN Revodok 7-in-1 USB-C Hub 4K 60Hz HDMI with 100W PD
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">4K@60Hz HDMI | 100W Power Delivery | SD/TF Card Slots</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 3,490</span>
    <span className="text-xs text-neutral-muted line-through">৳ 4,100</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>

    <article className="bg-white rounded-xl border border-neutral-border p-4 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative">
    <div className="relative">
    <div className="flex items-center justify-between mb-2">
    <span className="bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-21%</span>
    <button className="text-neutral-muted hover:text-brand transition-colors p-1" title="Add to Wishlist">
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    <div className="h-44 rounded-lg bg-neutral-surface flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
    <div className="w-28 h-20 rounded-full border-4 border-dashed border-gray-700 flex flex-col items-center justify-center text-center">
    <span className="text-[8px] font-bold text-gray-400">BIO-BRAIDED</span>
    <span className="text-xs font-black text-brand">140W</span>
    <span className="text-[7px] text-gray-500">6ft / 1.8m</span>
    </div>
    <span className="absolute bottom-2 left-2 text-[9px] font-semibold bg-white/90 px-1.5 py-0.5 rounded text-neutral-body border border-neutral-200">20,000+ Bends</span>
    </div>
    <div className="mt-3">
    <div className="flex items-center justify-between text-[11px] text-neutral-muted">
    <span className="font-bold text-neutral-dark uppercase tracking-wider">Anker</span>
    <div className="flex items-center gap-1 text-amber-400 font-semibold">
    <span>★</span>
    <span className="text-neutral-dark">4.9</span>
    <span className="text-neutral-muted">(420)</span>
    </div>
    </div>
    <h3 className="font-semibold text-xs text-neutral-dark mt-1.5 leading-snug line-clamp-2 hover:text-brand cursor-pointer">
                      Anker 543 USB-C to USB-C Bio-Braided Fast Cable (140W, 6ft)
                    </h3>
    <p className="text-[11px] text-neutral-muted mt-1 truncate">Fast Charging For iPhone 15, MacBook, iPad Pro &amp; Galaxy S24</p>
    </div>
    </div>
    <div className="mt-4 pt-3 border-t border-neutral-border">
    <div className="flex items-baseline gap-2">
    <span className="text-base font-extrabold text-neutral-dark">৳ 990</span>
    <span className="text-xs text-neutral-muted line-through">৳ 1,250</span>
    <span className="text-[10px] text-emerald-600 font-bold ml-auto">In Stock</span>
    </div>
    <button className="w-full mt-2.5 py-2 px-3 bg-neutral-dark hover:bg-brand text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    Add to Cart
                  </button>
    </div>
    </article>
    </div>

    <div className="bg-white border border-neutral-border rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6" data-purpose="pagination-bar">
    <span className="text-xs text-neutral-muted">
                Showing <strong className="text-neutral-dark">1</strong> to <strong className="text-neutral-dark">12</strong> of <strong className="text-neutral-dark">186</strong> items
              </span>
    <div className="flex items-center space-x-1.5">

    <button className="px-3 py-1.5 rounded-lg border border-neutral-border text-neutral-muted text-xs font-medium hover:bg-neutral-100 disabled:opacity-50 cursor-pointer flex items-center gap-1" disabled>
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    <span>Prev</span>
    </button>

    <button className="w-8 h-8 rounded-lg bg-brand text-white text-xs font-bold shadow-xs">1</button>
    <button className="w-8 h-8 rounded-lg border border-neutral-border text-neutral-dark hover:border-brand text-xs font-medium hover:bg-neutral-50 transition-colors">2</button>
    <button className="w-8 h-8 rounded-lg border border-neutral-border text-neutral-dark hover:border-brand text-xs font-medium hover:bg-neutral-50 transition-colors">3</button>
    <button className="w-8 h-8 rounded-lg border border-neutral-border text-neutral-dark hover:border-brand text-xs font-medium hover:bg-neutral-50 transition-colors hidden sm:inline-flex items-center justify-center">4</button>
    <span className="text-neutral-muted text-xs px-1">...</span>
    <button className="w-8 h-8 rounded-lg border border-neutral-border text-neutral-dark hover:border-brand text-xs font-medium hover:bg-neutral-50 transition-colors hidden sm:inline-flex items-center justify-center">16</button>

    <button className="px-3 py-1.5 rounded-lg border border-neutral-border text-neutral-dark text-xs font-medium hover:bg-neutral-100 cursor-pointer flex items-center gap-1">
    <span>Next</span>
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </button>
    </div>
    </div>

    </section>
  );
}
