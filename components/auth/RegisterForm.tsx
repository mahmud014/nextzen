"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/auth";
import { addPoints } from "@/lib/orders";

function strengthOf(pw: string): { score: number; label: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const label = score <= 1 ? "Weak" : score === 2 ? "Medium" : score === 3 ? "Good" : "Strong";
  return { score, label };
}

const inputCls =
  "w-full h-[42px] pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm";

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const strength = strengthOf(password);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    const res = registerUser({
      name,
      email,
      phone: `+880${mobile.replace(/\D/g, "")}`,
      password,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    // Advertised signup bonus: 150 TechPoints credited instantly.
    addPoints(email.trim().toLowerCase(), 150);
    router.push("/dashboard");
  };

  return (
    <form className="flex flex-col gap-space-md" onSubmit={submit}>
      {info && (
        <p className="p-3 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold">
          {info}
        </p>
      )}
      {error && (
        <p className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
          {error}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="full-name">
            Full Name
          </label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">person</span>
            <input className={inputCls} id="full-name" placeholder="e.g. Tanvir Ahmed" required type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        </div>
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="mobile-number">
            Mobile Number
          </label>
          <div className="relative flex items-center">
            <div className="absolute left-3 flex items-center gap-1 pointer-events-none">
              <span className="text-[14px]">🇧🇩</span>
              <span className="font-label-md text-label-md text-on-surface font-bold">+880</span>
            </div>
            <input className="w-full h-[42px] pl-20 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="mobile-number" placeholder="1712-345678" required type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="email">
          Email Address
        </label>
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">mail</span>
          <input className={inputCls} id="email" placeholder="e.g. tanvir@example.com" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="password">
            Create Password
          </label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">lock</span>
            <input className="w-full h-[42px] pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="password" placeholder="At least 8 chars" required type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="absolute right-3 text-on-surface-variant hover:text-primary" type="button" onClick={() => setShowPw((s) => !s)}>
              <span className="material-symbols-outlined text-[18px]">{showPw ? "visibility_off" : "visibility"}</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="confirm-password">
            Confirm Password
          </label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">lock_reset</span>
            <input className="w-full h-[42px] pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="confirm-password" placeholder="Re-enter password" required type={showPw ? "text" : "password"} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            <button className="absolute right-3 text-on-surface-variant hover:text-primary" type="button" onClick={() => setShowPw((s) => !s)}>
              <span className="material-symbols-outlined text-[18px]">{showPw ? "visibility_off" : "visibility"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 p-space-sm bg-surface-container-low rounded-lg">
        <div className="flex items-center justify-between font-label-sm text-label-sm">
          <span className="text-on-surface-variant">Password Strength</span>
          <span className="text-tertiary font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-tertiary"></span>
            {password ? strength.label : "—"}
          </span>
        </div>
        <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex gap-0.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-full w-1/4 rounded-full ${password && i < strength.score ? "bg-tertiary" : "bg-surface-container-highest"}`}></div>
          ))}
        </div>
        <span className="font-body-sm text-body-sm text-on-surface-variant">
          Includes numbers, capital letters, and special symbols
        </span>
      </div>

      <div className="flex flex-col gap-space-xs mt-space-xs">
        <label className="flex items-start gap-space-sm cursor-pointer select-none">
          <input defaultChecked className="mt-1 w-4 h-4 text-primary accent-primary rounded cursor-pointer" required type="checkbox" />
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            I agree to NextZen{" "}
            <button type="button" className="text-primary hover:underline font-semibold" onClick={() => setInfo("The full Terms of Service, Privacy Policy and Warranty Guidelines pages will be published with the official store launch. In short: 7-day easy replacement for defective items, official brand warranty where applicable, and your data is never sold.")}>
              Terms of Service, Privacy Policy &amp; Warranty Guidelines
            </button>
            .
          </span>
        </label>
        <label className="flex items-start gap-space-sm cursor-pointer select-none">
          <input defaultChecked className="mt-1 w-4 h-4 text-primary accent-primary rounded cursor-pointer" type="checkbox" />
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Subscribe to newsletter for flash sale alerts and exclusive discount codes.
          </span>
        </label>
      </div>

      <button className="w-full mt-space-sm h-12 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-headline-md text-headline-md font-bold flex items-center justify-center gap-space-sm transition-all shadow-md active:scale-[0.99]" type="submit">
        <span className="material-symbols-outlined text-[22px]">how_to_reg</span>
        <span>Create Account &amp; Get ৳150 Bonus</span>
      </button>
      <p className="text-center font-body-md text-body-md text-on-surface-variant mt-space-xs">
        Already have an account?
        <Link className="font-label-md text-label-md text-primary hover:underline font-bold ml-1" href="/login">
          Sign In / Log In
        </Link>
      </p>
    </form>
  );
}
