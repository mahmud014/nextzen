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
