export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  emoji: string;
  tile: string;
  features: string[];
  description: string;
  tags: string[];
  flash?: boolean;
  sold?: number;
  claimed?: number;
};

export const PRODUCTS: Product[] = [
  {
    slug: "ugreen-65w-gan-fast-charger",
    name: "UGREEN 65W GaN Fast Charger (3-Port USB-C & USB-A Fast Adapter)",
    brand: "UGREEN",
    category: "Chargers",
    price: 2490,
    oldPrice: 3290,
    rating: 4.9,
    reviews: 128,
    emoji: "🔌",
    tile: "from-orange-50 to-amber-100",
    features: ["3-Port Type-C & USB-A", "Foldable Pins", "PD 3.0 Fast Charging"],
    description:
      "Charge a laptop, phone and tablet at the same time with GaN III technology. The 65W output fast-charges a MacBook or any USB-C laptop, while the compact foldable design fits any travel bag.",
    tags: ["trending", "best"],
    flash: true,
    sold: 118,
    claimed: 78,
  },
  {
    slug: "anker-powercore-20000mah",
    name: "Anker PowerCore 20,000mAh PD Fast-Charging Power Bank",
    brand: "Anker",
    category: "Power Banks",
    price: 3950,
    oldPrice: 4600,
    rating: 4.8,
    reviews: 145,
    emoji: "🔋",
    tile: "from-sky-50 to-blue-100",
    features: ["20W Power Delivery", "Dual USB Output", "Airline Approved"],
    description:
      "A huge 20,000mAh capacity that charges an average phone 4-5 times. Power Delivery fast charging, dual output and Anker's MultiProtect safety system in a travel-ready body.",
    tags: ["trending", "best"],
  },
  {
    slug: "apple-airpods-pro-2nd-gen",
    name: "Apple AirPods Pro (2nd Gen) with USB-C MagSafe Charging Case",
    brand: "Apple",
    category: "Audio",
    price: 18990,
    oldPrice: 24500,
    rating: 4.9,
    reviews: 128,
    emoji: "🎧",
    tile: "from-slate-50 to-gray-200",
    features: ["Active Noise Cancellation", "Adaptive Audio", "H2 Chip"],
    description:
      "Up to 2x more noise cancelling than the previous generation, adaptive transparency and personalised spatial audio. USB-C MagSafe case with up to 30 hours of total listening time.",
    tags: ["trending"],
    flash: true,
    sold: 42,
    claimed: 84,
  },
  {
    slug: "baseus-blade-100w-power-bank",
    name: "Baseus Blade 100W Ultra-Thin Laptop Power Bank (20000mAh)",
    brand: "Baseus",
    category: "Power Banks",
    price: 5490,
    oldPrice: 6500,
    rating: 4.7,
    reviews: 89,
    emoji: "🔋",
    tile: "from-violet-50 to-purple-100",
    features: ["100W Laptop PD", "Digital Status Screen", "18mm Slim Design"],
    description:
      "A laptop-grade 100W power bank only 18mm thin. Dual Type-C and dual USB ports with a smart digital display showing remaining power, voltage and current in real time.",
    tags: ["new"],
  },
  {
    slug: "ugreen-nexode-100w-desktop-charger",
    name: "UGREEN Nexode 100W 4-Port GaN Desktop Charger Adapter",
    brand: "UGREEN",
    category: "Chargers",
    price: 4890,
    oldPrice: 5800,
    rating: 4.9,
    reviews: 176,
    emoji: "🔌",
    tile: "from-orange-50 to-red-100",
    features: ["3 USB-C + 1 USB-A", "MacBook Pro Fast Charging", "GaN II Technology"],
    description:
      "One desktop station for everything: 100W total output across 4 ports fast-charges two laptops and two phones together, with intelligent power distribution and full safety protection.",
    tags: ["trending", "best"],
  },
  {
    slug: "amazfit-active-smartwatch",
    name: "Amazfit Active Smartwatch 1.75\" HD AMOLED Bluetooth Calling",
    brand: "Amazfit",
    category: "Wearables",
    price: 7490,
    oldPrice: 9800,
    rating: 4.6,
    reviews: 73,
    emoji: "⌚",
    tile: "from-emerald-50 to-teal-100",
    features: ["AI Fitness Coach", "5 ATM Waterproof", "Heart & SpO2 Tracking"],
    description:
      "A bright 1.75-inch AMOLED display, Bluetooth calling and up to 14 days of battery life. Tracks heart rate, SpO2, sleep and 120+ sport modes with an AI-powered fitness coach.",
    tags: ["new"],
    flash: true,
    sold: 37,
    claimed: 62,
  },
  {
    slug: "jbl-tune-230nc-earbuds",
    name: "JBL Tune 230NC TWS True Wireless Earbuds with Pure Bass Sound",
    brand: "JBL",
    category: "Audio",
    price: 6290,
    oldPrice: 7500,
    rating: 4.7,
    reviews: 95,
    emoji: "🎧",
    tile: "from-rose-50 to-pink-100",
    features: ["JBL Pure Bass Sound", "40 Hours Playtime", "IPX4 Water Resistant"],
    description:
      "Active noise cancelling with JBL's signature Pure Bass sound, 4 microphones for crystal-clear calls and up to 40 hours of combined playtime with the charging case.",
    tags: ["trending"],
  },
  {
    slug: "logitech-mx-master-3s",
    name: "Logitech MX Master 3S Performance Wireless Mouse",
    brand: "Logitech",
    category: "Accessories",
    price: 10990,
    oldPrice: 12500,
    rating: 4.8,
    reviews: 167,
    emoji: "🖱️",
    tile: "from-slate-50 to-slate-200",
    features: ["8K DPI Sensor", "Quiet Clicks", "70-Day Battery Life"],
    description:
      "The master series mouse for creators and coders: an 8K DPI sensor that tracks even on glass, quiet clicks, MagSpeed scrolling and Flow cross-computer control.",
    tags: ["best"],
  },
  {
    slug: "baseus-blade-magnetic-10000mah",
    name: "Baseus Blade Magnetic 10000mAh Wireless Power Bank (20W PD)",
    brand: "Baseus",
    category: "Power Banks",
    price: 3290,
    oldPrice: 4800,
    rating: 4.8,
    reviews: 94,
    emoji: "🧲",
    tile: "from-indigo-50 to-blue-100",
    features: ["MagSafe Magnetic Snap", "Wireless 15W + Wired 20W PD", "10,000mAh Capacity"],
    description:
      "Snaps perfectly onto MagSafe iPhones for wireless charging on the go, with a 20W wired PD option when you need speed. Slim metal body with a smart digital display.",
    tags: ["new"],
    flash: true,
    sold: 61,
    claimed: 92,
  },
  {
    slug: "anker-511-nano-3-30w",
    name: "Anker 511 Charger (Nano 3, 30W) USB-C Fast Charger",
    brand: "Anker",
    category: "Chargers",
    price: 1690,
    oldPrice: 2100,
    rating: 4.7,
    reviews: 88,
    emoji: "🔌",
    tile: "from-cyan-50 to-sky-100",
    features: ["30W GaN Charging", "Ultra Compact", "ActiveShield Safety"],
    description:
      "A charger the size of a coin that delivers 30W — enough to fast-charge an iPhone or Galaxy to 50% in under 30 minutes. GaN technology with ActiveShield temperature control.",
    tags: ["new"],
  },
  {
    slug: "baseus-adaman-65w-20000mah",
    name: "Baseus Adaman 65W 20,000mAh Metal Power Bank",
    brand: "Baseus",
    category: "Power Banks",
    price: 3950,
    oldPrice: 4600,
    rating: 4.6,
    reviews: 77,
    emoji: "🔋",
    tile: "from-zinc-50 to-neutral-200",
    features: ["65W Two-Way Fast Charge", "Metal Body", "Digital Display"],
    description:
      "Premium metal-body power bank with 65W output — strong enough for laptops — and a digital battery display. Charges three devices at once with full protection.",
    tags: ["trending"],
  },
  {
    slug: "anker-543-usb-c-cable-140w",
    name: "Anker 543 USB-C to USB-C Cable (140W) Braided Fast Charging Cable",
    brand: "Anker",
    category: "Accessories",
    price: 990,
    oldPrice: 1250,
    rating: 4.8,
    reviews: 156,
    emoji: "🔗",
    tile: "from-amber-50 to-yellow-100",
    features: ["140W Fast Charging", "Braided Nylon", "4.8A High Current"],
    description:
      "A rugged braided USB-C cable rated for 140W — fast-charge even a 16-inch MacBook Pro. Built to survive 35,000+ bends with a lifetime-feel braided nylon jacket.",
    tags: ["best"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function discountPct(p: Product): number {
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}

export function formatBDT(n: number): string {
  return "৳ " + n.toLocaleString("en-US");
}

export const CATEGORIES: string[] = Array.from(
  new Set(PRODUCTS.map((p) => p.category))
);

export const BRANDS: string[] = Array.from(
  new Set(PRODUCTS.map((p) => p.brand))
);

export const CATEGORY_EMOJI: Record<string, string> = {
  Chargers: "🔌",
  "Power Banks": "🔋",
  Audio: "🎧",
  Wearables: "⌚",
  Accessories: "🖱️",
  Cameras: "📷",
};

export function categoryCount(category: string): number {
  return PRODUCTS.filter((p) => p.category === category).length;
}

/** Technical specifications shown as a table on the product page. */
export const PRODUCT_SPECS: Record<string, [string, string][]> = {
  "ugreen-65w-gan-fast-charger": [
    ["Total Output", "65W Max"],
    ["Ports", "2 × USB-C, 1 × USB-A"],
    ["Technology", "GaN II (Gallium Nitride)"],
    ["Fast-Charge Protocols", "USB PD 3.0, QC 4.0+, PPS"],
    ["Input", "100–240V ~ 50/60Hz"],
    ["Safety", "Over-voltage, over-current, short-circuit & temperature protection"],
    ["Best For", "Laptops, tablets & phones"],
  ],
  "anker-powercore-20000mah": [
    ["Capacity", "20,000mAh"],
    ["Output", "Up to 22.5W fast charging"],
    ["Ports", "1 × USB-C, 1 × USB-A"],
    ["Battery Type", "High-density Lithium-Polymer"],
    ["Recharge Time", "≈ 6.5 hours via USB-C"],
    ["Safety", "MultiProtect safety system"],
    ["Extras", "Trickle-charging mode for earbuds & small gadgets"],
  ],
  "apple-airpods-pro-2nd-gen": [
    ["Chip", "Apple H2"],
    ["Noise Control", "Active Noise Cancellation (up to 2× more) + Adaptive Transparency"],
    ["Battery (Earbuds)", "Up to 6 hours"],
    ["Battery (with Case)", "Up to 30 hours total"],
    ["Case", "MagSafe charging case (USB-C) with speaker & lanyard loop"],
    ["Water Resistance", "IP54 dust & sweat resistant"],
    ["Bluetooth", "5.3"],
  ],
  "baseus-blade-100w-power-bank": [
    ["Capacity", "20,000mAh"],
    ["Max Output", "100W USB-C PD"],
    ["Ports", "2 × USB-C, 2 × USB-A"],
    ["Display", "Smart digital battery & wattage display"],
    ["Design", "Ultra-slim ≈ 18mm body"],
    ["Recharge", "≈ 1.5 hours with a 65W+ PD charger"],
    ["Best For", "Laptops (MacBook Pro/Air), tablets & phones"],
  ],
  "ugreen-nexode-100w-desktop-charger": [
    ["Total Output", "100W Max"],
    ["Ports", "3 × USB-C, 1 × USB-A"],
    ["Technology", "GaN II"],
    ["Fast-Charge Protocols", "USB PD 3.1, QC 4.0+, PPS"],
    ["Input", "100–240V ~ 50/60Hz"],
    ["Safety", "Thermal Guard temperature protection"],
    ["Best For", "A laptop + 3 more devices at the same time"],
  ],
  "amazfit-active-smartwatch": [
    ["Display", "1.75\" HD AMOLED"],
    ["Battery Life", "Up to 14 days (typical use)"],
    ["Positioning", "Built-in GPS (5 satellite systems)"],
    ["Health Tracking", "Heart rate, SpO₂, stress, sleep & cycle tracking"],
    ["Water Resistance", "5 ATM"],
    ["Sports Modes", "120+ modes with smart recognition"],
    ["Compatibility", "Android & iOS (Zepp App)"],
  ],
  "jbl-tune-230nc-earbuds": [
    ["Driver", "6mm dynamic — JBL Pure Bass Sound"],
    ["Noise Control", "Adaptive Noise Cancelling + Smart Ambient"],
    ["Battery", "Up to 10h (buds) + 30h (case) = 40h total"],
    ["Water Resistance", "IPX4 sweat & splash proof"],
    ["Bluetooth", "5.2"],
    ["Calls", "4 microphones for clear voice calls"],
    ["Quick Charge", "10 minutes = 2 hours playback"],
  ],
  "logitech-mx-master-3s": [
    ["Sensor", "Darkfield 8,000 DPI — works even on glass"],
    ["Battery", "Up to 70 days per charge (USB-C)"],
    ["Connectivity", "Bluetooth + Logi Bolt USB receiver"],
    ["Multi-Device", "Up to 3 devices, Flow cross-computer control"],
    ["Scroll Wheel", "MagSpeed electromagnetic — 1,000 lines per second"],
    ["Clicks", "Quiet Clicks — 90% less click noise"],
    ["Compatibility", "Windows, macOS, Linux, ChromeOS"],
  ],
  "baseus-blade-magnetic-10000mah": [
    ["Capacity", "10,000mAh"],
    ["Wired Output", "20W USB-C PD"],
    ["Wireless Output", "15W magnetic snap charging"],
    ["Ports", "1 × USB-C (input/output)"],
    ["Design", "Slim card-style body, strong magnetic alignment"],
    ["Display", "LED battery indicator"],
    ["Best For", "iPhone MagSafe series & Android fast charging"],
  ],
  "anker-511-nano-3-30w": [
    ["Max Output", "30W"],
    ["Port", "1 × USB-C"],
    ["Technology", "GaN with ActiveShield 2.0 safety system"],
    ["Design", "Ultra-compact with foldable prongs"],
    ["Fast-Charge Protocols", "USB PD & PPS (full-speed Samsung charging)"],
    ["Input", "100–240V"],
    ["Best For", "Phones, tablets & lightweight laptops"],
  ],
  "baseus-adaman-65w-20000mah": [
    ["Capacity", "20,000mAh"],
    ["Max Output", "65W USB-C PD — charges laptops"],
    ["Ports", "1 × USB-C, 2 × USB-A"],
    ["Body", "Premium aluminium-alloy metal shell"],
    ["Display", "Digital battery percentage display"],
    ["Input", "USB-C fast recharging"],
    ["Safety", "Over-charge, over-heat & short-circuit protection"],
  ],
  "anker-543-usb-c-cable-140w": [
    ["Length", "6 ft (1.8 m)"],
    ["Power Support", "Up to 140W USB-C PD fast charging"],
    ["Data Transfer", "Up to 480 Mbps"],
    ["Material", "Double-braided nylon, dirt-resistant finish"],
    ["Durability", "Rated for 20,000+ bends"],
    ["Connector", "USB-C to USB-C"],
    ["Compatibility", "All USB-C phones, tablets & laptops"],
  ],
};

/** SKU codes shown on the product page (per the design mock). */
export const PRODUCT_SKU: Record<string, string> = {
  "ugreen-65w-gan-fast-charger": "UG-GAN65-BLK",
  "anker-powercore-20000mah": "AN-PC20K-BLK",
  "apple-airpods-pro-2nd-gen": "AP-APP2-WHT",
  "baseus-blade-100w-power-bank": "BS-BLD100-GRY",
  "ugreen-nexode-100w-desktop-charger": "UG-NXD100-BLK",
  "amazfit-active-smartwatch": "AZ-ACT-BLK",
  "jbl-tune-230nc-earbuds": "JBL-T230NC-BLK",
  "logitech-mx-master-3s": "LG-MXM3S-GRP",
  "baseus-blade-magnetic-10000mah": "BS-MAG10K-BLK",
  "anker-511-nano-3-30w": "AN-NANO30-WHT",
  "baseus-adaman-65w-20000mah": "BS-ADM65-BLK",
  "anker-543-usb-c-cable-140w": "AN-543C-6FT",
};

/** Long product-page titles (design mock wording), keyed by slug. */
export const PRODUCT_TITLES: Record<string, string> = {
  "ugreen-65w-gan-fast-charger":
    "UGREEN 65W GaN Fast Charger (3-Port USB-C & USB-A Desktop & Travel Adapter)",
};

/** Design-mock highlight bullets: [bold lead, rest] pairs. */
export const PRODUCT_HIGHLIGHTS: Record<string, [string, string][]> = {
  "ugreen-65w-gan-fast-charger": [
    ["65W Max High-Speed Fast Charging:", " Powers MacBook Pro 13\" from 0 to 100% in 1.8 hrs."],
    ["Latest GaN III Technology:", " 50% more compact footprint and runs cooler during heavy loads."],
    ["3 Multi-Device Ports:", " 2x USB-C PD 3.0 + 1x USB-A QC 4.0 with Smart Power Distribution."],
    ["Safety Certified:", " Includes Over-Voltage Protection and TempGuard™ 2.0 thermal monitoring."],
  ],
};

/** Variant selector groups (design mock), keyed by slug. */
export const PRODUCT_VARIANTS: Record<
  string,
  { label: string; selected: string; options: { label: string; dot?: string }[] }[]
> = {
  "ugreen-65w-gan-fast-charger": [
    {
      label: "Color",
      selected: "Space Gray / Matte Black",
      options: [
        { label: "Space Gray", dot: "bg-slate-800" },
        { label: "Glacier White", dot: "bg-white" },
      ],
    },
    {
      label: "Plug Variant",
      selected: "UK 3-Pin (Standard BD)",
      options: [{ label: "UK 3-Pin (Standard)" }, { label: "US Foldable 2-Pin" }],
    },
  ],
};

/** Social proof numbers from the design mock, keyed by slug. */
export const PRODUCT_SOCIAL: Record<string, { sold: string; questions: number }> = {
  "ugreen-65w-gan-fast-charger": { sold: "1,420+", questions: 46 },
};
