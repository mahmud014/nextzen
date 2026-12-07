"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPoints, tierFor } from "@/lib/orders";
import { getSession } from "@/lib/auth";

export default function DashboardPoints() {
  const [points, setPoints] = useState<number | null>(null);

  useEffect(() => {
    const session = getSession();
    setPoints(session ? getPoints(session.email) : 0);
  }, []);

  const pts = points ?? 0;
  const tier = tierFor(pts);
  const pct = Math.min(100, Math.round((pts / tier.goal) * 1000) / 10);
  const remaining = Math.max(0, tier.goal - pts);
  const cashValue = Math.floor(pts / 10);

  return (
    <div
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5"
      data-purpose="loyalty-points-widget"
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-black">
            ★
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">NextZen TechPoints</h4>
            <span className="text-[11px] text-slate-500">Tier: {tier.name}</span>
          </div>
        </div>
        <span className="text-xl font-black text-amber-600">
          {points === null ? "…" : pts.toLocaleString("en-IN")}{" "}
          <span className="text-xs font-semibold text-slate-400">pts</span>
        </span>
      </div>

      <div className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
          <span>{tier.nextName} Tier Goal</span>
          <span className="text-slate-900 font-bold">
            {pts.toLocaleString("en-IN")} / {tier.goal.toLocaleString("en-IN")} pts
          </span>
        </div>
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-500 to-brand h-full rounded-full"
            style={{ width: `${pct}%` }}
          ></div>
        </div>
        <p className="text-[11px] text-slate-500 mt-2">
          {remaining > 0 ? (
            <>
              Earn <strong>{remaining.toLocaleString("en-IN")} more points</strong>{" "}
              to unlock the {tier.nextName} tier!
            </>
          ) : (
            <>You have reached the {tier.name} tier. Enjoy your perks!</>
          )}
        </p>
      </div>
      <div className="mt-4 flex gap-2">
        <Link
          href="/techpoints"
          className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition text-center shadow-sm"
        >
          Redeem (৳{cashValue} Off)
        </Link>
        <Link
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2.5 px-3 rounded-xl transition text-center"
          href="/techpoints"
        >
          Points History
        </Link>
      </div>
    </div>
  );
}
