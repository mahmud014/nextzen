"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession, logout, type Session } from "@/lib/auth";

export default function AccountMenu() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setSession(getSession());
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
        <div className="w-9 h-9 rounded-full bg-gray-100" />
        <div className="text-left text-xs leading-tight">
          <span className="text-[10px] text-gray-500 block">Welcome,</span>
          <span className="font-bold text-ink-primary">Guest</span>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
        <Link
          href="/login"
          className="text-xs font-bold text-ink-primary hover:text-brand transition-colors"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="text-xs font-bold bg-brand hover:bg-brand-hover text-white px-3.5 py-2 rounded-lg transition-colors"
        >
          Register
        </Link>
      </div>
    );
  }

  const initials = session.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const target = session.role === "admin" ? "/admin" : "/dashboard";

  return (
    <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
      <div className="w-9 h-9 rounded-full bg-brand text-white flex items-center justify-center font-bold text-xs shadow-sm">
        {initials}
      </div>
      <div className="text-left text-xs leading-tight">
        <span className="text-[10px] text-gray-500 block">Welcome,</span>
        <Link
          className="font-bold text-ink-primary hover:text-brand transition-colors"
          href={target}
        >
          {session.name}
        </Link>
      </div>
      <button
        title="Logout"
        aria-label="Logout"
        className="ml-1 text-gray-400 hover:text-brand transition-colors"
        onClick={() => {
          logout();
          setSession(null);
          router.push("/");
          router.refresh();
        }}
      >
        <span className="material-symbols-outlined text-[20px]">logout</span>
      </button>
    </div>
  );
}
