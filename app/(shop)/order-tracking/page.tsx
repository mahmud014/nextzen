import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Your Order | NextZen",
  description: "Live courier tracking for your NextZen order.",
};

export default function Page() {
  return (
    <>
<main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
    
    <nav className="flex items-center text-xs text-gray-500 gap-2 mb-4">
      <a href="/" className="hover:text-[#f0441e]">Home</a>
      <span>/</span>
      <a href="/dashboard" className="hover:text-[#f0441e]">My Account</a>
      <span>/</span>
      <a href="#" className="hover:text-[#f0441e]">Orders</a>
      <span>/</span>
      <span className="text-gray-900 font-medium">Tracking #NZ-892410</span>
    </nav>

    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Order #NZ-892410</h1>
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 font-bold text-xs px-3 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Out for Delivery
            </span>
            <span className="bg-orange-50 text-[#f0441e] font-semibold text-xs px-2.5 py-0.5 rounded border border-orange-200">
              NextZen Express Dispatch
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Placed on 11 Sep 2026 at 08:32 AM • Assigned to NextZen FastFleet Courier • Priority Dhaka Routing</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            Print Receipt
          </button>
          <button className="px-4 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
            Share Live Link
          </button>
        </div>
      </div>

      <div className="pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase text-[#f0441e] tracking-wider">ESTIMATED ARRIVAL TIME</span>
            <div className="text-3xl font-black text-gray-900 mt-0.5">Today, by 02:45 PM <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded ml-2">(Approx 22 mins away)</span></div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500 font-medium">Delivery Destination:</div>
            <div className="text-xs font-bold text-gray-900">Precision Kinetic Tower, Level 7, Gulshan-2, Dhaka</div>
          </div>
        </div>

        <div className="relative mt-6">
          <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-gray-200 z-0"></div>
          <div className="absolute top-1/2 left-6 -translate-y-1/2 h-1 bg-emerald-500 z-0 transition-all duration-500" style={{ width: "72%" }}></div>

          <div className="relative z-10 grid grid-cols-4 text-center">
            
            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-sm ring-4 ring-white">
                ✓
              </div>
              <span className="text-xs font-bold text-gray-900 mt-2">Order Confirmed</span>
              <span className="text-[11px] text-gray-400">11 Sep, 08:32 AM</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-sm ring-4 ring-white">
                ✓
              </div>
              <span className="text-xs font-bold text-gray-900 mt-2">Packed & Verified</span>
              <span className="text-[11px] text-gray-400">11 Sep, 10:15 AM</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-[#f0441e] text-white flex items-center justify-center font-bold text-sm shadow-lg ring-4 ring-orange-100 animate-bounce">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <span className="text-xs font-black text-[#f0441e] mt-2">Out for Delivery</span>
              <span className="text-[11px] font-semibold text-emerald-600">On The Road (Banani → Gulshan)</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-400 border border-gray-300 flex items-center justify-center font-bold text-sm ring-4 ring-white">
                4
              </div>
              <span className="text-xs font-semibold text-gray-400 mt-2">Delivered & Signed</span>
              <span className="text-[11px] text-gray-400">Est. 02:45 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      <div className="lg:col-span-7 space-y-6">

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm relative">
          <div className="p-4 bg-gray-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
              <span className="text-xs font-bold uppercase tracking-wider">Live GPS Courier Radar</span>
              <span className="bg-gray-800 text-gray-300 text-[10px] font-mono px-2 py-0.5 rounded border border-gray-700">GPS ACCURACY: 4 METERS</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="bg-gray-800 hover:bg-gray-700 text-xs px-2.5 py-1 rounded text-gray-300 font-medium transition-colors">Satellite</button>
              <button className="bg-[#f0441e] text-xs px-2.5 py-1 rounded text-white font-bold">Standard</button>
            </div>
          </div>

          <div className="relative h-[420px] bg-[#e5e9ec] w-full overflow-hidden">
            
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d5dde4" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="#f1f5f9" />
              <rect width="100%" height="100%" fill="url(#grid)" />

              <path d="M 540 0 C 510 120, 560 220, 530 420 L 620 420 L 620 0 Z" fill="#c7e2f5" opacity="0.9" />
              <text x="550" y="240" fill="#7ba3c4" font-size="11" font-weight="700" transform="rotate(75, 550, 240)">GULSHAN LAKE</text>

              <rect x="50" y="60" width="90" height="70" rx="4" fill="#e2e8f0" />
              <text x="65" y="100" fill="#94a3b8" font-size="9" font-weight="600">MOHAKHALI DOHS</text>

              <rect x="180" y="40" width="110" height="80" rx="4" fill="#e2e8f0" />
              <text x="205" y="85" fill="#94a3b8" font-size="9" font-weight="600">BANANI BLOCK B</text>

              <rect x="340" y="50" width="130" height="90" rx="4" fill="#fed7aa" opacity="0.4" />
              <text x="365" y="100" fill="#ea580c" font-size="10" font-weight="700">GULSHAN-2 COMMERCIAL</text>

              <rect x="180" y="260" width="120" height="110" rx="4" fill="#e2e8f0" />
              <text x="210" y="320" fill="#94a3b8" font-size="9" font-weight="600">TEJGAON TECH HUB</text>

              <line x1="0" y1="180" x2="540" y2="180" stroke="#ffffff" strokeWidth="14" />
              <line x1="0" y1="180" x2="540" y2="180" stroke="#cbd5e1" strokeWidth="10" />
              <line x1="0" y1="180" x2="540" y2="180" stroke="#f8fafc" strokeWidth="1" strokeDasharray="6,6" />
              <text x="20" y="172" fill="#64748b" font-size="9" font-weight="700">KEMAL ATATURK AVENUE</text>

              <line x1="380" y1="0" x2="380" y2="420" stroke="#ffffff" strokeWidth="16" />
              <line x1="380" y1="0" x2="380" y2="420" stroke="#cbd5e1" strokeWidth="12" />
              <line x1="380" y1="0" x2="380" y2="420" stroke="#f8fafc" strokeWidth="1" strokeDasharray="6,6" />
              <text x="390" y="40" fill="#64748b" font-size="9" font-weight="700">GULSHAN AVENUE</text>

              <path d="M 80 420 L 140 180 L 260 180 L 380 180 L 460 180" fill="none" stroke="#cbd5e1" strokeWidth="8" />

              <path d="M 80 340 L 140 180 L 250 180" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

              <path d="M 250 180 L 380 180 L 380 110 L 430 110" fill="none" stroke="#f0441e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8,5" />

              <circle cx="80" cy="340" r="8" fill="#1e293b" />
              <circle cx="80" cy="340" r="3" fill="#ffffff" />
              <text x="96" y="344" fill="#334155" font-size="10" font-weight="700">NextZen Central Hub (Tejgaon)</text>

              <g transform="translate(430, 110)">
                <circle cx="0" cy="0" r="16" fill="#10b981" opacity="0.2" className="pulse-ring" />
                <circle cx="0" cy="0" r="8" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                <path d="M -12 -38 L 12 -38 L 0 -22 Z" fill="#047857" />
                <rect x="-65" y="-46" width="130" height="22" rx="4" fill="#064e3b" />
                <text x="0" y="-32" fill="#ffffff" font-size="9" font-weight="800" textAnchor="middle">DESTINATION: YOU (7th Fl)</text>
              </g>

              <g transform="translate(250, 180)">
                <circle cx="0" cy="0" r="22" fill="#f0441e" opacity="0.3" className="pulse-ring" />
                <circle cx="0" cy="0" r="12" fill="#f0441e" stroke="#ffffff" strokeWidth="2.5" />
                <path d="M -4 -4 L 4 -4 L 0 5 Z" fill="#ffffff" />
                
                <rect x="-55" y="-42" width="110" height="22" rx="4" fill="#111827" />
                <text x="0" y="-28" fill="#ffffff" font-size="9" font-weight="bold" textAnchor="middle">Rider: Tanvir (2.1 km)</text>
              </g>
            </svg>

            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-gray-200/80 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#f0441e] flex items-center justify-center font-bold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-gray-500 uppercase">Live Speed & Distance</div>
                  <div className="text-sm font-black text-gray-900">32 km/h • 2.1 km remaining</div>
                </div>
              </div>
              <div className="h-8 w-[1px] bg-gray-200"></div>
              <div>
                <div className="text-[11px] font-bold text-gray-500 uppercase">Current Sector</div>
                <div className="text-xs font-bold text-gray-900">Crossing Banani 11 Bridge</div>
              </div>
              <div className="h-8 w-[1px] bg-gray-200"></div>
              <div>
                <div className="text-[11px] font-bold text-gray-500 uppercase">Weather / Traffic</div>
                <div className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Clear • Fast Moving
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-gray-800 to-gray-700 text-white flex items-center justify-center font-extrabold text-lg border-2 border-orange-500 shadow-md">
                  TH
                </div>
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-4 h-4 rounded-full border-2 border-white" title="Active on Duty"></div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-gray-900">Tanvir Hasan</h3>
                  <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded">FastFleet Senior Rider</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                  <span className="text-amber-500 font-bold flex items-center gap-0.5">★ 4.96 <span className="text-gray-400 font-normal">(1,420 deliveries)</span></span>
                  <span>•</span>
                  <span>Bike: Yamaha Saluto (Dhaka Metro-HA-4291)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a href="tel:+8801712000000" className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                Call Rider (Direct)
              </a>
              <button className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4 text-[#f0441e]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.82.49 3.53 1.35 5L2 22l5.14-1.33A9.955 9.955 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/></svg>
                Send Instructions
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 bg-amber-50/60 rounded-xl p-3 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            <div>
              <div className="text-xs font-bold text-amber-900">4-Digit Security Handover OTP: <span className="text-sm font-black text-[#f0441e] tracking-widest ml-1 bg-white px-2 py-0.5 rounded border border-amber-200">5924</span></div>
              <p className="text-[11px] text-amber-800 mt-0.5">Please share this secret verification code with Tanvir only after inspecting package tamper-evident security tape.</p>
            </div>
          </div>
        </div>

      </div>

      <div className="lg:col-span-5 space-y-6">

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f0441e]"></span>
              Shipment Journey Log
            </h3>
            <span className="text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Live Updates</span>
          </div>

          <div className="space-y-6 relative before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-gray-200">

            <div className="relative flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-[#f0441e] text-white flex items-center justify-center text-[10px] font-bold z-10 ring-4 ring-orange-100 animate-pulse">
                •
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#f0441e]">Courier en route to delivery address</span>
                  <span className="text-[10px] font-semibold text-gray-400">02:23 PM</span>
                </div>
                <p className="text-xs text-gray-600 mt-0.5">Rider Tanvir Hasan has entered Gulshan diplomatic zone. Approaching Precision Kinetic Tower.</p>
                <span className="inline-block mt-1 text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono">Location: Banani Rd 11 Crossing</span>
              </div>
            </div>

            <div className="relative flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold z-10 ring-4 ring-emerald-100">
                ✓
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">Dispatched from Tejgaon Central Hub</span>
                  <span className="text-[10px] font-semibold text-gray-400">01:40 PM</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Package handed over to NextZen Express courier rider after secondary barcode scan.</p>
              </div>
            </div>

            <div className="relative flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold z-10 ring-4 ring-emerald-100">
                ✓
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">Quality Inspection & Security Sealed</span>
                  <span className="text-[10px] font-semibold text-gray-400">10:15 AM</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Serial numbers verified. Authentic warranty seal attached and packed in anti-shock bubble sleeve.</p>
              </div>
            </div>

            <div className="relative flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold z-10 ring-4 ring-emerald-100">
                ✓
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">Order Placed & bKash Payment Authorized</span>
                  <span className="text-[10px] font-semibold text-gray-400">08:32 AM</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Transaction ID: 89X2048F • 245 TechPoints credited to Rahim Ahmed's Gold balance.</p>
              </div>
            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <button className="text-xs font-bold text-[#f0441e] hover:underline flex items-center justify-center gap-1 mx-auto">
              Download Full Courier Audit Log (PDF)
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">Package Contents (3 Items)</h3>
            <span className="text-xs font-bold text-gray-500">Weight: 420g</span>
          </div>

          <div className="divide-y divide-gray-100">
            
            <div className="py-3 flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-200 p-1 flex items-center justify-center flex-shrink-0">
                <div className="w-8 h-8 rounded bg-gray-900 flex items-center justify-center text-white text-[10px] font-black">65W</div>
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-gray-900">UGREEN 65W GaN Fast Charger</h4>
                <div className="text-[11px] text-gray-500">Space Gray • 3-Port (2C+1A) • Qty: 1</div>
              </div>
              <div className="text-xs font-bold text-gray-900">৳ 2,490</div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-200 p-1 flex items-center justify-center flex-shrink-0">
                <div className="w-7 h-9 rounded-md border-2 border-gray-800 flex items-center justify-center text-[9px] font-bold text-gray-800">CASE</div>
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-gray-900">iPhone 15 Pro Kinetic Armor Case</h4>
                <div className="text-[11px] text-gray-500">Matte Titanium • MagSafe • Qty: 1</div>
              </div>
              <div className="text-xs font-bold text-gray-900">৳ 1,290</div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-200 p-1 flex items-center justify-center flex-shrink-0">
                <div className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center text-[9px] font-bold text-gray-700">100W</div>
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-gray-900">USB-C to C Braided Cable (100W, 1.2m)</h4>
                <div className="text-[11px] text-gray-500">Kevlar Black • Fast Sync • Qty: 1</div>
              </div>
              <div className="text-xs font-bold text-gray-900">৳ 990</div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-xs">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal:</span>
              <span className="font-bold text-gray-800">৳ 4,770</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Express Delivery (Gulshan Hub):</span>
              <span className="font-bold text-emerald-600">FREE (৳3,000+ Perk)</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>TechPoints Discount Applied:</span>
              <span className="font-bold text-[#f0441e]">- ৳ 220</span>
            </div>
            <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-100">
              <span>Total Paid (bKash):</span>
              <span className="text-[#f0441e]">৳ 4,550</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#f0441e] flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900">Need Immediate Delivery Help?</div>
              <div className="text-[11px] text-gray-500">Direct line to Gulshan Delivery Dispatcher</div>
            </div>
          </div>
          <button className="px-3 py-1.5 bg-white border border-gray-300 hover:border-[#f0441e] text-xs font-bold text-gray-800 rounded-lg transition-colors">
            Support Chat
          </button>
        </div>

      </div>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-gray-200">
      <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-gray-200 shadow-sm">
        <div className="w-10 h-10 rounded-xl bg-red-50 text-[#f0441e] flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-900">100% Authentic Products</div>
          <div className="text-[11px] text-gray-500">Official Brand Warranties</div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-gray-200 shadow-sm">
        <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f0441e] flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-900">Fast Dispatch</div>
          <div className="text-[11px] text-gray-500">24-48 Hours in Dhaka</div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-gray-200 shadow-sm">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-900">Secure Payments</div>
          <div className="text-[11px] text-gray-500">bKash, Cards & COD</div>
        </div>
      </div>

      <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-gray-200 shadow-sm">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-900">24/7 Tech Support</div>
          <div className="text-[11px] text-gray-500">Expert Troubleshooting</div>
        </div>
      </div>
    </div>
  </main>
    </>
  );
}
