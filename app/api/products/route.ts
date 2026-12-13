import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ProductDoc } from "@/lib/models";
import { seedCatalog, serializeProduct } from "@/lib/server-catalog";
import { PRODUCTS } from "@/lib/products";

export async function GET() {
  try {
    await seedCatalog();
    await connectDB();
    const rows = await ProductDoc.find({ active: true }).sort({ createdAt: 1 });
    return NextResponse.json({ products: rows.map((r) => serializeProduct(r.toObject())) });
  } catch {
    return NextResponse.json({ products: PRODUCTS });
  }
}
