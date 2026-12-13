"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PRODUCTS, PRODUCT_SKU } from "@/lib/products";
import { LOGO_HEADER } from "@/lib/logo-data";
import { getSession, logout } from "@/lib/auth";
import ThemeToggle from "@/components/ThemeToggle";
import type { Order } from "@/lib/orders";

interface Customer {
  name: string;
  email: string;
  phone: string;
  points: number;
  role: string;
  createdAt: string;
  address?: string;
  city?: string;
}

interface AdminProduct {
  slug: string; name: string; brand: string; category: string;
  price: number; oldPrice: number; rating: number; reviews: number;
  emoji: string; sku: string; stock: number; active: boolean; flash: boolean;
  description: string; features: string[];
}
interface AdminCoupon {
  code: string; type: "percent" | "fixed"; value: number;
  minSubtotal: number; active: boolean;
}

type View = "dashboard" | "products" | "orders" | "customers" | "inventory" | "analytics" | "coupons" | "settings";

const taka = (n: number) => `৳ ${n.toLocaleString("en-IN")}`;
const STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];
const statusColor: Record<string, string> = {
  Processing: "bg-amber-100 text-amber-800",
  Shipped: "bg-blue-100 text-blue-800",
  Delivered: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-rose-100 text-rose-800",
};

const STR: Record<string, { en: string; bn: string }> = {
  dashboard: { en: "Dashboard", bn: "ড্যাশবোর্ড" },
  products: { en: "Products", bn: "পণ্য" },
  orders: { en: "Orders", bn: "অর্ডার" },
  customers: { en: "Customers", bn: "গ্রাহক" },
  inventory: { en: "Inventory", bn: "মজুদ" },
  analytics: { en: "Analytics", bn: "বিশ্লেষণ" },
  coupons: { en: "Coupons", bn: "কুপন" },
  settings: { en: "Settings", bn: "সেটিংস" },
  revenue: { en: "Total Revenue", bn: "মোট আয়" },
  ordersReceived: { en: "Orders Received", bn: "মোট অর্ডার" },
  regCustomers: { en: "Registered Customers", bn: "নিবন্ধিত গ্রাহক" },
  pointsIssued: { en: "TechPoints Issued", bn: "দেওয়া TechPoints" },
  recentOrders: { en: "Recent Orders", bn: "সাম্প্রতিক অর্ডার" },
  viewAll: { en: "View All", bn: "সব দেখো" },
  topSelling: { en: "Top Selling Products", bn: "সবচেয়ে বেশি বিক্রিত পণ্য" },
  pending: { en: "pending fulfillment", bn: "টি অপেক্ষমাণ" },
  addProduct: { en: "Add Product", bn: "পণ্য যোগ করো" },
  liveStore: { en: "Live Store", bn: "লাইভ দোকান" },
  notifications: { en: "Notifications", bn: "নোটিফিকেশন" },
  searchPh: { en: "Search SKU, customer, or order #...", bn: "SKU, গ্রাহক বা অর্ডার # খুঁজুন..." },
  logoutQ: { en: "Log out of admin?", bn: "Admin থেকে logout করবে?" },
  logoutYes: { en: "Yes, log out", bn: "হ্যাঁ, logout করো" },
  cancel: { en: "Cancel", bn: "বাতিল" },
};

const NAV: { id: View; label: string; path: string }[] = [
  { id: "dashboard", label: "Dashboard", path: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" },
  { id: "products", label: "Products", path: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { id: "orders", label: "Orders", path: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { id: "customers", label: "Customers", path: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
  { id: "inventory", label: "Inventory", path: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" },
];

export default function AdminApp() {
  const router = useRouter();
  const [view, setView] = useState<View>("dashboard");
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<string>("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminProducts, setAdminProducts] = useState<AdminProduct[]>([]);
  const [coupons, setCoupons] = useState<AdminCoupon[]>([]);
  const [settingsForm, setSettingsForm] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [couponForm, setCouponForm] = useState({ code: "", type: "percent", value: "", minSubtotal: "0" });
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [chartTab, setChartTab] = useState<"revenue" | "volume" | "profit">("revenue");
  const [orderFilter, setOrderFilter] = useState("All");
  const [range, setRange] = useState<"7d" | "month" | "30d" | "all">("all");
  const t = (k: string) => STR[k]?.[lang] ?? k;
  useEffect(() => {
    const saved = window.localStorage.getItem("nextzen-admin-lang");
    if (saved === "bn" || saved === "en") setLang(saved);
  }, []);
  const switchLang = (l: "en" | "bn") => {
    setLang(l);
    window.localStorage.setItem("nextzen-admin-lang", l);
  };
  const session = typeof window !== "undefined" ? getSession() : null;

  useEffect(() => {
    fetch("/api/admin/overview")
      .then(async (r) => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.error ?? "Failed to load");
        setOrders(data.orders ?? []);
        setCustomers(data.customers ?? []);
      })
      .catch((e) => {
        setOrders([]);
        setError(e instanceof Error ? e.message : "Failed to load data");
      });
    fetch("/api/admin/products").then((r) => r.json()).then((d) => setAdminProducts(d.products ?? [])).catch(() => {});
    fetch("/api/admin/coupons").then((r) => r.json()).then((d) => setCoupons(d.coupons ?? [])).catch(() => {});
    fetch("/api/settings").then((r) => r.json()).then((d) => {
      if (d.settings) {
        setSettingsForm(Object.fromEntries(Object.entries(d.settings).map(([k, v]) => [k, String(v)])));
      }
    }).catch(() => {});
  }, []);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3500);
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const isNew = !adminProducts.some((x) => x.slug === editing.slug) || editing.slug === "";
    const payload = { ...editing, price: Number(editing.price), oldPrice: Number(editing.oldPrice), stock: Number(editing.stock) };
    const r = await fetch("/api/admin/products", {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { flashNotice(d.error ?? "Save failed"); return; }
    const list = await (await fetch("/api/admin/products")).json();
    setAdminProducts(list.products ?? []);
    setShowProductForm(false);
    setEditing(null);
    flashNotice(isNew ? "Product added — shop-e live hoye geche" : "Product updated — shop-e live");
  };

  const deleteProduct = async (slug: string, name: string) => {
    if (!window.confirm(`"${name}" delete korbe? Shop theke sore jabe.`)) return;
    await fetch("/api/admin/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    setAdminProducts((prev) => prev.filter((x) => x.slug !== slug));
    flashNotice("Product deleted");
  };

  const adjustStock = async (prod: AdminProduct, delta: number) => {
    const stock = Math.max(0, prod.stock + delta);
    setAdminProducts((prev) => prev.map((x) => (x.slug === prod.slug ? { ...x, stock } : x)));
    await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: prod.slug, stock }),
    });
  };

  const setStock = async (prod: AdminProduct, stock: number) => {
    setAdminProducts((prev) => prev.map((x) => (x.slug === prod.slug ? { ...x, stock } : x)));
    await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: prod.slug, stock }),
    });
    flashNotice(lang === "bn" ? "মজুদ আপডেট হয়েছে" : "Stock updated");
  };

  const toggleProduct = async (prod: AdminProduct) => {
    const next = { ...prod, active: !prod.active };
    setAdminProducts((prev) => prev.map((x) => (x.slug === prod.slug ? next : x)));
    await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: prod.slug, active: next.active }),
    });
  };

  const saveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: couponForm.code, type: couponForm.type,
        value: Number(couponForm.value), minSubtotal: Number(couponForm.minSubtotal || 0),
      }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { flashNotice(d.error ?? "Coupon save failed"); return; }
    setCoupons((prev) => [...prev, d.coupon]);
    setCouponForm({ code: "", type: "percent", value: "", minSubtotal: "0" });
    flashNotice("Coupon created — checkout-e kaj korbe");
  };

  const toggleCoupon = async (c: AdminCoupon) => {
    const next = { ...c, active: !c.active };
    setCoupons((prev) => prev.map((x) => (x.code === c.code ? next : x)));
    await fetch("/api/admin/coupons", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: c.code, active: next.active }),
    });
  };

  const deleteCoupon = async (code: string) => {
    if (!window.confirm(`Coupon ${code} delete korbe?`)) return;
    await fetch("/api/admin/coupons", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    setCoupons((prev) => prev.filter((x) => x.code !== code));
    flashNotice("Coupon deleted");
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Record<string, unknown> = { ...settingsForm };
    ["deliveryCharge", "freeDeliveryThreshold", "pointsPerTaka", "signupBonus"].forEach((k) => {
      if (payload[k] !== undefined) payload[k] = Number(payload[k]);
    });
    const r = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    flashNotice(r.ok ? "Settings saved — shop-e live" : "Settings save failed");
  };

  const rangeOrders = useMemo(() => {
    const list = orders ?? [];
    if (range === "all") return list;
    const now = new Date();
    const from = new Date(now);
    if (range === "7d") from.setDate(now.getDate() - 7);
    else if (range === "30d") from.setDate(now.getDate() - 30);
    else from.setDate(1);
    from.setHours(0, 0, 0, 0);
    return list.filter((o) => new Date(o.date) >= from);
  }, [orders, range]);

  const stats = useMemo(() => {
    const list = rangeOrders;
    const valid = list.filter((o) => o.status !== "Cancelled");
    return {
      revenue: valid.reduce((a, o) => a + o.total, 0),
      orders: list.length,
      pending: list.filter((o) => o.status === "Processing").length,
      customers: customers.length,
      points: customers.reduce((a, c) => a + c.points, 0),
    };
  }, [rangeOrders, customers]);

  const soldByName = useMemo(() => {
    const map = new Map<string, number>();
    (orders ?? [])
      .filter((o) => o.status !== "Cancelled")
      .forEach((o) => o.items.forEach((i) => map.set(i.name, (map.get(i.name) ?? 0) + i.qty)));
    return map;
  }, [orders]);

  const trend = useMemo(() => {
    const list = orders ?? [];
    const days = range === "7d" ? 7 : range === "30d" ? 30 : range === "month" ? new Date().getDate() : 0;
    if (!days) return null;
    const now = Date.now();
    const cur = list.filter((o) => o.status !== "Cancelled" && now - new Date(o.date).getTime() <= days * 864e5);
    const prev = list.filter((o) => {
      const t = now - new Date(o.date).getTime();
      return o.status !== "Cancelled" && t > days * 864e5 && t <= days * 2 * 864e5;
    });
    const pct = (a: number, b: number) => (b === 0 ? (a > 0 ? 100 : 0) : Math.round(((a - b) / b) * 1000) / 10);
    return {
      revenue: pct(cur.reduce((x, o) => x + o.total, 0), prev.reduce((x, o) => x + o.total, 0)),
      orders: pct(cur.length, prev.length),
    };
  }, [orders, range]);

  const topProducts = useMemo(
    () => [...soldByName.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5),
    [soldByName]
  );

  const q = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (q.length < 2) return { products: [] as AdminProduct[], orders: [] as NonNullable<typeof orders>, customers: [] as NonNullable<typeof customers> };
    return {
      products: adminProducts
        .filter((x) => x.name.toLowerCase().includes(q) || x.sku.toLowerCase().includes(q) || x.brand.toLowerCase().includes(q))
        .slice(0, 5),
      orders: (orders ?? [])
        .filter((o) => o.id.toLowerCase().includes(q) || o.name.toLowerCase().includes(q) || o.phone.includes(q))
        .slice(0, 5),
      customers: (customers ?? [])
        .filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || (c.phone ?? "").includes(q))
        .slice(0, 5),
    };
  }, [q, adminProducts, orders, customers]);
  const shownOrders = (orders ?? []).filter(
    (o) =>
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.name.toLowerCase().includes(q) ||
      o.phone.includes(q) ||
      o.email.toLowerCase().includes(q)
  );
  const shownCustomers = customers.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q)
  );
  const shownProducts = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      (PRODUCT_SKU[p.slug] ?? "").toLowerCase().includes(q)
  );

  const changeStatus = async (id: string, status: string) => {
    setOrders((prev) =>
      (prev ?? []).map((o) => (o.id === id ? { ...o, status } : o))
    );
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    }).catch(() => {});
  };

  const last7 = useMemo(() => {
    const days: { label: string; revenue: number; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const dayOrders = (orders ?? []).filter(
        (o) => o.date.slice(0, 10) === key && o.status !== "Cancelled"
      );
      days.push({
        label: d.toLocaleDateString("en-GB", { weekday: "short" }),
        revenue: dayOrders.reduce((a, o) => a + o.total, 0),
        count: dayOrders.length,
      });
    }
    return days;
  }, [orders]);
  const maxDay = Math.max(1, ...last7.map((d) => d.revenue));

  const kpi = (label: string, value: string, sub: string, bar: string) => (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs relative overflow-hidden">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
      <div className="mt-2 text-2xl font-black text-slate-900 tracking-tight">{value}</div>
      <p className="mt-1 text-xs text-slate-400">{sub}</p>
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${bar}`} />
    </div>
  );

  const orderTable = (list: Order[], withStatus: boolean) => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100">
            <th className="py-3 pr-3">Order</th>
            <th className="py-3 pr-3">Customer</th>
            <th className="py-3 pr-3">Items</th>
            <th className="py-3 pr-3">Payment</th>
            <th className="py-3 pr-3">Total</th>
            <th className="py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {list.map((o) => (
            <tr key={o.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3">
                <Link href="/order-tracking" className="font-bold text-slate-900 hover:text-brand">#{o.id}</Link>
                <div className="text-[11px] text-slate-400">
                  {new Date(o.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </div>
              </td>
              <td className="py-3 pr-3">
                <div className="font-semibold text-slate-800">{o.name}</div>
                <div className="text-[11px] text-slate-400">{o.phone} • {o.address}</div>
              </td>
              <td className="py-3 pr-3 text-slate-600">
                {o.items.reduce((a, i) => a + i.qty, 0)} item(s)
                <div className="text-[11px] text-slate-400 line-clamp-1">{o.items[0]?.name}</div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{o.payment}</td>
              <td className="py-3 pr-3 font-bold text-slate-900">{taka(o.total)}</td>
              <td className="py-3">
                {withStatus ? (
                  <select
                    value={o.status}
                    onChange={(e) => changeStatus(o.id, e.target.value)}
                    className={`text-[11px] font-bold px-2 py-1 rounded-full border-0 cursor-pointer ${statusColor[o.status] ?? "bg-slate-100 text-slate-700"}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${statusColor[o.status] ?? "bg-slate-100 text-slate-700"}`}>
                    {o.status}
                  </span>
                )}
              </td>
            </tr>
          ))}
          {list.length === 0 && (
            <tr>
              <td colSpan={6} className="py-10 text-center text-sm text-slate-400">
                {orders === null ? "Loading orders…" : "No orders yet."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden font-sans text-slate-800 antialiased">
      {logoutConfirm && (
        <div className="fixed inset-0 z-[60] bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
            <div className="text-4xl mb-3">👋</div>
            <h3 className="font-bold text-slate-900 text-lg">{t("logoutQ")}</h3>
            <p className="text-sm text-slate-500 mt-1">
              {lang === "bn" ? "আবার ঢুকতে admin email আর password লাগবে।" : "You will need the admin email and password to sign in again."}
            </p>
            <div className="flex gap-3 mt-5">
              <button
                type="button"
                onClick={() => setLogoutConfirm(false)}
                className="flex-1 border border-slate-200 rounded-lg py-2.5 text-sm font-semibold hover:bg-slate-50"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={() => { logout(); router.push("/login"); }}
                className="flex-1 bg-rose-500 hover:bg-rose-600 text-white rounded-lg py-2.5 text-sm font-semibold"
              >
                {t("logoutYes")}
              </button>
            </div>
          </div>
        </div>
      )}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/60 z-30 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-sidebar-bg flex flex-col shrink-0 border-r border-slate-800 text-slate-300 select-none z-40 transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center px-4 gap-3 border-b border-sidebar-border bg-slate-900/60">
          <Link href="/" className="bg-white nz-keep-light rounded-lg px-2.5 py-1.5 flex items-center shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_HEADER} alt="NextZen" className="h-8 w-auto" />
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-semibold text-slate-300 uppercase tracking-wider">Main Navigation</div>
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { setView(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm group transition-colors ${
                view === item.id
                  ? "bg-brand-500 text-white font-medium shadow-md shadow-brand-500/20"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/80"
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d={item.path} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <span className="flex-1 text-left">{t(item.id)}</span>
              {item.id === "products" && (
                <span className="text-xs bg-slate-800 text-slate-300 py-0.5 px-2 rounded-full border border-slate-700">{PRODUCTS.length}</span>
              )}
              {item.id === "orders" && stats.pending > 0 && (
                <span className="text-xs bg-emerald-500/20 text-emerald-400 font-semibold py-0.5 px-2 rounded-full border border-emerald-500/30">{stats.pending} new</span>
              )}
              {item.id === "customers" && (
                <span className="text-xs bg-slate-800 text-slate-300 py-0.5 px-2 rounded-full border border-slate-700">{stats.customers}</span>
              )}
            </button>
          ))}
          <div className="px-3 pt-4 pb-2 text-[10px] font-semibold text-slate-300 uppercase tracking-wider">Reports &amp; Config</div>
          <button
            type="button"
            onClick={() => { setView("analytics"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm group transition-colors ${
              view === "analytics"
                ? "bg-brand-500 text-white font-medium shadow-md shadow-brand-500/20"
                : "text-slate-300 hover:text-white hover:bg-slate-800/80"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span className="flex-1 text-left">{t("analytics")}</span>
          </button>
          <button type="button" onClick={() => { setView("coupons"); setSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${view === "coupons" ? "bg-brand-500 text-white font-medium shadow-md shadow-brand-500/20" : "text-slate-300 hover:text-white hover:bg-slate-800/80"}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span className="flex-1 text-left">{t("coupons")}</span>
          </button>
          <button type="button" onClick={() => { setView("settings"); setSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${view === "settings" ? "bg-brand-500 text-white font-medium shadow-md shadow-brand-500/20" : "text-slate-300 hover:text-white hover:bg-slate-800/80"}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span className="flex-1 text-left">{t("settings")}</span>
          </button>
        </nav>

        <div className="p-3 border-t border-sidebar-border bg-slate-900/80">
          <div className="flex items-center gap-3 p-2 rounded-lg">
            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center font-semibold text-white text-xs ring-2 ring-brand-500/50">
              {(session?.name ?? "Admin").slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{session?.name ?? "Store Admin"}</p>
              <p className="text-[11px] text-slate-300 truncate">{session?.email ?? "admin@nextzen.com.bd"}</p>
            </div>
            <button
              aria-label="Logout"
              title="Logout"
              className="text-slate-300 hover:text-rose-400 p-1 rounded"
              onClick={() => setLogoutConfirm(true)}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-1 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden shrink-0"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeWidth="2" />
              </svg>
            </button>
            <div className="min-w-0">
            <h1 className="text-xl font-bold text-slate-900">{t(view)}</h1>
            <div className="hidden sm:flex items-center gap-2 mt-0.5">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
              <span className="text-xs font-medium text-slate-500">
                {t("liveStore")}: <span className="text-slate-700 font-semibold">nextzen-omega.vercel.app</span>
              </span>
            </div>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="relative z-50 hidden md:block md:w-64 lg:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </span>
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") { setQuery(""); setSearchOpen(false); }
                  if (e.key === "Enter") {
                    if (searchResults.products.length) setView("products");
                    else if (searchResults.orders.length) setView("orders");
                    else if (searchResults.customers.length) setView("customers");
                  }
                }}
                className="relative z-[60] w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                placeholder={t("searchPh")}
                type="text"
              />
            
              {searchOpen && q.length >= 2 && (
                <>
                <button type="button" aria-label="Close" onClick={() => setSearchOpen(false)} className="fixed inset-0 z-40 cursor-default" />
                <div className="absolute right-0 mt-2 w-[340px] max-w-[90vw] bg-white rounded-xl shadow-2xl border border-slate-100 z-50 overflow-hidden text-left max-h-[70vh] overflow-y-auto">
                  {searchResults.products.length > 0 && (
                    <div className="py-2">
                      <p className="px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("products")}</p>
                      {searchResults.products.map((x) => (
                        <button key={x.slug} type="button" onClick={() => { setView("products"); setSearchOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 text-left">
                          <span className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">{x.emoji}</span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-slate-800 truncate">{x.name}</span>
                            <span className="block text-[11px] text-slate-400">{x.sku} • {taka(x.price)} • stock {x.stock}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.orders.length > 0 && (
                    <div className="py-2 border-t border-slate-50">
                      <p className="px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("orders")}</p>
                      {searchResults.orders.map((o) => (
                        <button key={o.id} type="button" onClick={() => { setView("orders"); setSearchOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 text-left">
                          <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">🧾</span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-slate-800 truncate">{o.id} • {o.name}</span>
                            <span className="block text-[11px] text-slate-400">{o.status} • {taka(o.total)}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.customers.length > 0 && (
                    <div className="py-2 border-t border-slate-50">
                      <p className="px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("customers")}</p>
                      {searchResults.customers.map((c) => (
                        <button key={c.email} type="button" onClick={() => { setView("customers"); setSearchOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 text-left">
                          <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-orange-400 text-white flex items-center justify-center text-xs font-bold shrink-0">
                            {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-slate-800 truncate">{c.name}</span>
                            <span className="block text-[11px] text-slate-400 truncate">{c.email}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.products.length === 0 && searchResults.orders.length === 0 && searchResults.customers.length === 0 && (
                    <p className="px-4 py-5 text-sm text-slate-400 text-center">
                      {lang === "bn" ? `“${query}” দিয়ে কিছু পাওয়া যায়নি` : `No results for “${query}”`}
                    </p>
                  )}
                </div>
                </>
              )}
            </div>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value as typeof range)}
              className="hidden sm:block text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
            >
              <option value="7d">{lang === "bn" ? "শেষ ৭ দিন" : "Last 7 Days"}</option>
              <option value="month">{lang === "bn" ? "এই মাস" : "This Month"}</option>
              <option value="30d">{lang === "bn" ? "শেষ ৩০ দিন" : "Last 30 Days"}</option>
              <option value="all">{lang === "bn" ? "সব সময়" : "All Time"}</option>
            </select>
            <ThemeToggle />
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden text-xs font-bold">
              <button type="button" onClick={() => switchLang("en")} className={`px-2.5 py-2 ${lang === "en" ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}>EN</button>
              <button type="button" onClick={() => switchLang("bn")} className={`px-2.5 py-2 ${lang === "bn" ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}>বাংলা</button>
            </div>
            <Link href="/" target="_blank" className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
              <span>{t("liveStore")}</span>
            </Link>
            <div className="relative">
            <button
              type="button"
              title="Notifications"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              {stats.pending > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-0.5 bg-brand-500 text-white text-[9px] font-bold rounded-full ring-2 ring-white flex items-center justify-center">
                  {stats.pending}
                </span>
              )}
            </button>
            {notifOpen && (
              <>
              <button type="button" aria-label="Close" onClick={() => setNotifOpen(false)} className="fixed inset-0 z-40 cursor-default" />
              <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">{t("notifications")}</span>
                  {stats.pending > 0 && (
                    <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      {stats.pending} pending order{stats.pending > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                  {(orders ?? []).slice(0, 5).map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => { setView("orders"); setNotifOpen(false); }}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 transition"
                    >
                      <div className="text-xs font-bold text-slate-900">
                        🛒 New order #{o.id} — {taka(o.total)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {o.name} • {o.payment} • {o.status}
                      </div>
                    </button>
                  ))}
                  {customers.slice(0, 3).map((c) => (
                    <button
                      key={c.email}
                      type="button"
                      onClick={() => { setView("customers"); setNotifOpen(false); }}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 transition"
                    >
                      <div className="text-xs font-bold text-slate-900">
                        👤 New customer: {c.name}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{c.email}</div>
                    </button>
                  ))}
                  {(orders ?? []).length === 0 && customers.length === 0 && (
                    <p className="px-4 py-6 text-center text-xs text-slate-400">No notifications yet.</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => { setView("orders"); setNotifOpen(false); }}
                  className="w-full px-4 py-2.5 text-xs font-semibold text-brand-600 hover:bg-orange-50 border-t border-slate-100 transition"
                >
                  View all orders
                </button>
              </div>
              </>
            )}
            </div>
            <button
              type="button"
              onClick={() => {
                setView("products");
                setEditing({ slug: "", name: "", brand: "", category: "Accessories", price: 0, oldPrice: 0, rating: 4.5, reviews: 0, emoji: "📦", sku: "", stock: 50, active: true, flash: false, description: "", features: [] });
                setShowProductForm(true);
              }}
              className="flex items-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white font-medium text-xs px-3.5 py-2 rounded-lg shadow-sm shadow-brand-500/30 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <span className="hidden sm:inline">{t("addProduct")}</span>
            </button>
          </div>
        </header>
        <div className="md:hidden bg-white border-b border-slate-100 px-4 py-2.5 relative z-50">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">🔍</span>
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(e) => { if (e.key === "Escape") { setQuery(""); setSearchOpen(false); } }}
              className="relative z-[60] w-full text-sm bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
              placeholder={t("searchPh")}
              type="text"
            />
            {searchOpen && q.length >= 2 && (
              <>
                <button type="button" aria-label="Close" onClick={() => setSearchOpen(false)} className="fixed inset-0 z-40 cursor-default" />
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-100 z-50 overflow-hidden max-h-[65vh] overflow-y-auto">
                  {searchResults.products.map((x) => (
                    <button key={x.slug} type="button" onClick={() => { setView("products"); setSearchOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-left">
                      <span className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">{x.emoji}</span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-800 truncate">{x.name}</span>
                        <span className="block text-[11px] text-slate-400">{x.sku} • {taka(x.price)} • stock {x.stock}</span>
                      </span>
                    </button>
                  ))}
                  {searchResults.orders.map((o) => (
                    <button key={o.id} type="button" onClick={() => { setView("orders"); setSearchOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-left border-t border-slate-50">
                      <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">🧾</span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-800 truncate">{o.id} • {o.name}</span>
                        <span className="block text-[11px] text-slate-400">{o.status} • {taka(o.total)}</span>
                      </span>
                    </button>
                  ))}
                  {searchResults.customers.map((c) => (
                    <button key={c.email} type="button" onClick={() => { setView("customers"); setSearchOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-left border-t border-slate-50">
                      <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-orange-400 text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-800 truncate">{c.name}</span>
                        <span className="block text-[11px] text-slate-400 truncate">{c.email}</span>
                      </span>
                    </button>
                  ))}
                  {searchResults.products.length === 0 && searchResults.orders.length === 0 && searchResults.customers.length === 0 && (
                    <p className="px-4 py-5 text-sm text-slate-400 text-center">
                      {lang === "bn" ? `“${query}” দিয়ে কিছু পাওয়া যায়নি` : `No results for “${query}”`}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5 sm:space-y-6 bg-slate-50/60">
          {notice && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold rounded-xl px-4 py-3">
              {notice}
            </div>
          )}
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3">
              Data load failed: {error}
            </div>
          )}

          {view === "dashboard" && (
            <>
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpi(t("revenue"), taka(stats.revenue), trend ? `${trend.revenue >= 0 ? "▲" : "▼"} ${Math.abs(trend.revenue)}% ${lang === "bn" ? "আগের সময়ের তুলনায়" : "vs previous period"}` : (lang === "bn" ? "বাতিল ছাড়া সব অর্ডার" : "All non-cancelled orders"), "bg-gradient-to-r from-brand-500 to-amber-500")}
                {kpi(t("ordersReceived"), String(stats.orders), `${stats.pending} ${t("pending")}${trend ? ` • ${trend.orders >= 0 ? "▲" : "▼"} ${Math.abs(trend.orders)}%` : ""}`, "bg-blue-500")}
                {kpi(t("regCustomers"), String(stats.customers), lang === "bn" ? "ডাটাবেসের অ্যাকাউন্ট" : "Accounts in database", "bg-emerald-500")}
                {kpi(
                  lang === "bn" ? "সক্রিয় পণ্য (SKU)" : "Active SKUs",
                  String(adminProducts.filter((x) => x.active).length || PRODUCTS.length),
                  `${adminProducts.filter((x) => x.stock <= 12).length} ${lang === "bn" ? "টা low stock" : "low in stock"}`,
                  "bg-purple-500"
                )}
              </section>
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-slate-900">{lang === "bn" ? "বিক্রির চিত্র" : "Sales Overview"}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {lang === "bn" ? "প্রতিদিনের আয় আর অর্ডারের ধারা" : "Daily gross revenue and order frequency trajectory"}
                      </p>
                    </div>
                    <select
              value={range}
              onChange={(e) => setRange(e.target.value as typeof range)}
              className="hidden sm:block text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
            >
              <option value="7d">{lang === "bn" ? "শেষ ৭ দিন" : "Last 7 Days"}</option>
              <option value="month">{lang === "bn" ? "এই মাস" : "This Month"}</option>
              <option value="30d">{lang === "bn" ? "শেষ ৩০ দিন" : "Last 30 Days"}</option>
              <option value="all">{lang === "bn" ? "সব সময়" : "All Time"}</option>
            </select>
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden text-xs font-bold">
                      {(["revenue", "volume", "profit"] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setChartTab(tab)}
                          className={`px-3 py-1.5 capitalize ${chartTab === tab ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-slate-50"}`}
                        >
                          {tab === "revenue" ? (lang === "bn" ? "আয়" : "Revenue") : tab === "volume" ? (lang === "bn" ? "অর্ডার" : "Volume") : (lang === "bn" ? "লাভ" : "Profit")}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 my-4">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-[11px] text-slate-400">{lang === "bn" ? "গড় দৈনিক আয়" : "Avg. Daily Revenue"}</div>
                      <div className="font-black text-slate-900">{taka(Math.round(last7.reduce((a, d) => a + d.revenue, 0) / 7))}</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-[11px] text-slate-400">{lang === "bn" ? "সেরা দিন" : "Peak Day"}</div>
                      <div className="font-black text-slate-900">{taka(Math.max(0, ...last7.map((d) => d.revenue)))}</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-[11px] text-slate-400">{lang === "bn" ? "অর্ডার/গ্রাহক" : "Orders / Customer"}</div>
                      <div className="font-black text-slate-900">
                        {stats.customers ? (stats.orders / stats.customers).toFixed(2) : "0"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-end gap-3 h-36">
                    {last7.map((d, i) => {
                      const val = chartTab === "revenue" ? d.revenue : chartTab === "volume" ? d.count : Math.round(d.revenue * 0.8);
                      const max = Math.max(1, ...last7.map((x) => (chartTab === "revenue" ? x.revenue : chartTab === "volume" ? x.count : x.revenue * 0.8)));
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                          <span className="text-[11px] font-bold text-slate-700">
                            {val ? (chartTab === "volume" ? val : taka(val)) : ""}
                          </span>
                          <div
                            className="w-full max-w-14 rounded-t-lg bg-gradient-to-t from-brand-600 to-orange-400"
                            style={{ height: `${Math.max(4, (val / max) * 95)}px` }}
                          />
                          <span className="text-[11px] text-slate-400">{d.label}</span>
                        </div>
                      );
                    })}
                  </div>
                  {chartTab === "profit" && (
                    <p className="text-[11px] text-slate-400 mt-2">
                      {lang === "bn" ? "লাভ আনুমানিক — আয়ের ৮০% ধরে হিসাব" : "Profit is an estimate at 80% of revenue"}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                    <div className="flex items-center justify-between pb-2">
                      <h3 className="font-bold text-slate-900">{t("topSelling")}</h3>
                      <button type="button" onClick={() => setView("products")} className="text-xs font-medium text-brand-600 hover:text-brand-700">
                        {t("viewAll")}
                      </button>
                    </div>
                    {topProducts.length === 0 ? (
                      <p className="text-sm text-slate-400 py-3">{lang === "bn" ? "এখনো বিক্রি হয়নি" : "No sales yet"}</p>
                    ) : (
                      <ul className="divide-y divide-slate-50">
                        {topProducts.slice(0, 4).map(([name, qty]) => {
                          const prod = adminProducts.find((x) => x.name === name);
                          return (
                            <li key={name} className="py-2.5 flex items-center gap-3">
                              <span className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-lg shrink-0">{prod?.emoji ?? "📦"}</span>
                              <span className="flex-1 min-w-0">
                                <span className="block text-sm font-semibold text-slate-800 line-clamp-1">{name}</span>
                                <span className="block text-[11px] text-slate-400">
                                  {prod ? `${taka(prod.price)} avg • ` : ""}{qty} {lang === "bn" ? "টা বিক্রি" : "sold"}
                                </span>
                              </span>
                              <span className="font-bold text-slate-900 text-sm">{prod ? taka(prod.price * qty) : ""}</span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                    <div className="flex items-center justify-between pb-2">
                      <h3 className="font-bold text-slate-900">{lang === "bn" ? "Low Stock সতর্কতা" : "Low Stock Alert"}</h3>
                      <button type="button" onClick={() => setView("inventory")} className="text-xs font-medium text-brand-600 hover:text-brand-700">
                        {lang === "bn" ? "মজুদ দেখো" : "View inventory"}
                      </button>
                    </div>
                    {adminProducts.filter((x) => x.stock <= 12).length === 0 ? (
                      <p className="text-sm text-slate-400 py-3">{lang === "bn" ? "সব পণ্যে যথেষ্ট মজুদ আছে ✅" : "All products well stocked ✅"}</p>
                    ) : (
                      <ul className="divide-y divide-slate-50">
                        {adminProducts.filter((x) => x.stock <= 12).slice(0, 4).map((x) => (
                          <li key={x.slug} className="py-2.5 flex items-center justify-between text-sm">
                            <span className="text-slate-700 line-clamp-1">{x.emoji} {x.name}</span>
                            <span className={`font-bold shrink-0 ${x.stock === 0 ? "text-rose-600" : x.stock <= 5 ? "text-rose-500" : "text-amber-600"}`}>
                              {x.stock === 0 ? (lang === "bn" ? "শেষ" : "Out of stock") : `${x.stock} ${lang === "bn" ? "টা বাকি" : "left"}`}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
              <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900">{t("recentOrders")}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {lang === "bn" ? "সারা বাংলাদেশ থেকে আসা অর্ডার" : "Real-time incoming customer transactions across Bangladesh"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const rows = [["Order ID", "Customer", "Phone", "Status", "Date", "Payment", "Total"],
                          ...(orders ?? []).map((o) => [o.id, o.name, o.phone, o.status, o.date, o.payment, String(o.total)])];
                        const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
                        const a = document.createElement("a");
                        a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
                        a.download = "nextzen-orders.csv";
                        a.click();
                        URL.revokeObjectURL(a.href);
                      }}
                      className="text-xs font-semibold border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-50"
                    >
                      Export CSV
                    </button>
                    <button type="button" onClick={() => setView("orders")} className="text-xs font-medium text-brand-600 hover:text-brand-700">
                      {t("viewAll")}
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pb-3">
                  {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setOrderFilter(f)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full ${orderFilter === f ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                    >
                      {f} ({f === "All" ? rangeOrders.length : rangeOrders.filter((o) => o.status === f).length})
                    </button>
                  ))}
                </div>
                {orderTable(
                  rangeOrders.filter((o) => orderFilter === "All" || o.status === orderFilter).slice(0, 5),
                  false
                )}
              </section>
            </>
          )}

          {view === "orders" && (
            <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
              <h3 className="font-bold text-slate-900 pb-1">All Orders ({shownOrders.length})</h3>
              <p className="text-xs text-slate-400 pb-3">Status বদলালে customer-এর tracking page-এও বদলে যাবে।</p>
              {orderTable(shownOrders, true)}
            </section>
          )}

          {view === "customers" && (() => {
            const enriched = shownCustomers.map((c) => {
              const mine = (orders ?? []).filter((o) => o.email === c.email);
              const spent = mine.filter((o) => o.status !== "Cancelled").reduce((a, o) => a + o.total, 0);
              return { ...c, mine, spent, lastOrder: mine[0]?.date ?? "" };
            }).sort((a, b) => b.spent - a.spent);
            const active = enriched.find((c) => c.email === selectedCustomer) ?? enriched[0];
            const totalSpent = enriched.reduce((a, c) => a + c.spent, 0);
            const buyers = enriched.filter((c) => c.mine.length > 0).length;
            const repeat = enriched.filter((c) => c.mine.length > 1).length;
            const tierOf = (pts: number) => (pts >= 3000 ? "Platinum Elite" : pts >= 1000 ? "VIP Gold" : "Silver Member");
            return (
            <section className="space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {kpi(lang === "bn" ? "মোট গ্রাহক" : "Total Customers", String(enriched.length), lang === "bn" ? "রেজিস্টার্ড অ্যাকাউন্ট" : "registered accounts", "bg-blue-500")}
                {kpi(lang === "bn" ? "ক্রেতা" : "Buyers", String(buyers), lang === "bn" ? "অন্তত ১টা অর্ডার করেছে" : "placed at least 1 order", "bg-emerald-500")}
                {kpi(lang === "bn" ? "Repeat ক্রেতা" : "Repeat Buyers", String(repeat), lang === "bn" ? "১ বারের বেশি অর্ডার" : "ordered more than once", "bg-violet-500")}
                {kpi(lang === "bn" ? "গ্রাহকদের মোট কেনাকাটা" : "Customer Lifetime Value", taka(totalSpent), lang === "bn" ? "সব গ্রাহক মিলিয়ে" : "across all customers", "bg-gradient-to-r from-brand-500 to-amber-500")}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
                  <h3 className="font-bold text-slate-900 px-5 pt-4 pb-2">
                    {lang === "bn" ? "গ্রাহক" : "Customers"} ({enriched.length})
                  </h3>
                  <div className="divide-y divide-slate-50 max-h-[640px] overflow-y-auto">
                    {enriched.map((c) => (
                      <button
                        key={c.email}
                        type="button"
                        onClick={() => setSelectedCustomer(c.email)}
                        className={`w-full flex items-center gap-3 px-5 py-3.5 text-left transition ${active?.email === c.email ? "bg-orange-50" : "hover:bg-slate-50"}`}
                      >
                        <span className="w-11 h-11 rounded-full bg-gradient-to-tr from-brand-600 to-orange-400 text-white flex items-center justify-center font-bold shrink-0">
                          {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-slate-800 truncate">{c.name}</span>
                          <span className="block text-[11px] text-slate-400 truncate">{c.email}</span>
                          <span className="block text-[11px] text-slate-400">
                            {c.mine.length} {lang === "bn" ? "অর্ডার" : "orders"} • {taka(c.spent)}
                          </span>
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full shrink-0 ${c.points >= 1000 ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                          {tierOf(c.points)}
                        </span>
                      </button>
                    ))}
                    {enriched.length === 0 && (
                      <p className="px-5 py-10 text-center text-sm text-slate-400">
                        {lang === "bn" ? "কোনো গ্রাহক পাওয়া যায়নি" : "No customers found"}
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-3 space-y-4">
                  {active ? (
                    <>
                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-600 to-orange-400 text-white flex items-center justify-center text-xl font-black shrink-0">
                            {active.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-lg font-black text-slate-900">{active.name}</h3>
                            <p className="text-xs text-slate-400">{active.email}</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-1 rounded-full">{tierOf(active.points)}</span>
                              <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                                {active.points.toLocaleString("en-IN")} TechPoints
                              </span>
                              {active.mine.length > 1 && (
                                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">Repeat buyer</span>
                              )}
                              {active.mine.length === 0 && (
                                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                                  {lang === "bn" ? "এখনো অর্ডার করেনি" : "No orders yet"}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {active.phone && (
                              <a href={`tel:${active.phone}`} className="text-xs font-bold border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50">📞 {lang === "bn" ? "কল" : "Call"}</a>
                            )}
                            <a href={`mailto:${active.email}`} className="text-xs font-bold border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50">✉️ Email</a>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                          {[
                            [lang === "bn" ? "মোট অর্ডার" : "Total Orders", String(active.mine.length)],
                            [lang === "bn" ? "মোট কেনাকাটা" : "Lifetime Spend", taka(active.spent)],
                            [lang === "bn" ? "গড় অর্ডার" : "Avg. Order", active.mine.length ? taka(Math.round(active.spent / active.mine.length)) : "—"],
                            [lang === "bn" ? "TechPoints" : "TechPoints", active.points.toLocaleString("en-IN")],
                          ].map(([label, value]) => (
                            <div key={label} className="bg-slate-50 rounded-xl p-3 text-center">
                              <div className="font-black text-slate-900">{value}</div>
                              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">{label}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                        <h4 className="font-bold text-slate-900 pb-3">{lang === "bn" ? "যোগাযোগের তথ্য" : "Contact Information"}</h4>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                          {[
                            ["📧 Email", active.email],
                            ["📱 Phone", active.phone || "—"],
                            ["📍 Address", active.address ? `${active.address}${active.city ? `, ${active.city}` : ""}` : (active.city || "—")],
                            ["🗓️ " + (lang === "bn" ? "যোগ দিয়েছে" : "Joined"), active.createdAt ? new Date(active.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"],
                            ["🛒 " + (lang === "bn" ? "শেষ অর্ডার" : "Last Order"), active.lastOrder ? new Date(active.lastOrder).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"],
                            ["🏆 Tier", tierOf(active.points)],
                          ].map(([label, value]) => (
                            <div key={label} className="flex justify-between gap-4 border-b border-slate-50 pb-2">
                              <dt className="text-slate-400 font-medium shrink-0">{label}</dt>
                              <dd className="font-semibold text-slate-800 text-right break-all">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                        <h4 className="font-bold text-slate-900 pb-1">{lang === "bn" ? "অর্ডারের ইতিহাস" : "Order History"}</h4>
                        {active.mine.length === 0 ? (
                          <p className="text-sm text-slate-400 py-4">{lang === "bn" ? "এই গ্রাহক এখনো কোনো অর্ডার করেনি।" : "This customer has not ordered yet."}</p>
                        ) : (
                          <div className="divide-y divide-slate-50">
                            {active.mine.map((o) => (
                              <div key={o.id} className="py-3 flex flex-wrap items-center gap-3">
                                <span className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">🧾</span>
                                <div className="min-w-0 flex-1">
                                  <div className="text-sm font-bold text-slate-800">{o.id}</div>
                                  <div className="text-[11px] text-slate-400">
                                    {new Date(o.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} • {o.items.reduce((a, i) => a + i.qty, 0)} items • {o.payment}
                                    {o.coupon ? ` • 🎟️ ${o.coupon}` : ""}
                                  </div>
                                  <div className="text-[11px] text-slate-400 truncate">
                                    {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <div className="font-black text-slate-900">{taka(o.total)}</div>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    o.status === "Delivered" ? "bg-emerald-100 text-emerald-800" :
                                    o.status === "Cancelled" ? "bg-rose-100 text-rose-800" :
                                    o.status === "Shipped" ? "bg-blue-100 text-blue-800" :
                                    "bg-amber-100 text-amber-800"}`}>{o.status}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-10 text-center text-sm text-slate-400">
                      {lang === "bn" ? "বাম থেকে একজন গ্রাহক বেছে নাও" : "Select a customer"}
                    </div>
                  )}
                </div>
              </div>
            </section>
            );
          })()}
          {view === "products" && (
            <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <h3 className="font-bold text-slate-900">
                  {`${t("products")} (${adminProducts.length})`}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditing({ slug: "", name: "", brand: "", category: "Accessories", price: 0, oldPrice: 0, rating: 4.5, reviews: 0, emoji: "📦", sku: "", stock: 50, active: true, flash: false, description: "", features: [] });
                    setShowProductForm(true);
                  }}
                  className="bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition"
                >
                  + Add Product
                </button>
              </div>

              {showProductForm && editing && (
                <form onSubmit={saveProduct} className="border border-orange-200 bg-orange-50/50 rounded-xl p-4 mb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Product name *</label>
                    <input required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" placeholder="e.g. UGREEN 100W GaN Charger" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Emoji</label>
                    <input value={editing.emoji} onChange={(e) => setEditing({ ...editing, emoji: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Brand</label>
                    <input value={editing.brand} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" placeholder="UGREEN" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Category</label>
                    <input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" placeholder="Chargers" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">SKU</label>
                    <input value={editing.sku} onChange={(e) => setEditing({ ...editing, sku: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Price (৳) *</label>
                    <input required type="number" min="1" value={editing.price || ""} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Old price (৳)</label>
                    <input type="number" min="0" value={editing.oldPrice || ""} onChange={(e) => setEditing({ ...editing, oldPrice: Number(e.target.value) })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Stock</label>
                    <input type="number" min="0" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value) })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Description</label>
                    <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={2} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                  </div>
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input type="checkbox" checked={editing.flash} onChange={(e) => setEditing({ ...editing, flash: e.target.checked })} />
                    Flash Sale-e dekhao
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} />
                    Shop-e live (active)
                  </label>
                  <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
                    <button type="submit" className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition">
                      {editing.slug ? "Save changes" : "Add product"}
                    </button>
                    <button type="button" onClick={() => { setShowProductForm(false); setEditing(null); }} className="text-sm font-semibold px-5 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition">
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100">
                      <th className="py-3 pr-3">Product</th>
                      <th className="py-3 pr-3">SKU</th>
                      <th className="py-3 pr-3">Price</th>
                      <th className="py-3 pr-3">Stock</th>
                      <th className="py-3 pr-3">Sold</th>
                      <th className="py-3 pr-3">Live</th>
                      <th className="py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {adminProducts
                      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
                      .map((p) => (
                      <tr key={p.slug} className={`hover:bg-slate-50/60 ${p.active ? "" : "opacity-50"}`}>
                        <td className="py-3 pr-3">
                          <Link href={`/product/${p.slug}`} className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-xl shrink-0">{p.emoji}</span>
                            <span>
                              <span className="block font-semibold text-slate-800 line-clamp-1">{p.name}</span>
                              <span className="block text-[11px] text-slate-400">{p.brand} • {p.category}</span>
                            </span>
                          </Link>
                        </td>
                        <td className="py-3 pr-3 text-slate-600">{p.sku || "—"}</td>
                        <td className="py-3 pr-3 font-bold text-slate-900">{taka(p.price)}</td>
                        <td className="py-3 pr-3">
                          <span className={p.stock <= 5 ? "font-bold text-rose-600" : "text-slate-600"}>{p.stock}</span>
                        </td>
                        <td className="py-3 pr-3 font-bold text-slate-900">{soldByName.get(p.name) ?? 0}</td>
                        <td className="py-3 pr-3">
                          <button
                            type="button"
                            onClick={() => toggleProduct(p)}
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${p.active ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"}`}
                          >
                            {p.active ? "Live" : "Hidden"}
                          </button>
                        </td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => { setEditing(p); setShowProductForm(true); }}
                              className="text-xs font-semibold text-brand-600 hover:text-brand-700 border border-orange-200 rounded-lg px-3 py-1.5"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.slug, p.name)}
                              className="text-xs font-semibold text-rose-600 hover:text-rose-700 border border-rose-200 rounded-lg px-3 py-1.5"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {adminProducts.length === 0 && (
                      <tr><td colSpan={7} className="py-10 text-center text-sm text-slate-400">Loading products…</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {view === "inventory" && (
            <section className="space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {kpi(lang === "bn" ? "মোট মজুদ" : "Total Stock",
                  String(adminProducts.reduce((a, x) => a + x.stock, 0)),
                  lang === "bn" ? "সব পণ্যের unit" : "units across all products", "bg-blue-500")}
                {kpi(lang === "bn" ? "মজুদের মূল্য" : "Stock Value",
                  taka(adminProducts.reduce((a, x) => a + x.stock * x.price, 0)),
                  lang === "bn" ? "বিক্রয়মূল্যে" : "at selling price", "bg-gradient-to-r from-brand-500 to-amber-500")}
                {kpi(lang === "bn" ? "Low Stock" : "Low Stock",
                  String(adminProducts.filter((x) => x.stock > 0 && x.stock <= 12).length),
                  lang === "bn" ? "১২ বা তার কম বাকি" : "12 or fewer left", "bg-amber-500")}
                {kpi(lang === "bn" ? "মজুদ শেষ" : "Out of Stock",
                  String(adminProducts.filter((x) => x.stock === 0).length),
                  lang === "bn" ? "এখনই restock দরকার" : "needs restock now", "bg-rose-500")}
              </div>

              <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                <h3 className="font-bold text-slate-900 pb-1">{t("inventory")}</h3>
                <p className="text-xs text-slate-400 pb-4">
                  {lang === "bn"
                    ? "এখানে শুধু মজুদ (stock) সামলানো হয় — + / − দিয়ে বাড়াও-কমাও, বা সরাসরি সংখ্যা বসাও। পণ্যের নাম/দাম বদলাতে Products-এ যাও।"
                    : "Stock only here — use + / − or type a number. Name/price changes live in Products."}
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100">
                        <th className="py-3 pr-3">Product</th>
                        <th className="py-3 pr-3">SKU</th>
                        <th className="py-3 pr-3">{lang === "bn" ? "অবস্থা" : "Status"}</th>
                        <th className="py-3 pr-3">{lang === "bn" ? "বিক্রি" : "Sold"}</th>
                        <th className="py-3">{lang === "bn" ? "মজুদ" : "Stock"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[...adminProducts]
                        .filter((x) => !q || x.name.toLowerCase().includes(q) || x.sku.toLowerCase().includes(q))
                        .sort((a, b) => a.stock - b.stock)
                        .map((x) => (
                        <tr key={x.slug} className="hover:bg-slate-50/60">
                          <td className="py-3 pr-3">
                            <span className="flex items-center gap-3">
                              <span className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-xl shrink-0">{x.emoji}</span>
                              <span>
                                <span className="block font-semibold text-slate-800 line-clamp-1">{x.name}</span>
                                <span className="block text-[11px] text-slate-400">{x.brand} • {taka(x.price)}</span>
                              </span>
                            </span>
                          </td>
                          <td className="py-3 pr-3 text-slate-600">{x.sku || "—"}</td>
                          <td className="py-3 pr-3">
                            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                              x.stock === 0 ? "bg-rose-100 text-rose-800" :
                              x.stock <= 5 ? "bg-rose-50 text-rose-600" :
                              x.stock <= 12 ? "bg-amber-100 text-amber-800" :
                              "bg-emerald-100 text-emerald-800"}`}>
                              {x.stock === 0 ? (lang === "bn" ? "শেষ" : "Out of stock") :
                               x.stock <= 12 ? (lang === "bn" ? "কম আছে" : "Low stock") :
                               (lang === "bn" ? "যথেষ্ট আছে" : "In stock")}
                            </span>
                          </td>
                          <td className="py-3 pr-3 font-bold text-slate-900">{soldByName.get(x.name) ?? 0}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-1.5">
                              <button type="button" onClick={() => adjustStock(x, -1)} className="w-8 h-8 rounded-lg border border-slate-200 font-bold hover:bg-slate-50">−</button>
                              <input
                                type="number"
                                min="0"
                                value={x.stock}
                                onChange={(e) => setAdminProducts((prev) => prev.map((y) => (y.slug === x.slug ? { ...y, stock: Number(e.target.value) } : y)))}
                                onBlur={(e) => setStock(x, Math.max(0, Number(e.target.value)))}
                                className={`w-16 text-center text-sm font-bold border rounded-lg py-1.5 ${x.stock <= 5 ? "border-rose-300 text-rose-600" : "border-slate-200"}`}
                              />
                              <button type="button" onClick={() => adjustStock(x, 1)} className="w-8 h-8 rounded-lg border border-slate-200 font-bold hover:bg-slate-50">+</button>
                              <button type="button" onClick={() => adjustStock(x, 10)} className="text-[11px] font-bold border border-orange-200 text-brand-600 rounded-lg px-2 py-2 hover:bg-orange-50">+10</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {adminProducts.length === 0 && (
                        <tr><td colSpan={5} className="py-10 text-center text-sm text-slate-400">Loading inventory…</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {view === "analytics" && (
            <>
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpi("Total Revenue", taka(stats.revenue), "All time", "bg-gradient-to-r from-brand-500 to-amber-500")}
                {kpi("Average Order", taka(stats.orders ? Math.round(stats.revenue / Math.max(1, (orders ?? []).filter((o) => o.status !== "Cancelled").length)) : 0), "Per non-cancelled order", "bg-blue-500")}
                {kpi("Delivered", String((orders ?? []).filter((o) => o.status === "Delivered").length), "Completed orders", "bg-emerald-500")}
                {kpi("Cancelled", String((orders ?? []).filter((o) => o.status === "Cancelled").length), "Cancelled orders", "bg-rose-500")}
              </section>
              <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                <h3 className="font-bold text-slate-900 pb-4">Revenue — Last 7 Days</h3>
                <div className="flex items-end gap-3 h-40">
                  {last7.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-700">{d.revenue ? taka(d.revenue) : ""}</span>
                      <div
                        className="w-full max-w-14 rounded-t-lg bg-gradient-to-t from-brand-600 to-orange-400"
                        style={{ height: `${Math.max(4, (d.revenue / maxDay) * 110)}px` }}
                      />
                      <span className="text-[11px] text-slate-400">{d.label} • {d.count}</span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
                <h3 className="font-bold text-slate-900 pb-3">Payment Methods</h3>
                {["Cash on Delivery", "bKash", "Nagad", "Rocket"].map((m) => {
                  const list = (orders ?? []).filter((o) => o.payment === m && o.status !== "Cancelled");
                  return (
                    <div key={m} className="py-2 flex items-center justify-between text-sm border-b border-slate-50 last:border-0">
                      <span className="text-slate-700">{m}</span>
                      <span className="font-bold text-slate-900">{list.length} orders • {taka(list.reduce((a, o) => a + o.total, 0))}</span>
                    </div>
                  );
                })}
              </section>
            </>
          )}
          {view === "coupons" && (
            <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
              <h3 className="font-bold text-slate-900 pb-1">{t("coupons")} ({coupons.length})</h3>
              <p className="text-xs text-slate-400 pb-4">
                {lang === "bn"
                  ? `মোট ${coupons.length}টা coupon, ${coupons.filter((c) => c.active).length}টা active • মোট ${(orders ?? []).filter((o) => (o as { coupon?: string }).coupon).length} বার ব্যবহার হয়েছে • মোট discount ${taka((orders ?? []).reduce((a, o) => a + (o.discount ?? 0), 0))}`
                  : `${coupons.length} coupons, ${coupons.filter((c) => c.active).length} active • used ${(orders ?? []).filter((o) => (o as { coupon?: string }).coupon).length} times • total discount ${taka((orders ?? []).reduce((a, o) => a + (o.discount ?? 0), 0))}`}
              </p>
              <form onSubmit={saveCoupon} className="border border-orange-200 bg-orange-50/50 rounded-xl p-4 mb-5 grid grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Coupon code *</label>
                  <input required value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white font-mono" placeholder="EID20" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Type</label>
                  <select value={couponForm.type} onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white">
                    <option value="percent">Percent (%)</option>
                    <option value="fixed">Fixed (৳)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Value *</label>
                  <input required type="number" min="1" value={couponForm.value} onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" placeholder="20" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Min order (৳)</label>
                  <input type="number" min="0" value={couponForm.minSubtotal} onChange={(e) => setCouponForm({ ...couponForm, minSubtotal: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white" />
                </div>
                <button type="submit" className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition">
                  + Create coupon
                </button>
              </form>
              <div className="space-y-3">
                {coupons.map((c) => (
                  <div key={c.code} className={`border border-dashed rounded-xl p-4 flex flex-wrap items-center gap-4 justify-between ${c.active ? "border-brand-500/50 bg-orange-50/60" : "border-slate-200 opacity-60"}`}>
                    <div>
                      <div className="text-lg font-black tracking-wider text-slate-900">{c.code}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {c.type === "percent" ? `${c.value}% off` : `${taka(c.value)} off`}
                        {c.minSubtotal > 0 ? ` • min order ${taka(c.minSubtotal)}` : ""}
                        {" • "}
                        <span className="font-bold text-slate-700">
                          {(orders ?? []).filter((o) => (o as { coupon?: string }).coupon === c.code).length}
                          {lang === "bn" ? " বার ব্যবহার হয়েছে" : " times used"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => toggleCoupon(c)} className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${c.active ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"}`}>
                        {c.active ? "Active" : "Off"}
                      </button>
                      <button type="button" onClick={() => deleteCoupon(c.code)} className="text-xs font-semibold text-rose-600 border border-rose-200 rounded-lg px-3 py-1.5">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                {coupons.length === 0 && (
                  <p className="text-sm text-slate-400 py-6 text-center">Loading coupons…</p>
                )}
              </div>
            </section>
          )}

          {view === "settings" && (
            <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
              <h3 className="font-bold text-slate-900 pb-4">Store Settings</h3>
              <form onSubmit={saveSettings} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {([
                  ["storeName", "Store name", "text"],
                  ["tagline", "Tagline", "text"],
                  ["hotline", "Hotline (navbar-e dekhabe)", "text"],
                  ["deliveryCharge", "Delivery charge (৳)", "number"],
                  ["freeDeliveryThreshold", "Free delivery from (৳)", "number"],
                  ["pointsPerTaka", "TechPoints: 1 point per ৳", "number"],
                  ["signupBonus", "Signup bonus points", "number"],
                ] as [string, string, string][]).map(([key, label, type]) => (
                  <div key={key}>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">{label}</label>
                    <input
                      type={type}
                      value={settingsForm[key] ?? ""}
                      onChange={(e) => setSettingsForm({ ...settingsForm, [key]: e.target.value })}
                      className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 bg-white"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
                  <button type="submit" className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition">
                    Save settings
                  </button>
                  <span className="text-xs text-slate-400">
                    Admin: {session?.email ?? "admin@nextzen.com.bd"} • Password Vercel theke bodlate hoy
                  </span>
                </div>
              </form>

              <div className="border-t border-slate-100 mt-6 pt-5">
                <h4 className="font-bold text-slate-900 pb-1">
                  {lang === "bn" ? "Admin password বদলাও" : "Change admin password"}
                </h4>
                <p className="text-xs text-slate-400 pb-4">
                  {lang === "bn"
                    ? "নতুন password এখান থেকে বসালে পুরনোটা আর কাজ করবে না।"
                    : "Setting a new password here disables the old one."}
                </p>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (pwForm.next !== pwForm.confirm) {
                      flashNotice(lang === "bn" ? "নতুন password দুইবার এক হয়নি" : "New passwords do not match");
                      return;
                    }
                    const r = await fetch("/api/admin/change-password", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ current: pwForm.current, next: pwForm.next }),
                    });
                    const d = await r.json().catch(() => ({}));
                    if (!r.ok) {
                      flashNotice(d.error ?? "Password change failed");
                      return;
                    }
                    setPwForm({ current: "", next: "", confirm: "" });
                    flashNotice(lang === "bn" ? "Password বদলে গেছে — পরের login-এ নতুনটা লাগবে" : "Password changed — use the new one next login");
                  }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">
                      {lang === "bn" ? "বর্তমান password" : "Current password"}
                    </label>
                    <input type="password" required value={pwForm.current} onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 bg-white" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">
                      {lang === "bn" ? "নতুন password (কমপক্ষে ৮ অক্ষর)" : "New password (min 8 chars)"}
                    </label>
                    <input type="password" required minLength={8} value={pwForm.next} onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 bg-white" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">
                      {lang === "bn" ? "নতুন password আবার" : "Confirm new password"}
                    </label>
                    <input type="password" required minLength={8} value={pwForm.confirm} onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 bg-white" />
                  </div>
                  <div className="sm:col-span-3">
                    <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition">
                      {lang === "bn" ? "Password বদলাও" : "Change password"}
                    </button>
                  </div>
                </form>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
