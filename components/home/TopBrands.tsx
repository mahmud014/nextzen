export default function TopBrands() {
  return (
    <section className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-subtle" data-purpose="official-brand-partners">
    <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
    <span className="w-2.5 h-6 bg-brand rounded-full"></span>
    <h2 className="text-lg font-bold text-ink-primary">Official Authorized Brands</h2>
    </div>
    <a className="text-xs font-bold text-brand hover:underline" href="#">View All 40+ Brands →</a>
    </div>
    <div className="grid grid-cols-7 gap-4 items-center text-center">
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-extrabold text-gray-800 tracking-tight">Apple</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Authorized Reseller</span>
    </div>
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-black text-blue-900 tracking-widest">SAMSUNG</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Original Hub</span>
    </div>
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-black text-emerald-600 tracking-tight">UGREEN</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Direct Partner</span>
    </div>
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-black text-cyan-600 tracking-wider">ANKER</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Official Warranty</span>
    </div>
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-black text-brand tracking-wider">JBL</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Harman Audio</span>
    </div>
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-extrabold text-amber-600 tracking-tight">Baseus</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Official Stockist</span>
    </div>
    <div className="p-4 rounded-xl border border-gray-100 hover:border-brand/40 hover:bg-brand-light/30 transition-all flex flex-col items-center justify-center">
    <span className="text-base font-extrabold text-gray-900 tracking-tight">Logitech</span>
    <span className="text-[9px] text-gray-400 uppercase font-semibold mt-0.5">Global Master</span>
    </div>
    </div>
    </section>
  );
}
