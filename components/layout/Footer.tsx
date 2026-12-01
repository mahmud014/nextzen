export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12 text-ink-secondary" data-purpose="site-footer">
    <div className="max-w-7xl mx-auto px-6 py-12">
    <div className="grid grid-cols-12 gap-8 pb-10 border-b border-gray-100">

    <div className="col-span-4 space-y-4">
    <a className="flex items-center gap-2.5" href="#">
    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand to-orange-500 flex items-center justify-center text-white font-black text-base shadow-sm">
                  N
                </div>
    <div className="leading-none">
    <span className="text-xl font-black text-ink-primary">Next<span className="text-brand">Zen</span></span>
    <span className="text-[9px] font-bold uppercase tracking-wider text-ink-muted block">Tech That Moves You</span>
    </div>
    </a>
    <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
                NextZen is Bangladesh's premier destination for original lifestyle tech, high-speed GaN chargers, ANC audio, and premium gadgets with official warranty protection.
              </p>
    <div className="flex items-center space-x-3 text-gray-400 text-xs font-semibold">
    <span className="text-ink-primary">Headquarters:</span> Level 5, Tech Tower, Gulshan-2, Dhaka-1212
              </div>
    </div>

    <div className="col-span-2 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">Quick Links</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="#">About Us</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Track Your Order</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Official Brand Warranty</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Corporate Sales (B2B)</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">NextZen TechPoints</a></li>
    </ul>
    </div>

    <div className="col-span-3 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">Top Categories</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="#">GaN Fast Wall Chargers (65W - 140W)</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Active Noise Cancelling Earbuds</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">High Capacity Power Banks</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">AMOLED Smartwatches &amp; Straps</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Braided Thunderbolt &amp; PD Cables</a></li>
    </ul>
    </div>

    <div className="col-span-3 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">Customer Care</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="#">7 Days Return &amp; Refund Policy</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Shipping &amp; Delivery Timeline</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">EMI &amp; Payment Options</a></li>
    <li><a className="hover:text-brand transition-colors" href="#">Privacy Policy &amp; Terms</a></li>
    <li className="pt-1 text-xs text-brand font-bold">Email: support@nextzen.com.bd</li>
    </ul>
    </div>
    </div>

    <div className="pt-6 flex items-center justify-between text-xs text-gray-500">
    <p>© 2026 NextZen Technologies Ltd. All rights reserved.</p>

    <div className="flex items-center gap-2">
    <span className="text-[11px] font-semibold text-gray-400 mr-1">Accepted Payments:</span>
    <span className="px-2 py-0.5 rounded bg-pink-50 text-pink-600 font-black text-[10px] border border-pink-200">bKash</span>
    <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-600 font-black text-[10px] border border-orange-200">Nagad</span>
    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold text-[10px] border border-blue-200">VISA</span>
    <span className="px-2 py-0.5 rounded bg-red-50 text-red-600 font-bold text-[10px] border border-red-200">Mastercard</span>
    <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-bold text-[10px] border border-gray-200">Cash on Delivery</span>
    </div>
    </div>
    </div>
    </footer>
  );
}
