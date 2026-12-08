import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Official Brand Warranty | NextZen",
  description: "How official brand warranty works at NextZen — coverage, claim process and exclusions.",
};

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-4">
        <a className="hover:text-brand-600" href="/">Home</a><span>/</span>
        <span className="text-brand-600 font-semibold">Official Brand Warranty</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Official Brand Warranty</h1>
      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
        Every product sold by NextZen is 100% original and covered by the official brand warranty for the
        period stated on the product page (typically 12 months for chargers, power banks and audio products,
        unless otherwise mentioned). Warranty service is handled locally — you never have to ship anything abroad.
      </p>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10">What is covered</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>Manufacturing defects in materials or workmanship.</li>
        <li>Battery or charging failures under normal use.</li>
        <li>Buttons, ports or speakers that stop working without physical damage.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-slate-900 mt-8">What is not covered</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
        <li>Physical damage — cracks, dents, bent pins or torn cables.</li>
        <li>Water or liquid damage, unless the product is rated waterproof and used within its rating.</li>
        <li>Damage from misuse, unauthorised repair, or use with incompatible accessories.</li>
        <li>Normal wear and tear, and consumables such as ear tips.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-slate-900 mt-8">How to claim — 4 simple steps</h2>
      <ol className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-decimal pl-5">
        <li>Contact us at <strong>support@nextzen.com.bd</strong> with your Order ID (e.g. NZ-123456) and a short description or video of the problem.</li>
        <li>Our team verifies the claim and arranges a courier pickup or drop-off at our Dhaka office.</li>
        <li>The brand service centre assesses the product — usually within 5–7 working days.</li>
        <li>Confirmed claims are repaired or replaced free of charge and shipped back to you.</li>
      </ol>

      <div className="mt-10 bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-900 leading-relaxed">
        <strong>Dead on arrival?</strong> If your product arrives defective, you don&apos;t need a warranty claim at all —
        our <a className="font-bold underline" href="/returns">7-day replacement policy</a> gives you a brand-new unit.
      </div>
    </div>
  );
}
