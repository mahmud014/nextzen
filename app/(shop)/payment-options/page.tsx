import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EMI & Payment Options | NextZen",
  description: "Pay at NextZen with Cash on Delivery, bKash, Nagad or Rocket — plus EMI options for larger purchases.",
};

const METHODS = [
  { icon: "💵", title: "Cash on Delivery", desc: "Pay at your doorstep after receiving your product. Available all over Bangladesh." },
  { icon: "📱", title: "bKash", desc: "Send payment to our merchant bKash number at checkout and share the transaction ID." },
  { icon: "🧡", title: "Nagad", desc: "Fast, low-cost payment via your Nagad wallet during checkout." },
  { icon: "🚀", title: "Rocket", desc: "Pay directly from your Dutch-Bangla Bank Rocket account." },
];

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-4">
        <a className="hover:text-brand-600" href="/">Home</a><span>/</span>
        <span className="text-brand-600 font-semibold">EMI &amp; Payment Options</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">EMI &amp; Payment Options</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
        Checkout at NextZen supports the payment methods Bangladesh actually uses. Choose your preferred
        method on the checkout page — no advance payment is needed with Cash on Delivery.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-8">
        {METHODS.map((m) => (
          <div key={m.title} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-2xl">{m.icon}</div>
            <h3 className="font-bold text-slate-900 mt-2">{m.title}</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10">EMI (Instalments)</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>EMI is available on orders of <strong>৳10,000 or more</strong> with credit cards from major Bangladeshi banks.</li>
        <li>Tenures of 3, 6 or 12 months; bank charges may apply depending on your bank and tenure.</li>
        <li>To arrange EMI, place your order with Cash on Delivery and contact <strong>support@nextzen.com.bd</strong> with your Order ID — our team will convert it to an EMI plan before dispatch.</li>
        <li>Corporate buyers can pay by bank transfer, cheque or mobile banking — see <a className="text-brand-600 font-semibold hover:underline" href="/corporate">Corporate Sales</a>.</li>
      </ul>

      <div className="mt-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-sm text-emerald-900 leading-relaxed">
        <strong>Safe payments:</strong> Never send money to any number other than the one shown on our checkout page.
        NextZen will never ask for your bKash PIN or OTP.
      </div>
    </div>
  );
}
