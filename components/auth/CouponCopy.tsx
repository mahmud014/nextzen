"use client";

import { useState } from "react";

export default function CouponCopy({ code }: { code: string }) {
  const [label, setLabel] = useState("Copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setLabel("Copied ✓");
    } catch {
      setLabel(code);
    }
    setTimeout(() => setLabel("Copy"), 2000);
  };

  return (
    <button
      className="px-space-md py-space-xs rounded-md bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm"
      type="button"
      onClick={copy}
    >
      {label}
    </button>
  );
}
