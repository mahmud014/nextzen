"use client";

import { useState } from "react";

const btnCls =
  "w-full h-11 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex items-center justify-center gap-space-sm text-on-surface font-label-md text-label-md shadow-sm active:scale-[0.99]";

export default function SocialButtons() {
  const [notice, setNotice] = useState("");

  const comingSoon = (provider: string) =>
    setNotice(
      `${provider} sign-in is not live yet — please sign in with your email or mobile number below.`
    );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mb-space-lg">
        <button className={btnCls} type="button" onClick={() => comingSoon("Google")}>
          <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
            <path d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" fill="#EA4335"></path>
            <path d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" fill="#4285F4"></path>
            <path d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.5s.7 4.8 1.9 7.2l3.7-2.9c0-.7 0 0 0 0z" fill="#FBBC05"></path>
            <path d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.4 7.5 23.5 12 23.5z" fill="#34A853"></path>
          </svg>
          <span>Continue with Google</span>
        </button>

        <button className={btnCls} type="button" onClick={() => comingSoon("Apple")}>
          <svg className="w-5 h-5 flex-shrink-0 text-on-surface" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.65-.79 1.1-1.89.98-2.99-.95.04-2.1.63-2.78 1.42-.59.68-1.12 1.78-.98 2.86 1.06.08 2.13-.5 2.78-1.29z"></path>
          </svg>
          <span>Continue with Apple</span>
        </button>
      </div>
      {notice && (
        <p className="mb-space-lg -mt-space-md p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold text-center">
          {notice}
        </p>
      )}
    </>
  );
}
