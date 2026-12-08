"use client";

import { useEffect, useState } from "react";
import { getSession, getUserContact, getUserCreatedAt } from "@/lib/auth";
import { getOrders, getPoints, getProfile } from "@/lib/orders";

export type DynKind =
  | "firstName"
  | "name"
  | "email"
  | "emailMasked"
  | "initials"
  | "points"
  | "orders"
  | "wishlist"
  | "reviews"
  | "since";

export default function Dyn({ kind }: { kind: DynKind }) {
  const [text, setText] = useState("…");

  useEffect(() => {
    const s = getSession();
    if (!s) {
      setText("—");
      return;
    }
    switch (kind) {
      case "firstName":
        setText(s.name.split(" ")[0]);
        break;
      case "name":
        setText(s.name);
        break;
      case "email":
        setText(s.email);
        break;
      case "emailMasked": {
        const [user, domain] = s.email.split("@");
        const tld = domain?.split(".").pop() ?? "com";
        setText(`${user.slice(0, 5)}@***.${tld}`);
        break;
      }
      case "initials":
        setText(
          s.name
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()
        );
        break;
      case "points":
        setText(getPoints(s.email).toLocaleString("en-IN"));
        break;
      case "orders":
        setText(String(getOrders(s.email).length));
        break;
      case "wishlist":
        try {
          const raw = window.localStorage.getItem("nextzen-wishlist");
          setText(String(raw ? (JSON.parse(raw) as unknown[]).length : 0));
        } catch {
          setText("0");
        }
        break;
      case "reviews":
        setText("0");
        break;
      case "since": {
        const created = getUserCreatedAt(s.email);
        if (!created) {
          setText("New Member");
        } else {
          const d = new Date(created);
          setText(
            "Since " +
              d.toLocaleDateString("en-US", { month: "short", year: "numeric" })
          );
        }
        break;
      }
    }
  }, [kind]);

  return <>{text}</>;
}

export function DynAddress() {
  const [lines, setLines] = useState<string[] | null>(null);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      setLines([]);
      return;
    }
    const profile = getProfile(s.email);
    const contact = getUserContact(s.email);
    if (profile && profile.address) {
      setLines([profile.name, profile.phone, profile.address, profile.city]);
    } else if (contact) {
      setLines([
        contact.name,
        contact.phone,
        "No saved address yet — it will be saved at your next checkout.",
        "",
      ]);
    } else {
      setLines([s.name, "", "No saved address yet.", ""]);
    }
  }, []);

  if (!lines) return <p className="text-slate-400">Loading…</p>;
  return (
    <>
      <p className="font-bold text-slate-900 text-sm">{lines[0]}</p>
      {lines[1] && <p>{lines[1]}</p>}
      <p className="text-slate-700 font-medium">{lines[2]}</p>
      {lines[3] && <p>{lines[3]}, Bangladesh</p>}
    </>
  );
}
