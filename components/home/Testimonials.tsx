export default function Testimonials() {
  return (
    <section className="space-y-4" data-purpose="customer-reviews-hub">
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
    <span className="w-2.5 h-6 bg-brand rounded-full"></span>
    <h2 className="text-lg font-bold text-ink-primary">What Our Tech Community Says</h2>
    </div>
    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
    <span>Overall Rating:</span>
    <span className="text-amber-500 font-bold flex items-center">4.9 ★★★★★</span>
    <span className="text-gray-400">(4,200+ Reviews)</span>
    </div>
    </div>
    <div className="grid grid-cols-3 gap-5">
    <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-subtle flex flex-col justify-between">
    <div>
    <div className="flex items-center justify-between mb-3">
    <div className="flex text-amber-400 text-xs">★★★★★</div>
    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                    Verified Buyer
                  </span>
    </div>
    <p className="text-xs text-ink-secondary leading-relaxed">
                  "Received the UGREEN 65W charger in Banani within 18 hours! 100% original boxed product with serial check verified. Easily powers my M2 MacBook Air and phone at the same time."
                </p>
    </div>
    <div className="flex items-center gap-3 pt-4 mt-3 border-t border-gray-100">
    <div className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">TA</div>
    <div>
    <p className="text-xs font-bold text-ink-primary">Tanvir Ahmed</p>
    <p className="text-[10px] text-gray-400">Software Engineer, Dhaka</p>
    </div>
    </div>
    </div>
    <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-subtle flex flex-col justify-between">
    <div>
    <div className="flex items-center justify-between mb-3">
    <div className="flex text-amber-400 text-xs">★★★★★</div>
    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                    Verified Buyer
                  </span>
    </div>
    <p className="text-xs text-ink-secondary leading-relaxed">
                  "Purchased AirPods Pro 2 during the flash deal. Cash on delivery process was smooth, delivery rider let me verify the authentic Apple seal before final payment. Superb service!"
                </p>
    </div>
    <div className="flex items-center gap-3 pt-4 mt-3 border-t border-gray-100">
    <div className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">NH</div>
    <div>
    <p className="text-xs font-bold text-ink-primary">Nusrat Jahan</p>
    <p className="text-[10px] text-gray-400">Content Creator, Chittagong</p>
    </div>
    </div>
    </div>
    <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-subtle flex flex-col justify-between">
    <div>
    <div className="flex items-center justify-between mb-3">
    <div className="flex text-amber-400 text-xs">★★★★★</div>
    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                    Verified Buyer
                  </span>
    </div>
    <p className="text-xs text-ink-secondary leading-relaxed">
                  "Best place for genuine Baseus and Anker power banks in Bangladesh. They honored my warranty request instantly when my cable had an issue after 3 months. NextZen has my full trust."
                </p>
    </div>
    <div className="flex items-center gap-3 pt-4 mt-3 border-t border-gray-100">
    <div className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">FS</div>
    <div>
    <p className="text-xs font-bold text-ink-primary">Farhan Shahriar</p>
    <p className="text-[10px] text-gray-400">Tech Enthusiast, Sylhet</p>
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}
