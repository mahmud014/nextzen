export default function FilterSidebar() {
  return (
    <aside className="lg:col-span-1 bg-white border border-neutral-border rounded-xl p-5 shadow-xs space-y-6" data-purpose="shop-filters-sidebar">

    <div>
    <div className="flex items-center justify-between pb-3 border-b border-neutral-border">
    <span className="text-xs font-bold text-neutral-dark uppercase tracking-wider">Filters Applied</span>
    <button className="text-xs text-brand hover:underline font-semibold">Clear All</button>
    </div>
    <div className="flex flex-wrap gap-1.5 pt-3">
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-brand-soft text-brand font-medium border border-brand/20">
                  UGREEN
                  <button className="hover:text-brand-dark">✕</button>
    </span>
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-brand-soft text-brand font-medium border border-brand/20">
                  Charging &amp; GaN
                  <button className="hover:text-brand-dark">✕</button>
    </span>
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] bg-neutral-100 text-neutral-dark font-medium border border-neutral-border">
                  ৳1,000 - ৳5,000
                  <button className="hover:text-brand">✕</button>
    </span>
    </div>
    </div>

    <div>
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-3 flex items-center justify-between">
                Categories
                <svg className="w-3.5 h-3.5 text-neutral-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </h2>
    <ul className="space-y-1.5 text-xs text-neutral-body">
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Mobile Accessories</span>
    <span className="text-neutral-muted text-[11px]">45</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 font-semibold text-brand bg-brand-soft/50 px-2 rounded-md -mx-2" href="#">
    <span>Charging &amp; GaN Power</span>
    <span className="bg-brand text-white text-[10px] px-1.5 py-0.2 rounded-full">38</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Audio &amp; Headphones</span>
    <span className="text-neutral-muted text-[11px]">29</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Smart Wearables</span>
    <span className="text-neutral-muted text-[11px]">22</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Computer Accessories</span>
    <span className="text-neutral-muted text-[11px]">18</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Gaming Accessories</span>
    <span className="text-neutral-muted text-[11px]">14</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Smart Gadgets &amp; IoT</span>
    <span className="text-neutral-muted text-[11px]">12</span>
    </a>
    </li>
    <li>
    <a className="flex justify-between items-center py-1 hover:text-brand" href="#">
    <span>Power Banks &amp; Hubs</span>
    <span className="text-neutral-muted text-[11px]">8</span>
    </a>
    </li>
    </ul>
    </div>

    <div className="pt-4 border-t border-neutral-border">
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-3">Price Range (৳)</h2>

    <div className="relative py-3">
    <div className="h-1.5 bg-neutral-200 rounded-full"></div>
    <div className="absolute top-3 left-[15%] right-[30%] h-1.5 bg-brand rounded-full"></div>

    <div className="absolute top-1.5 left-[15%] w-4 h-4 bg-white border-2 border-brand rounded-full shadow cursor-pointer"></div>

    <div className="absolute top-1.5 right-[30%] w-4 h-4 bg-white border-2 border-brand rounded-full shadow cursor-pointer"></div>
    </div>
    <div className="flex items-center gap-2 mt-3 text-xs">
    <div className="flex-1 border border-neutral-border rounded-md px-2 py-1.5 bg-gray-50 flex items-center">
    <span className="text-neutral-muted mr-1">৳</span>
    <input className="w-full bg-transparent border-0 p-0 text-xs font-semibold focus:ring-0" type="number" defaultValue="1000" />
    </div>
    <span className="text-neutral-muted font-bold">-</span>
    <div className="flex-1 border border-neutral-border rounded-md px-2 py-1.5 bg-gray-50 flex items-center">
    <span className="text-neutral-muted mr-1">৳</span>
    <input className="w-full bg-transparent border-0 p-0 text-xs font-semibold focus:ring-0" type="number" defaultValue="5000" />
    </div>
    <button className="px-2.5 py-1.5 bg-brand text-white text-xs font-semibold rounded-md hover:bg-brand-dark transition-colors">Go</button>
    </div>
    </div>

    <div className="pt-4 border-t border-neutral-border">
    <div className="flex items-center justify-between mb-2">
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark">Brand</h2>
    <span className="text-[11px] text-neutral-muted">Selected (2)</span>
    </div>

    <div className="mb-2.5">
    <input className="w-full text-xs py-1 px-2.5 border border-neutral-border rounded-md bg-neutral-surface focus:border-brand focus:ring-0" placeholder="Search brands..." type="text" />
    </div>
    <div className="space-y-2 max-h-44 overflow-y-auto custom-scrollbar pr-1 text-xs">
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input defaultChecked className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="font-semibold text-neutral-dark group-hover:text-brand">UGREEN</span>
    </span>
    <span className="text-neutral-muted text-[11px]">24</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input defaultChecked className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="font-semibold text-neutral-dark group-hover:text-brand">Anker</span>
    </span>
    <span className="text-neutral-muted text-[11px]">19</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body group-hover:text-brand">Apple</span>
    </span>
    <span className="text-neutral-muted text-[11px]">14</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body group-hover:text-brand">Baseus</span>
    </span>
    <span className="text-neutral-muted text-[11px]">16</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body group-hover:text-brand">Samsung</span>
    </span>
    <span className="text-neutral-muted text-[11px]">18</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body group-hover:text-brand">JBL</span>
    </span>
    <span className="text-neutral-muted text-[11px]">12</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body group-hover:text-brand">Logitech</span>
    </span>
    <span className="text-neutral-muted text-[11px]">15</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body group-hover:text-brand">Xiaomi</span>
    </span>
    <span className="text-neutral-muted text-[11px]">10</span>
    </label>
    </div>
    </div>

    <div className="pt-4 border-t border-neutral-border">
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-2.5">Customer Rating</h2>
    <div className="space-y-1.5 text-xs">
    <label className="flex items-center justify-between cursor-pointer group">
    <div className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <div className="flex text-amber-400">
    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
    </div>
    <span className="text-neutral-body text-xs">5.0</span>
    </div>
    <span className="text-neutral-muted text-[11px]">42</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <div className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <div className="flex text-amber-400">
    <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-gray-300">★</span>
    </div>
    <span className="text-neutral-body text-xs">4.0 &amp; above</span>
    </div>
    <span className="text-neutral-muted text-[11px]">118</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <div className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <div className="flex text-amber-400">
    <span>★</span><span>★</span><span>★</span><span className="text-gray-300">★</span><span className="text-gray-300">★</span>
    </div>
    <span className="text-neutral-body text-xs">3.0 &amp; above</span>
    </div>
    <span className="text-neutral-muted text-[11px]">26</span>
    </label>
    </div>
    </div>

    <div className="pt-4 border-t border-neutral-border">
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-2.5">Availability</h2>
    <div className="space-y-2 text-xs">
    <label className="flex items-center justify-between cursor-pointer">
    <span className="flex items-center gap-2">
    <input defaultChecked className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">In Stock</span>
    </span>
    <span className="text-emerald-600 font-semibold text-[11px]">164</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">Pre-Order</span>
    </span>
    <span className="text-neutral-muted text-[11px]">14</span>
    </label>
    <label className="flex items-center justify-between cursor-pointer">
    <span className="flex items-center gap-2">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">Upcoming / Out of Stock</span>
    </span>
    <span className="text-neutral-muted text-[11px]">8</span>
    </label>
    </div>
    </div>

    <div className="pt-4 border-t border-neutral-border">
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-2.5">Discounts &amp; Promotions</h2>
    <div className="space-y-1.5 text-xs">
    <label className="flex items-center gap-2 cursor-pointer">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">50% or more</span>
    </label>
    <label className="flex items-center gap-2 cursor-pointer">
    <input defaultChecked className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">20% or more</span>
    </label>
    <label className="flex items-center gap-2 cursor-pointer">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">Flash Deal Eligible</span>
    </label>
    <label className="flex items-center gap-2 cursor-pointer">
    <input className="rounded border-neutral-border text-brand focus:ring-brand" type="checkbox" />
    <span className="text-neutral-body">Free Delivery Tag</span>
    </label>
    </div>
    </div>

    <div className="pt-4 border-t border-neutral-border">
    <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-dark mb-2.5">Color / Finish</h2>
    <div className="flex items-center gap-2">
    <span className="w-6 h-6 rounded-full bg-black border-2 border-brand cursor-pointer shadow-xs" title="Space Black"></span>
    <span className="w-6 h-6 rounded-full bg-white border border-neutral-border hover:border-brand cursor-pointer shadow-xs" title="Pure White"></span>
    <span className="w-6 h-6 rounded-full bg-slate-500 border border-neutral-border hover:border-brand cursor-pointer shadow-xs" title="Slate Gray"></span>
    <span className="w-6 h-6 rounded-full bg-blue-900 border border-neutral-border hover:border-brand cursor-pointer shadow-xs" title="Deep Navy"></span>
    <span className="w-6 h-6 rounded-full bg-brand border border-neutral-border hover:border-brand cursor-pointer shadow-xs" title="Signature Orange"></span>
    </div>
    </div>
    </aside>
  );
}
