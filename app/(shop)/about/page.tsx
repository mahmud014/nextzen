import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | NextZen",
  description:
    "NextZen is Bangladesh's destination for original lifestyle tech — GaN chargers, ANC audio and premium gadgets with official warranty.",
};

const VALUES = [
  { icon: "✅", title: "100% Original Products", desc: "Every product is sourced from authorised brand channels. No copies, no grey imports — ever." },
  { icon: "🛡️", title: "Official Brand Warranty", desc: "Full manufacturer warranty with local claim support from our Dhaka service team." },
  { icon: "🚚", title: "Fast Nationwide Delivery", desc: "24–48 hours inside Dhaka and 48–72 hours across Bangladesh, with live order tracking." },
  { icon: "⭐", title: "TechPoints Rewards", desc: "Earn 1 TechPoint for every ৳10 you spend and redeem points for real money off future orders." },
];

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-4">
        <a className="hover:text-brand-600" href="/">Home</a><span>/</span>
        <span className="text-brand-600 font-semibold">About Us</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">About NextZen</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
        NextZen — <em>Tech That Moves You Forward</em> — is Bangladesh&apos;s premier destination for original
        lifestyle tech: high-speed GaN chargers, ANC audio, wearables and premium gadgets, all backed by
        official warranty protection. We started NextZen with a simple frustration: buying genuine tech in
        Bangladesh meant choosing between overpriced showrooms and risky grey-market shops. We built the
        store we wished existed — authentic products, honest prices, and after-sales support that actually answers.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-8">
        {VALUES.map((v) => (
          <div key={v.title} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-2xl">{v.icon}</div>
            <h3 className="font-bold text-slate-900 mt-2">{v.title}</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10">How we work</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>Orders are confirmed by phone and dispatched the same or next working day.</li>
        <li>Pay your way — Cash on Delivery, bKash, Nagad or Rocket.</li>
        <li>Every order earns TechPoints automatically when you shop with an account.</li>
        <li>Defective item? Our 7-day replacement and official warranty process has you covered.</li>
      </ul>

      <div className="mt-10 bg-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-white font-extrabold text-lg">Visit or contact us</h3>
          <p className="text-slate-300 text-sm mt-1">Headquarters: Level 5, Tech Tower, Gulshan-2, Dhaka-1212<br />Email: support@nextzen.com.bd</p>
        </div>
        <a href="/shop" className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold px-6 py-3 rounded-full transition">Start Shopping →</a>
      </div>
    </div>
  );
}
