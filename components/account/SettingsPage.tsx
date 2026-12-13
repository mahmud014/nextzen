"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession, logout } from "@/lib/auth";
import { getPoints, getProfile, saveProfile } from "@/lib/orders";
import { useLanguage } from "@/lib/language";
import { useCurrency } from "@/lib/currency";

const inputCls =
  "mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500";

export default function SettingsPage() {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const [session, setSession] = useState(getSession());
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [points, setPoints] = useState(0);
  const [joined, setJoined] = useState("");
  const [notice, setNotice] = useState("");
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [notif, setNotif] = useState({ sms: true, email: true, push: false, offers: true });
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const flash = (m: string) => {
    setNotice(m);
    setTimeout(() => setNotice(""), 4000);
  };

  useEffect(() => {
    const s = getSession();
    setSession(s);
    if (s) {
      setName(s.name);
      setPoints(getPoints(s.email));
      const prof = getProfile(s.email);
      if (prof) {
        if (prof.address) setAddress(prof.address);
        if (prof.city) setCity(prof.city);
        if (prof.phone) setPhone(prof.phone);
      }
    }
    try {
      const saved = window.localStorage.getItem("nextzen-notif-prefs");
      if (saved) setNotif(JSON.parse(saved));
    } catch {}
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.session) {
          setSession(d.session);
          setName(d.session.name);
          if (d.phone) setPhone(d.phone.replace(/^\+880/, "0"));
          if (d.address) setAddress(d.address);
          if (d.city) setCity(d.city);
          if (typeof d.points === "number") setPoints(d.points);
          if (d.createdAt) {
            setJoined(
              new Date(d.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" })
            );
          }
        }
      })
      .catch(() => {});
  }, []);

  const tier = points >= 3000 ? "Platinum Elite" : points >= 1000 ? "VIP Gold" : "Silver Member";
  const nextTierAt = points >= 3000 ? null : points >= 1000 ? 3000 : 1000;

  const saveProfileChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    saveProfile(session.email, { name, phone, address, city });
    const r = await fetch("/api/auth/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, address, city }),
    }).catch(() => null);
    flash(r && r.ok ? "Profile saved ✓" : "Profile saved on this device ✓");
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.next !== pw.confirm) {
      flash("New passwords do not match");
      return;
    }
    const r = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ current: pw.current, next: pw.next }),
    }).catch(() => null);
    const d = r ? await r.json().catch(() => ({})) : {};
    if (r && r.ok) {
      setPw({ current: "", next: "", confirm: "" });
      flash("Password changed ✓");
    } else {
      flash(d.error ?? "Password change failed");
    }
  };

  const toggleNotif = (key: keyof typeof notif) => {
    const next = { ...notif, [key]: !notif[key] };
    setNotif(next);
    window.localStorage.setItem("nextzen-notif-prefs", JSON.stringify(next));
  };

  if (!session) {
    return (
      <main className="max-w-[1320px] mx-auto w-full px-4 py-16 flex-1 text-center">
        <div className="text-6xl mb-4">⚙️</div>
        <h1 className="text-2xl font-black text-slate-900">Account Settings</h1>
        <p className="text-slate-500 mt-2">Login to manage your profile, security and preferences.</p>
        <div className="flex gap-3 justify-center mt-6">
          <Link href="/login" className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl">Login</Link>
          <Link href="/register" className="border border-slate-200 font-semibold px-6 py-3 rounded-xl hover:bg-slate-50">Register</Link>
        </div>
      </main>
    );
  }

  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "NZ";

  return (
    <main className="max-w-[1320px] mx-auto w-full px-4 py-6 flex-1">
      {logoutConfirm && (
        <div className="fixed inset-0 z-[60] bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
            <div className="text-4xl mb-3">👋</div>
            <h3 className="font-bold text-slate-900 text-lg">Log out?</h3>
            <p className="text-sm text-slate-500 mt-1">You will need your email and password to sign in again.</p>
            <div className="flex gap-3 mt-5">
              <button type="button" onClick={() => setLogoutConfirm(false)} className="flex-1 border border-slate-200 rounded-lg py-2.5 text-sm font-semibold hover:bg-slate-50">Cancel</button>
              <button type="button" onClick={() => { logout(); router.push("/login"); }} className="flex-1 bg-rose-500 hover:bg-rose-600 text-white rounded-lg py-2.5 text-sm font-semibold">Yes, log out</button>
            </div>
          </div>
        </div>
      )}

      <nav className="flex items-center gap-2 text-xs text-slate-400 mb-4">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span>›</span>
        <Link href="/dashboard" className="hover:text-brand-600">My Account</Link>
        <span>›</span>
        <span className="text-slate-700 font-semibold">Account Settings &amp; Preferences</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Account Settings &amp; Profile</h1>
      <p className="text-sm text-slate-500 mt-1">
        Manage your personal information, security credentials, notification channels and delivery address.
      </p>

      {notice && (
        <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold rounded-xl px-4 py-3">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6 items-start">
        <aside className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-brand-600 to-orange-400 text-white flex items-center justify-center text-2xl font-black">
              {initials}
            </div>
            <h2 className="font-bold text-slate-900 mt-3">{name}</h2>
            <p className="text-xs text-slate-400">{session.email}</p>
            <span className="inline-block mt-2 text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
              {tier}{joined ? ` • since ${joined}` : ""}
            </span>
            <div className="mt-4 bg-orange-50 rounded-xl p-4 text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">{tier}</span>
                <span className="font-black text-slate-900">{points.toLocaleString("en-IN")} pts</span>
              </div>
              {nextTierAt && (
                <>
                  <div className="h-2 bg-orange-100 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-600 to-orange-400 rounded-full" style={{ width: `${Math.min(100, (points / nextTierAt) * 100)}%` }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2">
                    You are {(nextTierAt - points).toLocaleString("en-IN")} points away from the next tier.
                  </p>
                </>
              )}
              <Link href="/techpoints" className="inline-block mt-3 text-xs font-bold text-brand-600 hover:text-brand-700">
                Explore TechPoints Store →
              </Link>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-2 text-sm">
            {[
              ["👤 Personal Information", "#personal"],
              ["🔐 Login & Security", "#security"],
              ["📍 Saved Address", "#address"],
              ["🔔 Notification Preferences", "#notifications"],
              ["🌐 Language & Currency", "#regional"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="block px-3 py-2.5 rounded-lg hover:bg-slate-50 font-medium text-slate-700">
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setLogoutConfirm(true)}
              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-rose-50 font-medium text-rose-600"
            >
              🚪 Log Out
            </button>
          </div>
        </aside>

        <div className="lg:col-span-2 space-y-5">
          <section id="personal" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">Personal Information</h3>
            <p className="text-xs text-slate-400 mt-0.5">Update your name and contact details.</p>
            <form onSubmit={saveProfileChanges} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Full name *</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Email address</label>
                <input value={session.email} disabled className={`${inputCls} bg-slate-50 text-slate-400`} />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Primary phone *</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="01XXXXXXXXX" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Country / Region</label>
                <input value="Bangladesh" disabled className={`${inputCls} bg-slate-50 text-slate-400`} />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg">
                  Save Profile Changes
                </button>
              </div>
            </form>
          </section>

          <section id="security" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">Login &amp; Security</h3>
            <p className="text-xs text-slate-400 mt-0.5">Change your account password.</p>
            <form onSubmit={changePassword} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Current password</label>
                <input type="password" required value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">New password (min 8)</label>
                <input type="password" required minLength={8} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Confirm new password</label>
                <input type="password" required minLength={8} value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} className={inputCls} />
              </div>
              <div className="sm:col-span-3">
                <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-6 py-2.5 rounded-lg">
                  Change Password
                </button>
              </div>
            </form>
          </section>

          <section id="address" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">Default Shipping Address</h3>
            <p className="text-xs text-slate-400 mt-0.5">Fast checkout will use this address by default.</p>
            <form onSubmit={saveProfileChanges} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="sm:col-span-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Address</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} placeholder="House, road, area" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">City</label>
                <input value={city} onChange={(e) => setCity(e.target.value)} className={inputCls} />
              </div>
              <div className="sm:col-span-3">
                <button type="submit" className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg">
                  Save Address
                </button>
              </div>
            </form>
          </section>

          <section id="notifications" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">Notification Preferences</h3>
            <div className="divide-y divide-slate-50 mt-2">
              {([
                ["sms", "SMS order updates", "Delivery status by SMS"],
                ["email", "Email receipts", "Order confirmation and invoices"],
                ["push", "Push notifications", "Flash deals and price drops"],
                ["offers", "Offers & vouchers", "Coupons and TechPoints rewards"],
              ] as [keyof typeof notif, string, string][]).map(([key, label, desc]) => (
                <div key={key} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{label}</div>
                    <div className="text-xs text-slate-400">{desc}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleNotif(key)}
                    className={`w-12 h-7 rounded-full p-1 transition ${notif[key] ? "bg-brand-500" : "bg-slate-200"}`}
                    aria-label={label}
                  >
                    <span className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${notif[key] ? "translate-x-5" : ""}`} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section id="regional" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">Language &amp; Currency</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Display language</label>
                <div className="flex border border-slate-200 rounded-lg overflow-hidden mt-1 text-sm font-bold">
                  <button type="button" onClick={() => setLang("en")} className={`flex-1 py-2.5 ${lang === "en" ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}>English</button>
                  <button type="button" onClick={() => setLang("bn")} className={`flex-1 py-2.5 ${lang === "bn" ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}>বাংলা</button>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Currency</label>
                <div className="flex border border-slate-200 rounded-lg overflow-hidden mt-1 text-sm font-bold">
                  <button type="button" onClick={() => setCurrency("BDT")} className={`flex-1 py-2.5 ${currency === "BDT" ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}>BDT (৳)</button>
                  <button type="button" onClick={() => setCurrency("USD")} className={`flex-1 py-2.5 ${currency === "USD" ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}>USD ($)</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
