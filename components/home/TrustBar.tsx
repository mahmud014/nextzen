export default function TrustBar() {
  return (
    <section className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-subtle grid grid-cols-4 gap-6 divide-x divide-gray-100" data-purpose="trust-value-props">
    <div className="flex items-center gap-4 pl-2">
    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-brand/20 flex items-center justify-center text-brand shrink-0">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <div>
    <h4 className="text-xs font-bold text-ink-primary">100% Authentic Products</h4>
    <p className="text-[11px] text-ink-secondary mt-0.5">Direct from authorized global distributors</p>
    </div>
    </div>
    <div className="flex items-center gap-4 pl-6">
    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-brand/20 flex items-center justify-center text-brand shrink-0">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <div>
    <h4 className="text-xs font-bold text-ink-primary">Fast Delivery in BD</h4>
    <p className="text-[11px] text-ink-secondary mt-0.5">24h inside Dhaka, 48h nationwide</p>
    </div>
    </div>
    <div className="flex items-center gap-4 pl-6">
    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-brand/20 flex items-center justify-center text-brand shrink-0">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <div>
    <h4 className="text-xs font-bold text-ink-primary">Secure Payments &amp; COD</h4>
    <p className="text-[11px] text-ink-secondary mt-0.5">bKash, Nagad, Visa, Mastercard, COD</p>
    </div>
    </div>
    <div className="flex items-center gap-4 pl-6">
    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-brand/20 flex items-center justify-center text-brand shrink-0">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round"></path></svg>
    </div>
    <div>
    <h4 className="text-xs font-bold text-ink-primary">24/7 Dedicated Support</h4>
    <p className="text-[11px] text-ink-secondary mt-0.5">Official after-sales &amp; warranty claims</p>
    </div>
    </div>
    </section>
  );
}
