import type { Metadata } from "next";
import SocialButtons from "@/components/auth/SocialButtons";
import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | NextZen",
  description: "Sign in to your NextZen account.",
};

export default function Page() {
  return (
    <>
<main className="w-full flex-1 flex items-center justify-center p-space-md"><div className="flex flex-col w-full max-w-[1280px] mx-auto px-gutter-desktop py-space-md">

<nav aria-label="Breadcrumbs" className="flex items-center gap-space-xs text-on-surface-variant mb-space-lg">
<a className="font-label-md text-label-md hover:text-primary transition-colors flex items-center gap-1" href="/">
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

<SocialButtons />

<div className="relative flex items-center justify-center mb-space-lg">
<div className="w-full h-px bg-surface-container-highest"></div>
<span className="absolute bg-surface-container-lowest px-space-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
              Or with email / phone
            </span>
</div>

<Suspense fallback={null}>
<LoginForm />
</Suspense>

<div className="mt-space-md p-space-sm rounded-lg bg-surface-container-low flex items-center justify-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-tertiary">lock_reset</span>
<span className="font-body-sm text-body-sm">Protected with 256-bit SSL military-grade encryption & OTP verification</span>
</div>
</div>

<div className="mt-space-lg pt-space-md border-t border-surface-container text-center">
<p className="font-body-md text-body-md text-on-surface-variant">
            Don't have an account yet? 
            <a className="font-label-md text-label-md text-primary hover:text-primary-container font-bold ml-1 transition-colors underline decoration-2 underline-offset-4" href="/register">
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
