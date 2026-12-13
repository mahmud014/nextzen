// Browser store for orders, TechPoints and saved checkout profiles.
// Keyed by account email so a logged-in customer sees their own
// orders and points. Replaced by the MongoDB backend later.

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  email: string;
  date: string; // ISO
  items: OrderItem[];
  subtotal: number;
  discount?: number;
  coupon?: string;
  delivery: number;
  total: number;
  payment: string;
  status: string;
  name: string;
  phone: string;
  address: string;
  pointsEarned: number;
}

export interface Profile {
  name: string;
  phone: string;
  address: string;
  city: string;
}

const ORDERS_KEY = "nextzen-orders";
const POINTS_KEY = "nextzen-points";
const PROFILES_KEY = "nextzen-profiles";
export const LAST_ORDER_KEY = "nextzen-last-order";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

// ---------- TechPoints: 1 point per ৳10 spent, 10 points = ৳1 ----------
export function getPoints(email: string): number {
  const all = read<Record<string, number>>(POINTS_KEY, {});
  return all[email.toLowerCase()] ?? 0;
}

export function addPoints(email: string, points: number): number {
  const key = email.toLowerCase();
  const all = read<Record<string, number>>(POINTS_KEY, {});
  all[key] = (all[key] ?? 0) + points;
  write(POINTS_KEY, all);
  return all[key];
}

// ---------- Orders ----------
export function createOrder(input: Omit<Order, "id" | "date" | "status" | "pointsEarned">): Order {
  const id = `NZ-${Math.floor(100000 + Math.random() * 900000)}`;
  const pointsEarned =
    input.email !== "guest" ? Math.floor(input.total / 10) : 0;
  const order: Order = {
    ...input,
    id,
    date: new Date().toISOString(),
    status: "Processing",
    pointsEarned,
  };
  const all = read<Order[]>(ORDERS_KEY, []);
  all.unshift(order);
  write(ORDERS_KEY, all);
  if (pointsEarned > 0) addPoints(input.email, pointsEarned);
  window.localStorage.setItem(LAST_ORDER_KEY, id);
  // Mirror to the server so the order survives across devices.
  fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  }).catch(() => {});
  return order;
}

export function getOrders(email: string): Order[] {
  return read<Order[]>(ORDERS_KEY, []).filter(
    (o) => o.email.toLowerCase() === email.toLowerCase()
  );
}

export function findOrder(rawId: string): Order | undefined {
  const id = rawId.trim().toUpperCase().replace(/^#/, "");
  return read<Order[]>(ORDERS_KEY, []).find((o) => o.id === id);
}

// ---------- Saved checkout profile (faster checkout) ----------
export function getProfile(email: string): Profile | null {
  const all = read<Record<string, Profile>>(PROFILES_KEY, {});
  return all[email.toLowerCase()] ?? null;
}

export function saveProfile(email: string, profile: Profile) {
  const all = read<Record<string, Profile>>(PROFILES_KEY, {});
  all[email.toLowerCase()] = profile;
  write(PROFILES_KEY, all);
}

export function tierFor(points: number): {
  name: string;
  goal: number;
  nextName: string;
} {
  if (points >= 3000)
    return { name: "Platinum Elite", goal: 3000, nextName: "Platinum Elite" };
  if (points >= 1000)
    return { name: "Gold Backer", goal: 3000, nextName: "Platinum Elite" };
  return { name: "Silver Member", goal: 1000, nextName: "Gold Backer" };
}
