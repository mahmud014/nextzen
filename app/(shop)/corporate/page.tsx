import type { Metadata } from "next";
import CorporateForm from "@/components/shop/CorporateForm";

export const metadata: Metadata = {
  title: "Corporate & Bulk Orders | NextZen",
  description:
    "Bulk and corporate tech orders with special pricing, official warranty and priority delivery from NextZen.",
};

const PERKS = [
  {
    icon: "💰",
    title: "Special Bulk Pricing",
    desc: "Tiered discounts on quantity orders — the more you order, the more you save.",
  },
  {
    icon: "🧾",
    title: "Proper Invoicing",
    desc: "Full VAT invoice and documentation for your company accounts and audits.",
  },
  {
    icon: "🚚",
    title: "Priority Delivery",
    desc: "Dedicated dispatch for corporate orders, anywhere in Bangladesh.",
  },
  {
    icon: "🛡️",
    title: "Official Warranty",
    desc: "100% authentic products with full brand warranty and replacement support.",
  },
  {
    icon: "👤",
    title: "Dedicated Manager",
    desc: "One point of contact for quotations, orders and after-sales support.",
  },
  {
    icon: "💳",
    title: "Flexible Payment",
    desc: "Bank transfer, bKash, Nagad or cheque — pay the way your company prefers.",
  },
];

export default function CorporatePage() {
  return (
    <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
      <section className="bg-gradient-to-r from-neutral-dark to-slate-800 rounded-2xl p-8 text-white mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
          NextZen for Business
        </p>
        <h1 className="text-3xl font-extrabold mt-2">
          Corporate &amp; Bulk Orders
        </h1>
        <p className="text-sm text-white/80 mt-2 max-w-2xl">
          Equip your office, gift your team or stock your shop with 100%
          authentic tech — at special corporate pricing, with official
          warranty and a dedicated account manager.
        </p>
      </section>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="grid sm:grid-cols-2 gap-4">
          {PERKS.map((perk) => (
            <div
              key={perk.title}
              className="bg-white rounded-2xl border border-neutral-border p-5"
            >
              <div className="text-3xl mb-2">{perk.icon}</div>
              <h3 className="font-bold text-neutral-dark text-sm">
                {perk.title}
              </h3>
              <p className="text-xs text-neutral-muted mt-1 leading-relaxed">
                {perk.desc}
              </p>
            </div>
          ))}
        </div>
        <CorporateForm />
      </div>
    </main>
  );
}
