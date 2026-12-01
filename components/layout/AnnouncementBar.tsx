export default function AnnouncementBar() {
  return (
    <div className="bg-brand text-white text-xs font-medium tracking-wide py-2 border-b border-brand-dark" data-purpose="announcement-bar">
    <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

    <div className="flex items-center space-x-3">
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-brand uppercase tracking-wider">Flash Sale Live</span>
    <p className="truncate">Free delivery on selected orders over ৳3,000 | 100% Genuine Tech Products | Cash on Delivery Available Nationwide</p>
    </div>

    <div className="flex items-center space-x-6 text-xs text-white/90">
    <a className="hover:text-white transition-colors flex items-center gap-1.5" href="#">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              Track Order
            </a>
    <span className="text-white/40">|</span>
    <div className="flex items-center space-x-2 cursor-pointer hover:text-white">
    <span>BDT (৳)</span>
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
    </div>
    <span className="text-white/40">|</span>
    <div className="flex items-center space-x-1.5 cursor-pointer hover:text-white">
    <span className="font-semibold">EN</span>
    </div>
    </div>
    </div>
    </div>
  );
}
