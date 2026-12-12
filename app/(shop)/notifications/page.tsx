import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notifications | NextZen",
  description: "Your NextZen order updates and activity.",
};

export default function Page() {
  return (
    <>
<main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full">

    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
          </svg>
          <span className="absolute top-2 right-2 w-3 h-3 bg-brand rounded-full ring-2 ring-white animate-pulse"></span>
        </div>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Notifications & Activity Center</h1>
            <span className="bg-red-100 text-brand text-xs font-bold px-2.5 py-0.5 rounded-full border border-red-200">5 Unread</span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">Stay updated on live courier dispatches, flash sales, price drop alerts, and loyalty rewards.</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="px-3.5 py-2 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-sm">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          Mark All as Read
        </button>
        <button className="px-3.5 py-2 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-sm">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
          Clear Read
        </button>
        <button className="px-4 py-2 bg-brand text-white text-xs font-bold rounded-lg hover:bg-brand-hover transition-colors flex items-center gap-1.5 shadow-sm shadow-brand/20">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          Notification Settings
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">

      <div className="lg:col-span-4 space-y-6">

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Notification Streams</h2>
          <nav className="space-y-1">
            <a href="/notifications" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-brand text-white font-bold text-sm shadow-sm">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
                <span>All Notifications</span>
              </div>
              <span className="bg-white text-brand text-xs font-extrabold px-2 py-0.5 rounded-full">14</span>
            </a>

            <a href="/order-tracking" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="group-hover:text-slate-900">Live Orders & Courier</span>
              </div>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">2</span>
            </a>

            <a href="/wishlist" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="group-hover:text-slate-900">Price Drops & Stock</span>
              </div>
              <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">1</span>
            </a>

            <a href="/#flash-sale" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="group-hover:text-slate-900">Flash Deals & Drops</span>
              </div>
              <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">1</span>
            </a>

            <a href="/techpoints" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <span className="group-hover:text-slate-900">TechPoints & Rewards</span>
              </div>
              <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">1</span>
            </a>

            <a href="/settings" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                <span className="group-hover:text-slate-900">Account & Security</span>
              </div>
              <span className="text-slate-400 text-xs font-semibold">0</span>
            </a>
          </nav>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Instant Delivery Channels</h2>
            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Active</span>
          </div>

          <div className="space-y-3.5 pt-1">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">SMS Courier Alerts</span>
                  <span className="text-[11px] text-slate-500">+880 1712-***492</span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-8 h-4 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">In-App Push Alerts</span>
                  <span className="text-[11px] text-slate-500">iPhone 15 Pro Max (Active)</span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-8 h-4 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Email Invoices & Vouchers</span>
                  <span className="text-[11px] text-slate-500">rahim@nextzen.com.bd</span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-8 h-4 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-xs mb-1">
            <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            <span>VIP Concierge Notification Service</span>
          </div>
          <p className="text-xs text-amber-800 leading-relaxed">As a <strong className="font-bold">VIP Gold Member</strong>, you receive priority WhatsApp alerts directly from Gulshan Tech Hub dispatchers for any delivery delays.</p>
          <a href="https://wa.me/8801799649027" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-900 hover:text-brand transition-colors">
            Configure WhatsApp Alerts →
          </a>
        </div>

      </div>

      <div className="lg:col-span-8 space-y-4">

        <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-medium">Filter view:</span>
            <button className="px-2.5 py-1 bg-slate-900 text-white font-bold rounded-md">All Feed</button>
            <button className="px-2.5 py-1 bg-slate-100 text-slate-700 font-semibold rounded-md hover:bg-slate-200">Unread Only (5)</button>
            <button className="px-2.5 py-1 bg-slate-100 text-slate-700 font-semibold rounded-md hover:bg-slate-200">High Priority</button>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span>Sort by:</span>
            <select className="bg-slate-50 border border-slate-200 text-slate-800 font-semibold rounded px-2 py-1 focus:outline-none">
              <option>Newest First</option>
              <option>Priority Level</option>
              <option>Unread First</option>
            </select>
          </div>
        </div>

        <div className="pt-2">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Today — 11 September 2026</h3>
            <span className="text-xs text-slate-500">3 new notifications</span>
          </div>

          <div className="space-y-3">

            <div className="bg-white rounded-xl border-2 border-brand/40 p-4 shadow-sm hover:border-brand transition-all relative overflow-hidden bg-gradient-to-r from-orange-50/40 via-white to-white">
              <div className="flex items-start gap-3.5">
                
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-orange-500/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-800 text-[10px] font-extrabold rounded uppercase tracking-wider border border-orange-200">Out For Delivery</span>
                      <h4 className="text-sm font-bold text-slate-900">Rider Tanvir is 22 mins away from your location!</h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">Just now (02:23 PM)</span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Order <strong className="text-slate-900 font-bold">#NZ-892410</strong> (UGREEN 65W GaN Charger + 2 items) is currently crossing <span className="font-medium text-slate-800">Banani 11 Bridge heading to Gulshan-2</span>. Security handover OTP: <strong className="text-brand font-black bg-orange-100 px-1.5 py-0.5 rounded">5924</strong>.
                  </p>

                  <div className="mt-3 flex items-center gap-3 pt-2 border-t border-slate-100">
                    <a href="/order-tracking" className="px-3 py-1.5 bg-brand text-white text-xs font-bold rounded-lg hover:bg-brand-hover transition-colors flex items-center gap-1.5 shadow-sm">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                      Track Courier on Live Radar
                    </a>
                    <a href="tel:+8801799649027" className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                      Call Rider (Tanvir)
                    </a>
                    <button className="text-slate-400 hover:text-slate-600 text-xs font-medium ml-auto">Mark Read</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-slate-300 transition-all relative overflow-hidden">
              <div className="flex items-start gap-3.5">
                
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold rounded uppercase tracking-wider border border-emerald-200">Price Drop Alert</span>
                      <h4 className="text-sm font-bold text-slate-900">Apple AirPods Pro 2nd Gen dropped by ৳ 2,510!</h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">3 hours ago (11:15 AM)</span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    An item in your wishlist has dropped from <span className="line-through text-slate-400">৳ 21,500</span> to <strong className="text-emerald-700 font-bold">৳ 18,990</strong> with Official Apple Bangladesh 1-Year Warranty. Only 4 units remain at this flash promotional rate.
                  </p>

                  <div className="mt-3 flex items-center gap-3 pt-2 border-t border-slate-100">
                    <a href="/shop" className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                      Direct Add to Cart
                    </a>
                    <a href="/wishlist" className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors">
                      View in Wishlist
                    </a>
                    <button className="text-slate-400 hover:text-slate-600 text-xs font-medium ml-auto">Dismiss</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-slate-300 transition-all relative overflow-hidden">
              <div className="flex items-start gap-3.5">
                
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-amber-500/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-extrabold rounded uppercase tracking-wider border border-amber-200">Flash Deal Live</span>
                      <h4 className="text-sm font-bold text-slate-900">GaN Fast Charging Mega Hour is Now Live (Up to 50% OFF)</h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">5 hours ago (09:30 AM)</span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Exclusive VIP 1-hour early access unlocked. Premium Anker 735 GaNPrime, UGREEN Nexode, and Baseus Blade laptops power banks available at wholesale member pricing.
                  </p>

                  <div className="mt-3 flex items-center gap-3 pt-2 border-t border-slate-100">
                    <a href="/#flash-sale" className="px-3 py-1.5 bg-brand text-white text-xs font-bold rounded-lg hover:bg-brand-hover transition-colors flex items-center gap-1.5">
                      Explore Flash Deals
                    </a>
                    <span className="text-[11px] text-slate-500 font-medium">Ends in <strong className="text-slate-800">02h 14m 36s</strong></span>
                    <button className="text-slate-400 hover:text-slate-600 text-xs font-medium ml-auto">Mark Read</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="pt-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Earlier This Week</h3>
            <span className="text-xs text-slate-500">2 notifications</span>
          </div>

          <div className="space-y-3">

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-slate-300 transition-all opacity-95">
              <div className="flex items-start gap-3.5">
                
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-extrabold rounded uppercase tracking-wider border border-purple-200">Points Credited</span>
                      <h4 className="text-sm font-bold text-slate-900">+245 TechPoints added to your Gold Wallet</h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">Yesterday (08:35 AM)</span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Points reward for dispatch verification of Order <strong className="text-slate-800">#NZ-892410</strong> with 1.25x Gold Backer tier multiplier. Total balance is now <strong className="text-purple-700 font-bold">2,450 PTS (৳ 245 BDT)</strong>.
                  </p>

                  <div className="mt-3 flex items-center gap-3 pt-2 border-t border-slate-100">
                    <a href="/techpoints" className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-bold rounded-lg hover:bg-purple-100 transition-colors border border-purple-200">
                      View Points Ledger
                    </a>
                    <a href="/coupons" className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors">
                      Redeem Vouchers
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-slate-300 transition-all opacity-85">
              <div className="flex items-start gap-3.5">
                
                <div className="w-10 h-10 rounded-xl bg-slate-700 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-slate-700/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-extrabold rounded uppercase tracking-wider border border-slate-300">Security Notice</span>
                      <h4 className="text-sm font-bold text-slate-900">New Login from Dhaka, Bangladesh (Safari on macOS)</h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">10 Sep, 11:20 PM</span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    A successful login session was verified via 2-Factor Authentication from IP <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-700 font-mono text-[11px]">103.145.72.18</code>. If this was not you, please immediately freeze your account credentials.
                  </p>

                  <div className="mt-3 flex items-center gap-3 pt-2 border-t border-slate-100">
                    <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      Verified Device
                    </span>
                    <a href="/settings" className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors ml-auto">
                      Review Active Sessions
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="text-center pt-6 pb-2">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors shadow-sm inline-flex items-center gap-2">
            <svg className="w-4 h-4 text-slate-400 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Load Older Notifications (Last 30 Days)
          </button>
        </div>

      </div>

    </div>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center space-x-3.5 p-2">
        <div className="w-10 h-10 rounded-lg bg-red-50 text-brand flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-900">100% Authentic Products</h4>
          <p className="text-[11px] text-slate-500">Official Brand Warranties</p>
        </div>
      </div>

      <div className="flex items-center space-x-3.5 p-2">
        <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-900">Fast Dispatch</h4>
          <p className="text-[11px] text-slate-500">24-48 Hours in Dhaka</p>
        </div>
      </div>

      <div className="flex items-center space-x-3.5 p-2">
        <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-900">Secure Payments</h4>
          <p className="text-[11px] text-slate-500">bKash, Cards & COD</p>
        </div>
      </div>

      <div className="flex items-center space-x-3.5 p-2">
        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-900">24/7 Tech Support</h4>
          <p className="text-[11px] text-slate-500">Expert Troubleshooting</p>
        </div>
      </div>
    </div>

  </main>
    </>
  );
}
