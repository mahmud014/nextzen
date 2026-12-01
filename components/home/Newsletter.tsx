export default function Newsletter() {
  return (
    <section className="rounded-2xl bg-brand text-white p-8 relative overflow-hidden flex items-center justify-between shadow-glow" data-purpose="newsletter-subscription">
    <div className="max-w-lg z-10">
    <h3 className="text-2xl font-black tracking-tight">Stay Ahead of What's Next</h3>
    <p className="text-xs text-white/90 mt-1 leading-relaxed">
              Subscribe to our tech newsletter for early flash sale alerts, gadget releases, and VIP promo codes up to ৳1,000.
            </p>
    </div>

    <form className="flex items-center gap-2 max-w-md w-full z-10">
    <input className="w-full h-11 px-4 text-xs rounded-xl text-gray-900 placeholder-gray-400 bg-white border-none focus:ring-2 focus:ring-gray-900" placeholder="Enter your email address..." type="email" />
    <button className="h-11 px-6 bg-gray-950 hover:bg-black text-white text-xs font-bold rounded-xl shrink-0 transition-colors shadow-md" type="submit">
              Subscribe
            </button>
    </form>
    </section>
  );
}
