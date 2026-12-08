import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Delivery | NextZen",
  description: "Delivery timelines and charges at NextZen — Dhaka and nationwide, with free delivery over ৳5,000.",
};

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-4">
        <a className="hover:text-brand-600" href="/">Home</a><span>/</span>
        <span className="text-brand-600 font-semibold">Shipping &amp; Delivery</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Shipping &amp; Delivery Timeline</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
        Orders are confirmed by phone and packed the same or next working day. You can follow your parcel
        any time from the <a className="text-brand-600 font-semibold hover:underline" href="/order-tracking">Track Order</a> page using your Order ID.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-2xl">🏙️</div>
          <h3 className="font-bold text-slate-900 mt-2">Inside Dhaka</h3>
          <p className="text-sm text-slate-600 mt-1">Delivery within <strong>24–48 hours</strong>.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-2xl">🗺️</div>
          <h3 className="font-bold text-slate-900 mt-2">Outside Dhaka</h3>
          <p className="text-sm text-slate-600 mt-1">Delivery within <strong>48–72 hours</strong>, anywhere in Bangladesh.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-2xl">🎉</div>
          <h3 className="font-bold text-slate-900 mt-2">Delivery Charge</h3>
          <p className="text-sm text-slate-600 mt-1">Flat <strong>৳60</strong> — and <strong className="text-emerald-600">FREE on all orders of ৳5,000 or more</strong>.</p>
        </div>
      </div>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10">Good to know</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>Orders placed before 3 PM are dispatched the same working day.</li>
        <li>Our courier partner calls before arriving — please keep your phone reachable.</li>
        <li>For Cash on Delivery, please keep the exact amount ready where possible.</li>
        <li>Remote areas may take an additional 24 hours depending on courier coverage.</li>
        <li>Corporate and bulk orders get priority dispatch — see <a className="text-brand-600 font-semibold hover:underline" href="/corporate">Corporate Sales</a>.</li>
      </ul>
    </div>
  );
}
