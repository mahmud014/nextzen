import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy | NextZen",
  description: "NextZen's 7-day return and refund policy — conditions, process and refund timelines.",
};

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-4">
        <a className="hover:text-brand-600" href="/">Home</a><span>/</span>
        <span className="text-brand-600 font-semibold">Return &amp; Refund Policy</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">7 Days Return &amp; Refund Policy</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
        Changed your mind, received the wrong item, or your product arrived defective? You have
        <strong> 7 days from delivery</strong> to request a return or replacement — no complicated forms, just message us.
      </p>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10">Return conditions</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>The product is unused and in its original condition with all accessories, manuals and packaging.</li>
        <li>Defective or damaged-on-arrival items are replaced with a brand-new unit, subject to stock.</li>
        <li>Wrong item delivered? We arrange the swap and cover the return delivery cost.</li>
        <li>For hygiene reasons, opened earbuds can only be returned if they are defective.</li>
        <li>Items damaged by misuse after delivery are covered by <a className="text-brand-600 font-semibold hover:underline" href="/warranty">warranty</a>, not returns.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-slate-900 mt-8">How it works</h2>
      <ol className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-decimal pl-5">
        <li>Email <strong>support@nextzen.com.bd</strong> within 7 days with your Order ID and the reason.</li>
        <li>We schedule a courier pickup (a standard delivery fee may apply for change-of-mind returns).</li>
        <li>Once the item reaches us and passes a quick check, we process your replacement or refund.</li>
      </ol>

      <h2 className="text-xl font-extrabold text-slate-900 mt-8">Refunds</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>Refunds are made to the original payment method — bKash/Nagad/Rocket wallet or bank account for COD orders.</li>
        <li>Processing time: 3–5 working days after we receive the returned item.</li>
        <li>Delivery charges are refunded in full when the return is due to our mistake or a defective product.</li>
      </ul>
    </div>
  );
}
