import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms | NextZen",
  description: "How NextZen collects and uses your data, and the terms that apply when you shop with us.",
};

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-4">
        <a className="hover:text-brand-600" href="/">Home</a><span>/</span>
        <span className="text-brand-600 font-semibold">Privacy Policy &amp; Terms</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Privacy Policy &amp; Terms</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">Last updated: December 2026.</p>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10">Privacy Policy</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li><strong>What we collect:</strong> your name, phone number, email and delivery address when you register or place an order, plus your order history and TechPoints balance.</li>
        <li><strong>How we use it:</strong> to process and deliver orders, provide warranty and return support, credit your TechPoints, and — only with your consent — send offers.</li>
        <li><strong>What we never do:</strong> we never sell, rent or trade your personal data to third parties.</li>
        <li><strong>Sharing:</strong> your name, phone and address are shared only with the courier delivering your order.</li>
        <li><strong>Your rights:</strong> you may view, correct or delete your account information at any time by contacting support@nextzen.com.bd.</li>
        <li><strong>Security:</strong> account passwords are stored encrypted, and payment credentials (such as bKash PINs) are never stored on our systems.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-slate-900 mt-8">Terms of Service</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>Prices are listed in Bangladeshi Taka (BDT) and may change without notice; the price confirmed at checkout is final for that order.</li>
        <li>An order is confirmed once our team verifies it by phone. We may cancel orders with incorrect pricing or out-of-stock items, with a full refund of any advance paid.</li>
        <li>Products are covered by the <a className="text-brand-600 font-semibold hover:underline" href="/warranty">official brand warranty</a> and our <a className="text-brand-600 font-semibold hover:underline" href="/returns">7-day return policy</a>.</li>
        <li>TechPoints are earned at 1 point per ৳10 spent; 10 points = ৳1 of discount value. Points have no cash value outside NextZen.</li>
        <li>You are responsible for keeping your account credentials confidential and for orders placed from your account.</li>
        <li>These terms are governed by the laws of Bangladesh.</li>
      </ul>

      <p className="mt-10 text-sm text-slate-600">Questions about this policy? Email <strong>support@nextzen.com.bd</strong>.</p>
    </div>
  );
}
