import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: "" },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    points: { type: Number, default: 0 },
    profile: {
      address: { type: String, default: "" },
      city: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const orderItemSchema = new Schema(
  {
    name: String,
    price: Number,
    qty: Number,
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    orderId: { type: String, required: true, unique: true },
    email: { type: String, required: true, lowercase: true },
    items: [orderItemSchema],
    subtotal: Number,
    discount: { type: Number, default: 0 },
    coupon: { type: String, default: "" },
    delivery: Number,
    total: Number,
    payment: String,
    name: String,
    phone: String,
    address: String,
    status: { type: String, default: "Processing" },
    pointsEarned: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const User =
  mongoose.models.User || mongoose.model("User", userSchema);
export const Order =
  mongoose.models.Order || mongoose.model("Order", orderSchema);

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    brand: { type: String, default: "" },
    category: { type: String, default: "Accessories" },
    price: { type: Number, required: true },
    oldPrice: { type: Number, default: 0 },
    rating: { type: Number, default: 4.5 },
    reviews: { type: Number, default: 0 },
    emoji: { type: String, default: "📦" },
    tile: { type: String, default: "from-orange-50 to-amber-100" },
    features: { type: [String], default: [] },
    description: { type: String, default: "" },
    tags: { type: [String], default: [] },
    flash: { type: Boolean, default: false },
    sold: { type: Number, default: 0 },
    claimed: { type: Number, default: 0 },
    sku: { type: String, default: "" },
    stock: { type: Number, default: 50 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const CouponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    type: { type: String, enum: ["percent", "fixed"], default: "percent" },
    value: { type: Number, required: true },
    minSubtotal: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const ProductDoc =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);
export const Coupon =
  mongoose.models.Coupon || mongoose.model("Coupon", CouponSchema);
export const Setting =
  mongoose.models.Setting || mongoose.model("Setting", SettingSchema);
