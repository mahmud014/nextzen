// Browser-based account store for NextZen.
// Accounts and the session live in localStorage so the full
// register -> login -> dashboard/admin flow works end to end.
// The MongoDB + JWT backend will replace this store later
// (same function signatures, server-side persistence).

export type Role = "customer" | "admin";

export interface StoredUser {
  createdAt?: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
}

export interface Session {
  name: string;
  email: string;
  role: Role;
}

const USERS_KEY = "nextzen-users";
const SESSION_KEY = "nextzen-session";

export const ADMIN_EMAIL = "admin@nextzen.com.bd";
const ADMIN_PASSWORD = "NextZen@2026";
const ADMIN_USER: StoredUser = {
  name: "Store Admin",
  email: ADMIN_EMAIL,
  phone: "+880961263989",
  password: ADMIN_PASSWORD,
  role: "admin",
};

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveSession(user: StoredUser): Session {
  const session: Session = {
    name: user.name,
    email: user.email,
    role: user.role,
  };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function logout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}

const digits = (s: string) => s.replace(/\D/g, "");

function findByIdentifier(identifier: string): StoredUser | undefined {
  const id = identifier.trim().toLowerCase();
  const idDigits = digits(identifier);
  const all = [ADMIN_USER, ...readUsers()];
  return all.find(
    (u) =>
      u.email.toLowerCase() === id ||
      (idDigits.length >= 10 && digits(u.phone) === idDigits)
  );
}

export type AuthResult =
  | { ok: true; session: Session }
  | { ok: false; error: string };

export function loginUser(identifier: string, password: string): AuthResult {
  const user = findByIdentifier(identifier);
  if (!user || user.password !== password) {
    return { ok: false, error: "Invalid email/mobile or password. Please try again." };
  }
  return { ok: true, session: saveSession(user) };
}

export function registerUser(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
}): AuthResult {
  const email = input.email.trim().toLowerCase();
  if (findByIdentifier(email)) {
    return {
      ok: false,
      error: "This email is already registered. Please log in instead.",
    };
  }
  const user: StoredUser = {
    createdAt: new Date().toISOString(),
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    password: input.password,
    role: "customer",
  };
  const users = readUsers();
  users.push(user);
  writeUsers(users);
  return { ok: true, session: saveSession(user) };
}

export function getUserContact(
  email: string
): { name: string; phone: string } | null {
  const all = [ADMIN_USER, ...readUsers()];
  const user = all.find((u) => u.email.toLowerCase() === email.toLowerCase());
  return user ? { name: user.name, phone: user.phone } : null;
}

export function getUserCreatedAt(email: string): string | null {
  const all = [ADMIN_USER, ...readUsers()];
  const user = all.find((u) => u.email.toLowerCase() === email.toLowerCase());
  return user?.createdAt ?? null;
}
