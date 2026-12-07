"use client";

import { useState } from "react";

export default function CorporateForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
        <div className="text-5xl mb-3">✅</div>
        <h3 className="font-extrabold text-neutral-dark text-lg">
          Request received!
        </h3>
        <p className="text-sm text-neutral-body mt-1">
          Our corporate team will contact you within one business day with a
          custom quotation. For anything urgent, call our hotline{" "}
          <span className="font-bold">09612-NEXTZEN (63989)</span>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="bg-white rounded-2xl border border-neutral-border p-6 space-y-4"
    >
      <h3 className="font-extrabold text-neutral-dark">Request a Quotation</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            Company Name *
          </label>
          <input
            required
            placeholder="e.g. ABC Technologies Ltd."
            className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            Your Name *
          </label>
          <input
            required
            placeholder="Full name"
            className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            Phone Number *
          </label>
          <input
            required
            placeholder="01XXXXXXXXX"
            className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            Business Email
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            What do you need?
          </label>
          <select className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm bg-white">
            <option>Office laptops &amp; accessories</option>
            <option>Chargers &amp; power solutions (bulk)</option>
            <option>Audio devices for team / gifts</option>
            <option>Smartwatches &amp; wearables (bulk)</option>
            <option>Corporate gifting</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            Estimated Quantity
          </label>
          <input
            placeholder="e.g. 50 units"
            className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-bold text-neutral-dark block mb-1.5">
            Details
          </label>
          <textarea
            rows={3}
            placeholder="Tell us about your requirement, delivery location and timeline"
            className="w-full border border-neutral-border rounded-lg px-3 py-2.5 text-sm"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-brand hover:bg-brand-hover text-white rounded-lg text-sm font-bold transition-colors"
      >
        Send Request →
      </button>
      <p className="text-[11px] text-neutral-muted text-center">
        No spam, ever. Your details stay with our corporate sales team.
      </p>
    </form>
  );
}
