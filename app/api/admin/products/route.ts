import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ProductDoc } from "@/lib/models";
import { seedCatalog, serializeProduct } from "@/lib/server-catalog";
import { requireAdmin } from "@/lib/admin-auth";

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  await seedCatalog();
  await connectDB();
  const rows = await ProductDoc.find({}).sort({ createdAt: 1 });
  return NextResponse.json({ products: rows.map((r) => serializeProduct(r.toObject())) });
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  if (!b.name || !Number(b.price)) {
    return NextResponse.json({ error: "Name and price required" }, { status: 400 });
  }
  await connectDB();
  const slug = slugify(b.slug || b.name);
  const exists = await ProductDoc.findOne({ slug });
  if (exists) return NextResponse.json({ error: "A product with this slug already exists" }, { status: 409 });
  const doc = await ProductDoc.create({
    slug,
    name: b.name,
    brand: b.brand ?? "",
    category: b.category ?? "Accessories",
    price: Number(b.price),
    oldPrice: Number(b.oldPrice ?? 0),
    rating: Number(b.rating ?? 4.5),
    reviews: Number(b.reviews ?? 0),
    emoji: b.emoji || "📦",
    features: Array.isArray(b.features) ? b.features : [],
    description: b.description ?? "",
    tags: Array.isArray(b.tags) ? b.tags : [],
    flash: Boolean(b.flash),
    sku: b.sku ?? "",
    stock: Number(b.stock ?? 50),
    active: b.active !== false,
  });
  return NextResponse.json({ product: serializeProduct(doc.toObject()) });
}

export async function PUT(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  if (!b.slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  await connectDB();
  const { slug, ...rest } = b;
  const doc = await ProductDoc.findOneAndUpdate({ slug }, rest, { new: true });
  if (!doc) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  return NextResponse.json({ product: serializeProduct(doc.toObject()) });
}

export async function DELETE(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Admin only" }, { status: 403 });
  const { slug } = await req.json().catch(() => ({}));
  if (!slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  await connectDB();
  await ProductDoc.deleteOne({ slug });
  return NextResponse.json({ ok: true });
}
