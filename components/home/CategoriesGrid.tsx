export default function CategoriesGrid() {
  return (
    <section data-purpose="shop-by-category">
    <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
    <span className="w-2.5 h-6 bg-brand rounded-full"></span>
    <h2 className="text-lg font-bold text-ink-primary">Shop by Category</h2>
    </div>
    <a className="text-xs font-bold text-brand hover:underline flex items-center gap-1" href="#">
              View All Categories
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </a>
    </div>
    <div className="grid grid-cols-8 gap-4">

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Phones</span>
    <span className="text-[10px] text-gray-400">142 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Audio</span>
    <span className="text-[10px] text-gray-400">289 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Charging</span>
    <span className="text-[10px] text-gray-400">195 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Power</span>
    <span className="text-[10px] text-gray-400">88 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Wearables</span>
    <span className="text-[10px] text-gray-400">116 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Smart Gadgets</span>
    <span className="text-[10px] text-gray-400">204 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Computer Gear</span>
    <span className="text-[10px] text-gray-400">310 Items</span>
    </a>

    <a className="group flex flex-col items-center text-center p-3 bg-white rounded-2xl border border-gray-200/80 hover:border-brand hover:shadow-card-hover transition-all" href="#">
    <div className="w-14 h-14 rounded-full bg-orange-50 group-hover:bg-brand text-brand group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <span className="text-xs font-bold text-ink-primary group-hover:text-brand transition-colors">Cameras</span>
    <span className="text-[10px] text-gray-400">76 Items</span>
    </a>
    </div>
    </section>
  );
}
