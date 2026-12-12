"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ADMIN_EMAIL, loginUser } from "@/lib/auth";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await loginUser(identifier, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const next = params.get("next");
    router.push(
      next || (res.session.role === "admin" ? "/admin" : "/dashboard")
    );
  };

  return (
    <>
      <form className="space-y-space-md" id="nextzenLoginForm" onSubmit={submit}>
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
        <div>
          <label
            className="block font-label-md text-label-md text-on-surface font-semibold mb-1.5"
            htmlFor="loginIdentifier"
          >
            Email Address or Mobile Number
          </label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
              alternate_email
            </span>
            <input
              className="w-full h-11 pl-11 pr-4 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:shadow-md transition-all outline-none"
              id="loginIdentifier"
              placeholder="e.g. rahim@example.com or 017XXXXXXXX"
              required
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              className="block font-label-md text-label-md text-on-surface font-semibold"
              htmlFor="loginPassword"
            >
              Password
            </label>
            <button
              className="font-label-sm text-label-sm text-primary hover:text-primary-container font-semibold transition-colors"
              type="button"
              onClick={() =>
                setInfo(
                  "Password reset is not available yet. Please contact support at anik955720@gmail.com and we will help you recover your account."
                )
              }
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
              lock
            </span>
            <input
              className="w-full h-11 pl-11 pr-11 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:shadow-md transition-all outline-none"
              id="loginPassword"
              placeholder="••••••••••••"
              required
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="absolute right-3.5 text-on-surface-variant hover:text-on-surface p-1 rounded transition-colors focus:outline-none"
              title="Toggle visibility"
              type="button"
              onClick={() => setShow((s) => !s)}
            >
              <span className="material-symbols-outlined text-[20px]">
                {show ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between py-1">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              defaultChecked
              className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
              type="checkbox"
            />
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Remember this device for 30 days
            </span>
          </label>
          <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-tertiary font-semibold">
            <span
              className="material-symbols-outlined text-[15px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
            Secure Session
          </span>
        </div>

        <button
          className="w-full h-12 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-headline-md text-headline-md font-bold tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-space-sm active:scale-[0.99] mt-space-sm cursor-pointer"
          id="loginSubmitBtn"
          type="submit"
        >
          <span>Sign In to NextZen</span>
          <span className="material-symbols-outlined text-[20px]">
            arrow_forward
          </span>
        </button>
      </form>
      <p className="text-center text-[11px] text-on-surface-variant mt-4">
        Admin demo login: <span className="font-bold">{ADMIN_EMAIL}</span> /
        NextZen@2026
      </p>
    </>
  );
}
