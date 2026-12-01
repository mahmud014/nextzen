export default function ShopHeader() {
  return (
    <section className="max-w-[1320px] mx-auto w-full px-4 pt-4 pb-2" data-purpose="breadcrumbs-and-title">

    <nav className="flex items-center text-xs text-neutral-muted space-x-2">
    <a className="hover:text-brand" href="/">Home</a>
    <span>/</span>
    <a className="hover:text-brand" href="/shop">Shop</a>
    <span>/</span>
    <span className="text-neutral-dark font-medium">All Products</span>
    </nav>

    <div className="mt-3 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-border pb-4">
    <div>
    <h1 className="text-2xl font-bold text-neutral-dark tracking-tight flex items-center gap-2.5">
              All Products
              <span className="text-xs font-normal text-neutral-muted px-2.5 py-0.5 rounded-full bg-gray-100 border border-neutral-border">Showing 1–12 of 186 Products</span>
    </h1>
    </div>

    <div className="flex items-center space-x-3 text-xs">

    <div className="flex items-center border border-neutral-border rounded-lg bg-white p-0.5">
    <button aria-label="Grid view" className="p-1.5 rounded bg-neutral-100 text-neutral-dark shadow-xs" title="Grid View">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
    </button>
    <button aria-label="List view" className="p-1.5 rounded text-neutral-muted hover:text-neutral-dark" title="List View">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" fillRule="evenodd"></path></svg>
    </button>
    </div>

    <div className="hidden sm:flex items-center gap-1.5 text-neutral-muted">
    <span>Show:</span>
    <select className="text-xs border-neutral-border rounded-lg bg-white py-1.5 pl-2.5 pr-7 text-neutral-dark focus:ring-brand focus:border-brand">
    <option>12</option>
    <option>24</option>
    <option>48</option>
    </select>
    </div>

    <div className="flex items-center gap-1.5">
    <span className="text-neutral-muted whitespace-nowrap">Sort by:</span>
    <select className="text-xs font-medium border-neutral-border rounded-lg bg-white py-1.5 pl-3 pr-8 text-neutral-dark focus:ring-brand focus:border-brand shadow-xs">
    <option>Most Popular</option>
    <option>Price: Low to High</option>
    <option>Price: High to Low</option>
    <option>Customer Rating</option>
    <option>Newest Arrivals</option>
    </select>
    </div>
    </div>
    </div>
    </section>
  );
}
