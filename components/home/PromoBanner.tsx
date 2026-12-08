export default function PromoBanner() {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-orange-600 via-brand to-red-600 text-white p-8 relative overflow-hidden shadow-lg" data-purpose="charging-promo-banner">
    <div className="max-w-xl z-10 relative space-y-3">
    <span className="px-2.5 py-1 bg-white/20 text-white uppercase text-[10px] font-extrabold tracking-wider rounded backdrop-blur-md">Fast Charging Ecosystem</span>
    <h2 className="text-3xl font-black tracking-tight leading-tight">Power Up Your Day</h2>
    <p className="text-sm text-white/90 leading-relaxed">
              Explore GaN III wall chargers, ultra-compact 140W power banks, and braided magnetic cables. 
              Enjoy an extra 10% discount using code <span className="bg-white text-brand px-2 py-0.5 rounded font-black font-mono text-xs">WELCOME10</span>
    </p>
    <div className="pt-2">
    <a className="inline-flex items-center gap-2 bg-white text-brand hover:bg-gray-100 px-6 py-3 rounded-xl font-bold text-xs shadow-md transition-all" href="/shop?category=Chargers">
    <span>Explore Charging Solutions</span>
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </a>
    </div>
    </div>

    <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-4">
    <div className="w-36 h-28 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3 flex flex-col justify-center items-center shadow-xl rotate-3">
    <span className="text-2xl font-black">140W</span>
    <span className="text-[10px] font-semibold text-white/80">Multi-Device GaN</span>
    </div>
    <div className="w-32 h-36 rounded-2xl bg-black/20 backdrop-blur-md border border-white/20 p-3 flex flex-col justify-center items-center shadow-xl -rotate-6">
    <span className="text-xs font-bold text-orange-200">Laptop + Phone</span>
    <span className="text-xl font-black mt-1">20,000mAh</span>
    </div>
    </div>
    </section>
  );
}
