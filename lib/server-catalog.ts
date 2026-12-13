import { connectDB } from "@/lib/db";
import { ProductDoc, Coupon, Setting } from "@/lib/models";
import { PRODUCTS, PRODUCT_SKU } from "@/lib/products";

export const DEFAULT_SETTINGS: Record<string, unknown> = {
  storeName: "NextZen",
  tagline: "Tech That Moves You Forward",
  hotline: "+880 1799-649027",
  deliveryCharge: 60,
  freeDeliveryThreshold: 5000,
  pointsPerTaka: 10,
  signupBonus: 150,
};

export async function seedCatalog() {
  await connectDB();
  const count = await ProductDoc.countDocuments();
  if (count === 0) {
    await ProductDoc.insertMany(
      PRODUCTS.map((p) => ({ ...p, sku: PRODUCT_SKU[p.slug] ?? "", stock: 50, active: true }))
    );
  }
  const coupons = await Coupon.countDocuments();
  if (coupons === 0) {
    await Coupon.create({ code: "WELCOME10", type: "percent", value: 10, minSubtotal: 0, active: true });
  }
}

export function serializeProduct(x: Record<string, unknown>) {
  return {
    slug: x.slug,
    name: x.name,
    brand: x.brand,
    category: x.category,
    price: x.price,
    oldPrice: x.oldPrice,
    rating: x.rating,
    reviews: x.reviews,
    emoji: x.emoji,
    tile: x.tile,
    features: x.features ?? [],
    description: x.description ?? "",
    tags: x.tags ?? [],
    flash: x.flash ?? false,
    sold: x.sold ?? 0,
    claimed: x.claimed ?? 0,
    sku: x.sku ?? "",
    stock: x.stock ?? 50,
    active: x.active ?? true,
  };
}

export async function getSettings() {
  await connectDB();
  const rows = await Setting.find({});
  const out: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  rows.forEach((r) => {
    const x = r.toObject();
    out[x.key] = x.value;
  });
  return out;
}
