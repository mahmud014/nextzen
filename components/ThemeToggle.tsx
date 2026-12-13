"use client";

import { useEffect, useState } from "react";

export function applySavedTheme() {
  try {
    if (window.localStorage.getItem("nextzen-theme") === "dark") {
      document.documentElement.classList.add("nz-dark");
    }
  } catch {}
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    applySavedTheme();
    setDark(document.documentElement.classList.contains("nz-dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("nz-dark", next);
    window.localStorage.setItem("nextzen-theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Light mode" : "Dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-base hover:bg-slate-50 transition ${className}`}
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
