import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings & Profile | NextZen",
  description: "Manage your NextZen profile and account settings.",
};

export default function Page() {
  return (
    <>
<section className="bg-slate-100/70 border-b border-slate-200 py-5" data-purpose="breadcrumbs-page-header">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

<nav className="flex items-center space-x-2 text-xs text-slate-500 mb-2">
<a className="hover:text-brand transition" href="/">Home</a>
<svg className="w-3.5 h-3.5 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" fillRule="evenodd"></path></svg>
<a className="hover:text-brand transition" href="/dashboard">My Account</a>
<svg className="w-3.5 h-3.5 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" fillRule="evenodd"></path></svg>
<span className="text-slate-900 font-semibold">Account Settings &amp; Preferences</span>
</nav>

<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
<div>
<h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Account Settings &amp; Profile</h1>
<p className="text-xs sm:text-sm text-slate-600 mt-1">Manage your personal information, security credentials, notification channels, payment methods, and delivery addresses.</p>
</div>
<div className="flex flex-wrap items-center gap-2.5 shrink-0">
<div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-900 shadow-xs">
<span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            VIP Gold Member Active
          </div>
<div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-semibold text-emerald-900 shadow-xs">
<svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
            Account Health: 100% Secure (2FA Enabled)
          </div>
</div>
</div>
</div>
</section>
<main className="flex-1 py-8" data-purpose="settings-layout-container">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

<aside className="lg:col-span-4 xl:col-span-3 space-y-5" data-purpose="settings-sidebar">

<div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
<div className="flex items-center space-x-3.5">
<div className="relative">
<div className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand to-amber-500 text-white font-bold text-lg flex items-center justify-center shadow-md">
                  RA
                </div>
<span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white" title="Active Now"></span>
</div>
<div className="min-w-0 flex-1">
<h2 className="text-sm font-bold text-slate-900 truncate">Rahim Ahmed</h2>
<p className="text-xs text-slate-500 truncate">rahim@techmail.com</p>
<div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-700">
<svg className="w-3 h-3 text-brand" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                  Verified Pro Tier • Jan 2024
                </div>
</div>
</div>
</div>

<nav className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs divide-y divide-slate-100" data-purpose="settings-tab-list">

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-semibold text-brand bg-brand-light/70 border-l-4 border-brand transition group" href="#personal-info">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Personal Information</span>
</div>
<svg className="w-3.5 h-3.5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition group" href="#security">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-slate-400 group-hover:text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Login &amp; Security</span>
</div>
<span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">2FA On</span>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition group" href="#addresses">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-slate-400 group-hover:text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Saved Addresses</span>
</div>
<span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">2 Saved</span>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition group" href="#payments">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-slate-400 group-hover:text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Payment Methods</span>
</div>
<span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">bKash &amp; Visa</span>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition group" href="#notifications">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-slate-400 group-hover:text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Notification Preferences</span>
</div>
<span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">SMS &amp; Push</span>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition group" href="#privacy">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-slate-400 group-hover:text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Privacy &amp; Data</span>
</div>
<svg className="w-3.5 h-3.5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition group" href="#linked">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-slate-400 group-hover:text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Linked Social Accounts</span>
</div>
<span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">Google Linked</span>
</a>

<a className="flex items-center justify-between px-4 py-3.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition group" href="#danger-zone">
<div className="flex items-center gap-3">
<svg className="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Danger Zone / Close Account</span>
</div>
<span className="text-[10px] font-bold text-red-500">Alert</span>
</a>
</nav>

<div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 text-white shadow-md relative overflow-hidden">
<div className="absolute -right-4 -bottom-4 w-24 h-24 bg-amber-500/10 rounded-full blur-xl"></div>
<div className="flex items-center justify-between mb-2">
<span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">VIP Gold Tier</span>
<span className="text-xs font-black text-white">2,450 pts</span>
</div>
<p className="text-xs text-slate-300 mb-3">You are 550 points away from unlocking Platinum shipping perks &amp; exclusive flash vouchers.</p>
<div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mb-3">
<div className="bg-amber-400 h-full rounded-full w-4/5"></div>
</div>
<a className="text-[11px] font-bold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1" href="/techpoints">
              Explore TechPoints Store
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</a>
</div>
</aside>

<div className="lg:col-span-8 xl:col-span-9 space-y-8" data-purpose="settings-content-panels">

<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs" data-purpose="personal-details-card" id="personal-info">
<div className="border-b border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
<div>
<h3 className="text-base font-bold text-slate-900">Personal Information</h3>
<p className="text-xs text-slate-500">Update your photo, real name, contact credentials, and tech gadget interests.</p>
</div>
<span className="text-[11px] text-slate-400">Profile completion: <strong className="text-emerald-600 font-bold">95%</strong></span>
</div>

<div className="flex flex-col sm:flex-row items-center gap-5 p-4 bg-slate-50 rounded-lg border border-slate-200/80 mb-6">
<div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand to-amber-500 text-white font-black text-2xl flex items-center justify-center shadow-md ring-4 ring-white shrink-0">
                RA
              </div>
<div className="space-y-1.5 text-center sm:text-left flex-1">
<div className="text-xs font-bold text-slate-900">Profile Picture</div>
<div className="text-[11px] text-slate-500">Recommended standard format: PNG, JPG, or WebP. Maximum file size: 2.0 MB.</div>
<div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
<button className="px-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs font-semibold text-slate-700 hover:bg-slate-100 shadow-xs transition" type="button">
                    Upload New Photo
                  </button>
<button className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 transition" type="button">
                    Remove
                  </button>
</div>
</div>
</div>

<form action="#" className="space-y-4" method="POST">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">First Name <span className="text-brand">*</span></label>
<input className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3" type="text" defaultValue="Rahim" />
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Last Name <span className="text-brand">*</span></label>
<input className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3" type="text" defaultValue="Ahmed" />
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Display Handle / Username</label>
<div className="relative rounded-lg shadow-xs">
<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs">@</div>
<input className="w-full text-xs pl-7 rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5" type="text" defaultValue="rahimahmed.bd" />
</div>
</div>

<div>
<div className="flex items-center justify-between mb-1">
<label className="text-xs font-semibold text-slate-700">Email Address <span className="text-brand">*</span></label>
<span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded inline-flex items-center gap-1">Verified ✓</span>
</div>
<input className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3 bg-slate-50/50" type="email" defaultValue="rahim@techmail.com" />
</div>

<div>
<div className="flex items-center justify-between mb-1">
<label className="text-xs font-semibold text-slate-700">Primary Phone Number <span className="text-brand">*</span></label>
<span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded inline-flex items-center gap-1">Verified BD Number ✓</span>
</div>
<input className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3" type="tel" defaultValue="+880 1712-345678" />
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth</label>
<input className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3" type="text" defaultValue="14 October 1994" />
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
<select className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3">
<option>Male</option>
<option>Female</option>
<option>Other</option>
<option>Prefer not to say</option>
</select>
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Country / Region</label>
<input className="w-full text-xs rounded-lg border-slate-200 bg-slate-50 text-slate-600 font-medium py-2.5 px-3 cursor-not-allowed" readOnly type="text" defaultValue="Bangladesh (Dhaka Division)" />
</div>
</div>

<div className="pt-2">
<label className="block text-xs font-semibold text-slate-700 mb-2">Preferred Tech Categories (Personalized recommendations &amp; drop alerts)</label>
<div className="flex flex-wrap gap-2">
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light border border-brand/30 text-brand text-xs rounded-full font-medium">
                    GaN Chargers
                    <button className="text-brand hover:text-brand-hover" type="button">×</button>
</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light border border-brand/30 text-brand text-xs rounded-full font-medium">
                    TWS Audio
                    <button className="text-brand hover:text-brand-hover" type="button">×</button>
</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light border border-brand/30 text-brand text-xs rounded-full font-medium">
                    Mechanical Keyboards
                    <button className="text-brand hover:text-brand-hover" type="button">×</button>
</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light border border-brand/30 text-brand text-xs rounded-full font-medium">
                    Smartwatches
                    <button className="text-brand hover:text-brand-hover" type="button">×</button>
</span>
<button className="inline-flex items-center gap-1 px-3 py-1 border border-dashed border-slate-300 text-slate-600 hover:text-brand hover:border-brand text-xs rounded-full transition font-medium" type="button">
                    + Add Category
                  </button>
</div>
</div>

<div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
<button className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition" type="button">
                  Discard Changes
                </button>
<button className="px-5 py-2.5 bg-brand hover:bg-brand-hover text-white text-xs font-bold rounded-lg shadow-sm transition flex items-center gap-1.5" type="submit">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
                  Save Profile Changes
                </button>
</div>
</form>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6" data-purpose="security-authentication-card" id="security">
<div className="border-b border-slate-100 pb-4 flex items-center justify-between">
<div>
<h3 className="text-base font-bold text-slate-900">Login &amp; Security Management</h3>
<p className="text-xs text-slate-500">Protect your NextZen credentials, multi-factor tokens, and session authorizations.</p>
</div>
<span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
<svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path></svg>
                High Security Tier
              </span>
</div>

<div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<div className="text-xs font-bold text-slate-900">Account Password</div>
<div className="text-[11px] text-slate-500 mt-0.5">Last changed 45 days ago (18 Jan 2026). Strong alphanumeric password set.</div>
</div>
<button className="px-3.5 py-2 bg-white border border-slate-300 text-slate-800 rounded-lg text-xs font-bold hover:bg-slate-100 transition shrink-0 shadow-2xs" type="button">
                Change Password
              </button>
</div>

<div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50/30">
<div className="flex items-start justify-between gap-4">
<div className="flex items-start gap-3">
<div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<div className="flex items-center gap-2">
<span className="text-xs font-bold text-slate-900">Two-Factor Authentication (2FA)</span>
<span className="bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded uppercase">Enabled</span>
</div>
<p className="text-xs text-slate-600 mt-1">Verification method currently configured via Google Authenticator app and SMS fallback to +880 1712-***678.</p>
<div className="mt-2.5 flex items-center gap-4 text-xs font-semibold">
<span className="text-slate-500">10 unused backup codes remaining</span>
<span className="text-slate-400 font-bold" title="Available after backend launch">Download Backup Codes (soon)</span>
</div>
</div>
</div>

<div className="relative inline-block w-10 mr-2 align-middle select-none shrink-0">
<input defaultChecked className="sr-only toggle-checkbox" id="toggle2fa" name="toggle" type="checkbox" />
<label className="toggle-label block overflow-hidden h-6 rounded-full bg-emerald-500 cursor-pointer" htmlFor="toggle2fa"></label>
</div>
</div>
</div>

<div>
<div className="flex items-center justify-between mb-3">
<h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Active Authorized Sessions</h4>
<button className="text-xs font-bold text-red-600 hover:text-red-700 hover:underline" type="button">
                  Log Out of All Other Devices
                </button>
</div>
<div className="space-y-2.5">

<div className="p-3.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<div className="flex items-center gap-2">
<span className="text-xs font-bold text-slate-900">macOS Safari • Dhaka, Bangladesh</span>
<span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
<span className="text-[10px] font-bold text-emerald-600">Active Now (Current Session)</span>
</div>
<div className="text-[11px] text-slate-500 mt-0.5">IP: 103.145.72.18 • Banani Fiber Node</div>
</div>
</div>
<span className="text-[11px] font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded">This Device</span>
</div>

<div className="p-3.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<div className="flex items-center gap-2">
<span className="text-xs font-bold text-slate-900">iPhone 15 Pro Max • NextZen iOS App</span>
<span className="text-[10px] text-slate-400">Dhaka, Bangladesh</span>
</div>
<div className="text-[11px] text-slate-500 mt-0.5">Last active 2 hours ago • Grameenphone 4G LTE</div>
</div>
</div>
<button className="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline">Revoke</button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs" data-purpose="default-delivery-address-card" id="addresses">
<div className="border-b border-slate-100 pb-4 mb-5 flex items-center justify-between">
<div>
<h3 className="text-base font-bold text-slate-900">Default Shipping &amp; Delivery Address</h3>
<p className="text-xs text-slate-500">Fast checkout will route gadget orders to this confirmed location by default.</p>
</div>
<button className="text-xs font-bold text-brand hover:underline" type="button">
                Manage All Saved Addresses (2)
              </button>
</div>

<div className="border-2 border-brand/20 bg-brand-light/20 rounded-xl p-4 sm:p-5 relative">
<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
<div className="space-y-1.5">
<div className="flex items-center gap-2">
<span className="px-2 py-0.5 bg-brand text-white text-[10px] font-black rounded uppercase tracking-wider">Primary Address (Default)</span>
<span className="text-xs font-bold text-slate-900">Office HQ / Banani Workstation</span>
</div>
<div className="text-xs font-semibold text-slate-800 pt-1">
                    Rahim Ahmed <span className="font-normal text-slate-500">(+880 1712-345678)</span>
</div>
<p className="text-xs text-slate-600 leading-relaxed">
                    Level 7, Precision Kinetic Tower, Road 11, Block D, Banani<br />
                    Dhaka - 1213, Bangladesh
                  </p>
<div className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-1 rounded border border-amber-200/80 mt-1">
<svg className="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
<span>Delivery Instruction: Call before dispatch, leave at 7th floor reception if unavailable.</span>
</div>
</div>

<div className="flex sm:flex-col items-center gap-2 shrink-0">
<button className="px-3.5 py-1.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-100 shadow-2xs transition" type="button">
                    Edit Address
                  </button>
<button className="text-xs font-medium text-slate-500 hover:text-brand transition" type="button">
                    Change Default
                  </button>
</div>
</div>
</div>
</div>

<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs" data-purpose="regional-preferences-card" id="preferences">
<div className="border-b border-slate-100 pb-4 mb-5">
<h3 className="text-base font-bold text-slate-900">Regional &amp; Notification Preferences</h3>
<p className="text-xs text-slate-500">Configure language, currency display, and promotional notification triggers.</p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Display Language</label>
<select className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3">
<option>English (UK / Bangladesh Edition)</option>
<option>বাংলা (Bengali)</option>
</select>
</div>

<div>
<label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Currency</label>
<select className="w-full text-xs rounded-lg border-slate-300 focus:border-brand focus:ring-brand font-medium text-slate-900 py-2.5 px-3">
<option>BDT (৳) - Bangladeshi Taka</option>
<option>USD ($) - US Dollar</option>
</select>
</div>
</div>

<div className="space-y-4 pt-2">
<div className="flex items-center justify-between py-2 border-t border-slate-100">
<div>
<div className="text-xs font-bold text-slate-900">Flash Sale Drops &amp; Exclusive Voucher Codes</div>
<div className="text-[11px] text-slate-500">Receive weekly alerts on limited-time discounts for your preferred categories.</div>
</div>
<input defaultChecked className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand" type="checkbox" />
</div>
<div className="flex items-center justify-between py-2 border-t border-slate-100">
<div>
<div className="text-xs font-bold text-slate-900">Order Tracking &amp; Dispatch SMS Alerts</div>
<div className="text-[11px] text-slate-500">Instant SMS confirmation whenever your parcel is handed over to the courier.</div>
</div>
<input defaultChecked className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand" type="checkbox" />
</div>
<div className="flex items-center justify-between py-2 border-t border-slate-100">
<div>
<div className="text-xs font-bold text-slate-900">TechPoints Loyalty &amp; VIP Tier Updates</div>
<div className="text-[11px] text-slate-500">Monthly digests detailing point expiration, bonus tier multipliers, and free gifts.</div>
</div>
<input defaultChecked className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand" type="checkbox" />
</div>
</div>
</div>
</div>
</div>
</div>
</main>
<section className="bg-white border-y border-slate-200 py-6 my-4" data-purpose="trust-guarantee-strip">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">

<div className="flex items-center space-x-3.5">
<div className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">100% Authentic</h4>
<p className="text-[11px] text-slate-500">Official Brand Warranties</p>
</div>
</div>

<div className="flex items-center space-x-3.5">
<div className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">Fast Dispatch</h4>
<p className="text-[11px] text-slate-500">24-48 Hours in Dhaka</p>
</div>
</div>

<div className="flex items-center space-x-3.5">
<div className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">Secure Payments</h4>
<p className="text-[11px] text-slate-500">bKash, Cards &amp; COD</p>
</div>
</div>

<div className="flex items-center space-x-3.5">
<div className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center shrink-0">
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
</div>
<div>
<h4 className="text-xs font-bold text-slate-900">24/7 Tech Support</h4>
<p className="text-[11px] text-slate-500">Dedicated gadget specialists</p>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
