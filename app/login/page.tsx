import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | NextZen",
  description: "Sign in to your NextZen account.",
};

export default function Page() {
  return (
    <>
<main className="w-full flex-1 flex items-center justify-center p-space-md"><div className="flex flex-col w-full max-w-[1280px] mx-auto px-gutter-desktop py-space-md">

<nav aria-label="Breadcrumbs" className="flex items-center gap-space-xs text-on-surface-variant mb-space-lg">
<a className="font-label-md text-label-md hover:text-primary transition-colors flex items-center gap-1" href="#">
<span className="material-symbols-outlined text-[16px]">home</span>
<span>Home</span>
</a>
<span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
<span className="font-label-md text-label-md text-secondary">Account</span>
<span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
<span className="font-label-md text-label-md text-primary font-bold">Sign In</span>
</nav>

<section className="w-full bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden mb-space-xl">
<div className="grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">

<div className="lg:col-span-5 bg-gradient-to-br from-surface-container-low via-surface-container to-primary-fixed/20 p-space-xl flex flex-col justify-between relative overflow-hidden">

<div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none"></div>
<div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-tertiary/10 blur-2xl pointer-events-none"></div>

<div className="absolute top-6 right-6 opacity-10 pointer-events-none">
<svg className="text-primary" fill="currentColor" height="120" viewBox="0 0 100 100" width="120">
<circle cx="50" cy="50" fill="none" r="48" stroke="currentColor" strokeDasharray="6,6" strokeWidth="3"></circle>
<polygon fill="currentColor" points="50,15 85,75 15,75"></polygon>
</svg>
</div>
<div className="relative z-10">

<div className="inline-flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed mb-space-lg shadow-sm">
<span className="material-symbols-outlined text-[16px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
<span className="font-label-sm text-label-sm uppercase tracking-wider font-bold">NextZen Tech Club</span>
</div>
<h2 className="font-headline-xl text-headline-xl text-on-surface font-extrabold tracking-tight mb-space-xs">
            Unlock the Next Era of Smart Living.
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-xl leading-relaxed">
            Sign in to access your synchronized cart, track fast nationwide dispatches, and redeem accrued TechPoints on the latest original gadgets.
          </p>

<div className="space-y-space-md">
<div className="flex items-start gap-space-sm p-3 rounded-lg bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm transition-transform hover:translate-x-1 duration-200">
<div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>loyalty</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">5% TechPoints on Every Order</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Redeem points for instant discounts on premium audio, power banks, & smart accessories.</p>
</div>
</div>
<div className="flex items-start gap-space-sm p-3 rounded-lg bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm transition-transform hover:translate-x-1 duration-200">
<div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[20px]">local_shipping</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">24–48h Nationwide Priority Express</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Live GPS courier tracking with SMS milestone updates straight to your doorstep.</p>
</div>
</div>
<div className="flex items-start gap-space-sm p-3 rounded-lg bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm transition-transform hover:translate-x-1 duration-200">
<div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[20px]">flash_on</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">Member-Only Flash Voucher Drops</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Early priority access to flagship drops from Apple, Anker, UGREEN, and Baseus.</p>
</div>
</div>
<div className="flex items-start gap-space-sm p-3 rounded-lg bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm transition-transform hover:translate-x-1 duration-200">
<div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[20px]">assignment_return</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">7-Day Frictionless Replacement</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Instant doorstep swap warranty for manufacturer defects with no hassle.</p>
</div>
</div>
</div>
</div>

<div className="relative z-10 mt-space-lg p-space-md rounded-xl bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center gap-space-md">
<div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 shadow-inner">
<img className="w-full h-full object-cover" data-alt="Portrait of an authentic young Bangladeshi male tech professional smiling confidently wearing casual tech wear with warm cinematic natural backlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt6C6GuYiQmjimXUWip0P3WMYCqWcXp_dswhUESWx8tdCMDsdPVIHkBIOEBmUULAP6T8qHjkj6EnfzAGt20xXR5VCJGHxv4uO15VuYixFiLVDMKyH_gYbci47-Up_qktLfPrABwUgx9S3iA9gRsz4pzVGG4ETj9tnBcbM-UHHFi8wlTD46uZTFUPh2rF-lFXch5MlFEFYLqR4w6dRmBamq2sElItleS3-6CLo5RlNDYQYWyvqOwkLd" />
</div>
<div className="min-w-0 flex-1">
<div className="flex items-center gap-1 text-primary mb-0.5">
<span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="font-label-sm text-label-sm text-on-surface font-bold ml-1">5.0</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface font-medium truncate">“Received my genuine 65W GaN within 18 hrs in Dhaka!”</p>
<p className="font-label-sm text-label-sm text-on-surface-variant">Tanvir Hasan • Verified Member</p>
</div>
</div>
</div>

<div className="lg:col-span-7 p-space-xl lg:p-12 flex flex-col justify-between bg-surface-container-lowest">
<div>

<div className="flex flex-col mb-space-lg">
<div className="flex items-center justify-between">
<h1 className="font-headline-xl text-headline-xl text-on-surface font-black tracking-tight">
                Welcome Back!
              </h1>
<span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm font-semibold">
                Version 2.4 Secure
              </span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Log in to your NextZen account to track orders, manage accumulated TechPoints, and checkout faster.
            </p>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mb-space-lg">

<button className="w-full h-11 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex items-center justify-center gap-space-sm text-on-surface font-label-md text-label-md shadow-sm active:scale-[0.99]" type="button">
<svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
<path d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" fill="#EA4335"></path>
<path d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" fill="#4285F4"></path>
<path d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.5s.7 4.8 1.9 7.2l3.7-2.9c0-.7 0 0 0 0z" fill="#FBBC05"></path>
<path d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.4 7.5 23.5 12 23.5z" fill="#34A853"></path>
</svg>
<span>Continue with Google</span>
</button>

<button className="w-full h-11 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex items-center justify-center gap-space-sm text-on-surface font-label-md text-label-md shadow-sm active:scale-[0.99]" type="button">
<svg className="w-5 h-5 flex-shrink-0 text-on-surface" fill="currentColor" viewBox="0 0 24 24">
<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.65-.79 1.1-1.89.98-2.99-.95.04-2.1.63-2.78 1.42-.59.68-1.12 1.78-.98 2.86 1.06.08 2.13-.5 2.78-1.29z"></path>
</svg>
<span>Continue with Apple</span>
</button>
</div>

<div className="relative flex items-center justify-center mb-space-lg">
<div className="w-full h-px bg-surface-container-highest"></div>
<span className="absolute bg-surface-container-lowest px-space-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
              Or with email / phone
            </span>
</div>

<form className="space-y-space-md" id="nextzenLoginForm">

<div>
<label className="block font-label-md text-label-md text-on-surface font-semibold mb-1.5" htmlFor="loginIdentifier">
                Email Address or Mobile Number
              </label>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">alternate_email</span>
<input className="w-full h-11 pl-11 pr-4 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:shadow-md transition-all outline-none" id="loginIdentifier" placeholder="e.g. rahim@example.com or 017XXXXXXXX" required type="text" />
</div>
</div>

<div>
<div className="flex items-center justify-between mb-1.5">
<label className="block font-label-md text-label-md text-on-surface font-semibold" htmlFor="loginPassword">
                  Password
                </label>
<a className="font-label-sm text-label-sm text-primary hover:text-primary-container font-semibold transition-colors" href="#">
                  Forgot Password?
                </a>
</div>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">lock</span>
<input className="w-full h-11 pl-11 pr-11 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:shadow-md transition-all outline-none" id="loginPassword" placeholder="••••••••••••" required type="password" />
<button className="absolute right-3.5 text-on-surface-variant hover:text-on-surface p-1 rounded transition-colors focus:outline-none" id="togglePasswordBtn" title="Toggle visibility" type="button">
<span className="material-symbols-outlined text-[20px]" id="eyeIcon">visibility</span>
</button>
</div>
</div>

<div className="flex items-center justify-between py-1">
<label className="flex items-center gap-2.5 cursor-pointer select-none">
<input defaultChecked className="w-4 h-4 rounded text-primary accent-primary cursor-pointer" type="checkbox" />
<span className="font-body-sm text-body-sm text-on-surface-variant">Remember this device for 30 days</span>
</label>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-tertiary font-semibold">
<span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                Secure Session
              </span>
</div>

<button className="w-full h-12 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-headline-md text-headline-md font-bold tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-space-sm active:scale-[0.99] mt-space-sm cursor-pointer" id="loginSubmitBtn" type="submit">
<span>Sign In to NextZen</span>
<span className="material-symbols-outlined text-[20px]">arrow_forward</span>
</button>
</form>

<div className="mt-space-md p-space-sm rounded-lg bg-surface-container-low flex items-center justify-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-tertiary">lock_reset</span>
<span className="font-body-sm text-body-sm">Protected with 256-bit SSL military-grade encryption & OTP verification</span>
</div>
</div>

<div className="mt-space-lg pt-space-md border-t border-surface-container text-center">
<p className="font-body-md text-body-md text-on-surface-variant">
            Don't have an account yet? 
            <a className="font-label-md text-label-md text-primary hover:text-primary-container font-bold ml-1 transition-colors underline decoration-2 underline-offset-4" href="#">
              Register / Create an Account
            </a>
</p>
</div>
</div>
</div>
</section>

<section className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">

<div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low/50">
<div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">100% Genuine Tech</p>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">Official Brand Warranty</p>
</div>
</div>

<div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low/50">
<div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[24px]">rocket_launch</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">Express Dispatch</p>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">Same-Day Hub Handover</p>
</div>
</div>

<div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low/50">
<div className="w-11 h-11 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[24px]">payments</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">Flexible Payments</p>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">bKash, Nagad, Cards & COD</p>
</div>
</div>

<div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low/50">
<div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-[24px]">support_agent</span>
</div>
<div className="min-w-0">
<p className="font-label-md text-label-md text-on-surface font-bold">24/7 Dedicated Support</p>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">Instant WhatsApp & Phone Care</p>
</div>
</div>
</div>
</section>
</div>
</main>
    </>
  );
}
