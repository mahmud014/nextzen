"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPoints, tierFor } from "@/lib/orders";
import { getSession } from "@/lib/auth";

export default function PointsBalance() {
  const [state, setState] = useState<{ email: string; points: number } | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (session) setState({ email: session.email, points: getPoints(session.email) });
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="bg-gradient-to-br from-gray-900 via-navy-800 to-navy-900 text-white p-6 sm:p-7 rounded-xl shadow-xl border border-amber-500/30">
        <p className="text-sm text-gray-300">Loading your balance…</p>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="bg-gradient-to-br from-gray-900 via-navy-800 to-navy-900 text-white p-6 sm:p-7 rounded-xl shadow-xl border border-amber-500/30">
        <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
          Available TechPoints
        </div>
        <p className="text-sm text-gray-300 mt-3 leading-relaxed">
          Log in to see your real TechPoints balance. You earn{" "}
          <strong className="text-white">1 point for every ৳10 you spend</strong>,
          and 10 points = ৳1 off your next order.
        </p>
        <Link
          href="/login?next=/techpoints"
          className="inline-block mt-4 bg-brand hover:bg-brand-hover text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors"
        >
          Log In to View Balance
        </Link>
      </div>
    );
  }

  const pts = state.points;
  const tier = tierFor(pts);
  const pct = Math.min(100, Math.round((pts / tier.goal) * 1000) / 10);
  const remaining = Math.max(0, tier.goal - pts);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-navy-800 to-navy-900 text-white p-6 sm:p-7 rounded-xl shadow-xl border border-amber-500/30 relative overflow-hidden">
      <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl"></div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-4">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
            Available TechPoints
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-4xl font-black text-amber-400 tracking-tight">
              {pts.toLocaleString("en-IN")}
            </span>
            <span className="text-sm font-bold text-gray-300">PTS</span>
          </div>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">
            {tier.name.toUpperCase()} TIER
          </span>
          <div className="text-xs text-emerald-400 font-medium mt-1">
            ≈ ৳ {Math.floor(pts / 10)} BDT Cash Value
          </div>
        </div>
      </div>

      <div className="py-4">
        <div className="flex justify-between text-xs font-semibold mb-1.5 text-gray-300">
          <span>
            Tier Progress: {pts.toLocaleString("en-IN")} / {tier.goal.toLocaleString("en-IN")} PTS
          </span>
          <span className="text-amber-400">{pct}% Complete</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-gray-700">
          <div
            className="bg-gradient-to-r from-amber-500 to-amber-300 h-1.5 rounded-full"
            style={{ width: `${pct}%` }}
          ></div>
        </div>
        <p className="text-[11px] text-gray-400 mt-2">
          {remaining > 0 ? (
            <>
              ⚡ Earn <span className="text-white font-bold">{remaining.toLocaleString("en-IN")} more points</span>{" "}
              to unlock <span className="text-amber-300 font-bold">{tier.nextName}</span>.
            </>
          ) : (
            <>⚡ You are at the top tier — enjoy your perks!</>
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          className="bg-brand hover:bg-brand-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition shadow-md"
          href="#ways-to-earn"
        >
          How to Earn More
        </a>
        <Link
          className="bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold px-4 py-2.5 rounded-lg transition border border-gray-700"
          href="/dashboard"
        >
          My Dashboard
        </Link>
      </div>
    </div>
  );
}
