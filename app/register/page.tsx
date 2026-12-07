import type { Metadata } from "next";
import RegisterSocial from "@/components/auth/RegisterSocial";
import CouponCopy from "@/components/auth/CouponCopy";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account | NextZen",
  description: "Create your NextZen account.",
};

export default function Page() {
  return (
    <>
<main className="w-full flex-1 flex items-center justify-center p-space-md"><div className="flex flex-col w-full">
<div className="w-full max-w-[1280px] mx-auto px-gutter-desktop py-space-sm">
<nav aria-label="Breadcrumb" className="flex items-center gap-space-xs text-on-surface-variant mb-space-lg">
<a className="font-body-sm text-body-sm hover:text-primary transition-colors flex items-center gap-1" href="/">
<span className="material-symbols-outlined text-[16px]">home</span>Home
      </a>
<span className="material-symbols-outlined text-[14px] text-surface-container-highest">chevron_right</span>
<a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="/login">Account</a>
<span className="material-symbols-outlined text-[14px] text-surface-container-highest">chevron_right</span>
<span className="font-label-md text-label-md text-on-surface font-semibold">Register</span>
</nav>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch shadow-xl rounded-xl overflow-hidden bg-surface-container-lowest">
<div className="lg:col-span-5 relative flex flex-col justify-between p-space-xl bg-inverse-surface text-inverse-on-surface overflow-hidden">
<div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none"></div>
<div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-tertiary/15 blur-3xl pointer-events-none"></div>
<div className="relative z-10 flex flex-col gap-space-lg">
<div className="inline-flex items-center gap-space-xs self-start px-space-md py-space-xs rounded-full bg-primary/20 text-primary-fixed">
<span className="material-symbols-outlined text-[16px]">verified</span>
<span className="font-label-sm text-label-sm tracking-wider uppercase">Join 50,000+ Tech Enthusiasts</span>
</div>
<div className="flex flex-col gap-space-xs">
<h1 className="font-headline-xl text-headline-xl text-inverse-on-surface font-black tracking-tight leading-tight">
              Unlock the Ultimate Tech Experience
            </h1>
<p className="font-body-md text-body-md text-surface-variant">
              Next-generation consumer hardware, verified high-speed charging gear, and exclusive VIP member economics.
            </p>
</div>
<div className="flex flex-col gap-space-md mt-space-sm">
<div className="flex items-start gap-space-md p-space-md rounded-lg bg-inverse-surface/60 shadow-sm">
<div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary shrink-0">
<span className="material-symbols-outlined text-[20px]">stars</span>
</div>
<div className="flex flex-col">
<span className="font-headline-md text-headline-md font-bold text-inverse-on-surface">৳150 TechPoints</span>
<span className="font-body-sm text-body-sm text-surface-variant">Instant loyalty credit added directly upon verified signup.</span>
</div>
</div>
<div className="flex items-start gap-space-md p-space-md rounded-lg bg-inverse-surface/60 shadow-sm">
<div className="w-10 h-10 rounded-lg bg-surface-variant/20 flex items-center justify-center text-primary-fixed shrink-0">
<span className="material-symbols-outlined text-[20px]">bolt</span>
</div>
<div className="flex flex-col">
<span className="font-headline-md text-headline-md font-bold text-inverse-on-surface">Priority Drops</span>
<span className="font-body-sm text-body-sm text-surface-variant">Early access to GaN chargers, ANC gear & smart tech releases.</span>
</div>
</div>
<div className="flex items-start gap-space-md p-space-md rounded-lg bg-inverse-surface/60 shadow-sm">
<div className="w-10 h-10 rounded-lg bg-surface-variant/20 flex items-center justify-center text-primary-fixed shrink-0">
<span className="material-symbols-outlined text-[20px]">local_shipping</span>
</div>
<div className="flex flex-col">
<span className="font-headline-md text-headline-md font-bold text-inverse-on-surface">Real-Time Dispatch</span>
<span className="font-body-sm text-body-sm text-surface-variant">Live courier telemetry with automatic SMS delivery updates.</span>
</div>
</div>
<div className="flex items-start gap-space-md p-space-md rounded-lg bg-inverse-surface/60 shadow-sm">
<div className="w-10 h-10 rounded-lg bg-surface-variant/20 flex items-center justify-center text-primary-fixed shrink-0">
<span className="material-symbols-outlined text-[20px]">security</span>
</div>
<div className="flex flex-col">
<span className="font-headline-md text-headline-md font-bold text-inverse-on-surface">Hassle-Free Warranty</span>
<span className="font-body-sm text-body-sm text-surface-variant">Rapid claim portal with doorstep replacement in Dhaka & Ctg.</span>
</div>
</div>
</div>
</div>
<div className="relative z-10 mt-space-xl pt-space-md">
<div className="flex items-center justify-between p-space-md rounded-lg bg-surface-container-highest/15 backdrop-blur-sm">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-primary-fixed font-semibold tracking-wider uppercase">Welcome Coupon</span>
<span className="font-headline-md text-headline-md text-inverse-on-surface font-extrabold tracking-wide">WELCOME10</span>
<span className="font-body-sm text-body-sm text-surface-variant">10% OFF on first order</span>
</div>
<CouponCopy code="WELCOME10" />
</div>
</div>
</div>
<div className="lg:col-span-7 p-space-xl flex flex-col justify-center bg-surface-container-lowest">
<div className="max-w-[560px] w-full mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-xl text-headline-xl text-on-surface font-black tracking-tight">Create Your NextZen Account</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Enter your details below to enjoy member perks, fast checkout, and rewards.</p>
</div>
<RegisterSocial />
<div className="relative flex items-center justify-center my-space-xs">
<div className="w-full h-px bg-surface-container-high"></div>
<span className="absolute bg-surface-container-lowest px-space-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Or register with email
            </span>
</div>
<RegisterForm />
</div>
</div>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-space-md mt-space-xl p-space-lg rounded-xl bg-surface-container-low">
<div className="flex items-center gap-space-md">
<div className="w-11 h-11 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">100% Genuine</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Direct brand authorized</span>
</div>
</div>
<div className="flex items-center gap-space-md">
<div className="w-11 h-11 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">published_with_changes</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">7-Day Replacement</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">No-fuss instant return</span>
</div>
</div>
<div className="flex items-center gap-space-md">
<div className="w-11 h-11 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">lock</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">Encrypted Checkout</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">256-Bit SSL Protection</span>
</div>
</div>
<div className="flex items-center gap-space-md">
<div className="w-11 h-11 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">support_agent</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">Expert Support</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">10 AM - 10 PM daily hotline</span>
</div>
</div>
</div>
</div>
</div></main>
    </>
  );
}
