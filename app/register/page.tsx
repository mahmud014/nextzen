import type { Metadata } from "next";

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
<a className="font-body-sm text-body-sm hover:text-primary transition-colors flex items-center gap-1" href="#">
<span className="material-symbols-outlined text-[16px]">home</span>Home
      </a>
<span className="material-symbols-outlined text-[14px] text-surface-container-highest">chevron_right</span>
<a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="#">Account</a>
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
<button className="px-space-md py-space-xs rounded-md bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm" type="button">
              Copy
            </button>
</div>
</div>
</div>
<div className="lg:col-span-7 p-space-xl flex flex-col justify-center bg-surface-container-lowest">
<div className="max-w-[560px] w-full mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-xl text-headline-xl text-on-surface font-black tracking-tight">Create Your NextZen Account</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Enter your details below to enjoy member perks, fast checkout, and rewards.</p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<button className="h-11 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center gap-space-sm font-label-md text-label-md transition-colors shadow-sm" type="button">
<svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"></path>
</svg>
<span>Sign up with Google</span>
</button>
<button className="h-11 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center gap-space-sm font-label-md text-label-md transition-colors shadow-sm" type="button">
<svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 1.01-2.87-.9.04-2 .6-2.65 1.36-.58.67-.98 1.74-.92 2.78 1.01.08 1.95-.52 2.56-1.27z"></path>
</svg>
<span>Sign up with Apple</span>
</button>
</div>
<div className="relative flex items-center justify-center my-space-xs">
<div className="w-full h-px bg-surface-container-high"></div>
<span className="absolute bg-surface-container-lowest px-space-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Or register with email
            </span>
</div>
<form className="flex flex-col gap-space-md">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="full-name">Full Name</label>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">person</span>
<input className="w-full h-[42px] pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="full-name" placeholder="e.g. Tanvir Ahmed" required type="text" />
</div>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="mobile-number">Mobile Number</label>
<div className="relative flex items-center">
<div className="absolute left-3 flex items-center gap-1 pointer-events-none">
<span className="text-[14px]">🇧🇩</span>
<span className="font-label-md text-label-md text-on-surface font-bold">+880</span>
</div>
<input className="w-full h-[42px] pl-20 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="mobile-number" placeholder="1712-345678" required type="tel" />
</div>
</div>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="email">Email Address</label>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">mail</span>
<input className="w-full h-[42px] pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="email" placeholder="e.g. tanvir@example.com" required type="email" />
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="password">Create Password</label>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">lock</span>
<input className="w-full h-[42px] pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="password" placeholder="At least 8 chars" required type="password" />
<button className="absolute right-3 text-on-surface-variant hover:text-primary" type="button">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
</div>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="confirm-password">Confirm Password</label>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3 text-[20px] text-on-surface-variant pointer-events-none">lock_reset</span>
<input className="w-full h-[42px] pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="confirm-password" placeholder="Re-enter password" required type="password" />
<button className="absolute right-3 text-on-surface-variant hover:text-primary" type="button">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
</div>
</div>
</div>
<div className="flex flex-col gap-1 p-space-sm bg-surface-container-low rounded-lg">
<div className="flex items-center justify-between font-label-sm text-label-sm">
<span className="text-on-surface-variant">Password Strength</span>
<span className="text-tertiary font-bold flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-tertiary"></span>Strong
                </span>
</div>
<div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex gap-0.5">
<div className="h-full w-1/4 bg-tertiary rounded-full"></div>
<div className="h-full w-1/4 bg-tertiary rounded-full"></div>
<div className="h-full w-1/4 bg-tertiary rounded-full"></div>
<div className="h-full w-1/4 bg-tertiary rounded-full"></div>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">Includes numbers, capital letters, and special symbols</span>
</div>
<div className="flex flex-col gap-space-xs mt-space-xs">
<label className="flex items-start gap-space-sm cursor-pointer select-none">
<input defaultChecked className="mt-1 w-4 h-4 text-primary accent-primary rounded cursor-pointer" type="checkbox" />
<span className="font-body-sm text-body-sm text-on-surface-variant">
                  I agree to NextZen <a className="text-primary hover:underline font-semibold" href="#">Terms of Service</a>, <a className="text-primary hover:underline font-semibold" href="#">Privacy Policy</a> & <a className="text-primary hover:underline font-semibold" href="#">Warranty Guidelines</a>.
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
<span>Create Account & Get ৳150 Bonus</span>
</button>
<p className="text-center font-body-md text-body-md text-on-surface-variant mt-space-xs">
              Already have an account? 
              <a className="font-label-md text-label-md text-primary hover:underline font-bold ml-1" href="#">Sign In / Log In</a>
</p>
</form>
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
