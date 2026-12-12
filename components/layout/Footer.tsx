import { LOGO_FULL } from "@/lib/logo-data";
export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12 text-ink-secondary" data-purpose="site-footer">
    <div className="max-w-7xl mx-auto px-6 py-12">
    <div className="grid grid-cols-12 gap-8 pb-10 border-b border-gray-100">

    <div className="col-span-12 sm:col-span-6 lg:col-span-3 space-y-4">
    <a className="inline-flex items-center" href="/">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={LOGO_FULL} alt="NextZen - Tech That Moves You Forward" className="h-14 w-auto" />
    </a>
    <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
                NextZen is Bangladesh's premier destination for original lifestyle tech, high-speed GaN chargers, ANC audio, and premium gadgets with official warranty protection.
              </p>
    <div className="flex items-center space-x-3 text-gray-400 text-xs font-semibold">
    <span className="text-ink-primary">Hotline:</span> <a className="hover:text-brand transition-colors font-bold" href="tel:+8801799649027">+880 1799-649027</a>
              </div>
    </div>

    <div className="col-span-6 sm:col-span-3 lg:col-span-2 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">Quick Links</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="/about">About Us</a></li>
    <li><a className="hover:text-brand transition-colors" href="/order-tracking">Track Your Order</a></li>
    <li><a className="hover:text-brand transition-colors" href="/warranty">Official Brand Warranty</a></li>
    <li><a className="hover:text-brand transition-colors" href="/corporate">Corporate Sales (B2B)</a></li>
    <li><a className="hover:text-brand transition-colors" href="/techpoints">NextZen TechPoints</a></li>
    <li><a className="hover:text-brand transition-colors" href="/mobile-app">NextZen Mobile App</a></li>
    <li><a className="hover:text-brand transition-colors" href="/search">Search Products</a></li>
    </ul>
    </div>

    <div className="col-span-6 sm:col-span-3 lg:col-span-3 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">Top Categories</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="/shop?category=Chargers">GaN Fast Wall Chargers (65W - 140W)</a></li>
    <li><a className="hover:text-brand transition-colors" href="/shop?category=Audio">Active Noise Cancelling Earbuds</a></li>
    <li><a className="hover:text-brand transition-colors" href="/shop?category=Power%20Banks">High Capacity Power Banks</a></li>
    <li><a className="hover:text-brand transition-colors" href="/shop?category=Wearables">AMOLED Smartwatches &amp; Straps</a></li>
    <li><a className="hover:text-brand transition-colors" href="/shop?category=Accessories">Braided Thunderbolt &amp; PD Cables</a></li>
    </ul>
    </div>

    <div className="col-span-6 sm:col-span-3 lg:col-span-2 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">Customer Care</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="/returns">7 Days Return &amp; Refund Policy</a></li>
    <li><a className="hover:text-brand transition-colors" href="/shipping">Shipping &amp; Delivery Timeline</a></li>
    <li><a className="hover:text-brand transition-colors" href="/payment-options">EMI &amp; Payment Options</a></li>
    <li><a className="hover:text-brand transition-colors" href="/privacy">Privacy Policy &amp; Terms</a></li>
    <li className="pt-1 text-xs text-brand font-bold">Email: anik955720@gmail.com</li>
    </ul>
    </div>

    <div className="col-span-6 sm:col-span-3 lg:col-span-2 space-y-3">
    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">My Account</h4>
    <ul className="space-y-2 text-xs">
    <li><a className="hover:text-brand transition-colors" href="/dashboard">My Dashboard</a></li>
    <li><a className="hover:text-brand transition-colors" href="/wishlist">My Wishlist</a></li>
    <li><a className="hover:text-brand transition-colors" href="/compare">Compare Products</a></li>
    <li><a className="hover:text-brand transition-colors" href="/coupons">Coupons &amp; Offers</a></li>
    <li><a className="hover:text-brand transition-colors" href="/notifications">Notifications</a></li>
    <li><a className="hover:text-brand transition-colors" href="/settings">Account Settings</a></li>
    <li><a className="hover:text-brand transition-colors" href="/login">Login / Register</a></li>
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
