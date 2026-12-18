import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDbReady();
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است." }, { status: 400 });
    }

    const [item] = await db
      .select()
      .from(products)
      .where(eq(products.id, productId))
      .limit(1);

    if (!item) {
      return NextResponse.json({ error: "محصول مورد نظر یافت نشد." }, { status: 404 });
    }

    return NextResponse.json({ product: item });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json({ error: "خطا در دریافت اطلاعات محصول." }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDbReady();
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است." }, { status: 400 });
    }

    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const subtitle = String(body.subtitle ?? "").trim();
    const category = String(body.category ?? "hoodies").trim();
    const gender = String(body.gender ?? "unisex").trim();
    const price = Number(body.price);
    const rawOriginal = body.originalPrice ? Number(body.originalPrice) : null;
    const image = String(body.image ?? "").trim();
    const description = String(body.description ?? "").trim();
    const material = String(body.material ?? "الیاف طبیعی پرمیوم").trim();
    const isBestseller = Boolean(body.isBestseller);
    const inStock = body.inStock !== false;

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "نام محصول نمی‌تواند خالی باشد." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "قیمت وارد شده معتبر نیست." },
        { status: 400 }
      );
    }

    if (!image) {
      return NextResponse.json(
        { error: "تصویر محصول الزامی است." },
        { status: 400 }
      );
    }

    const originalPrice =
      rawOriginal && Number.isFinite(rawOriginal) && rawOriginal > price
        ? Math.round(rawOriginal)
        : null;

    const discountPercent = originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

    const sizes: string[] = Array.isArray(body.sizes) && body.sizes.length > 0
      ? body.sizes.map((s: unknown) => String(s).trim()).filter(Boolean)
      : ["S", "M", "L", "XL"];

    const [updated] = await db
      .update(products)
      .set({
        name,
        subtitle: subtitle || "طرح نمونه استودیویی",
        category,
        gender,
        price: Math.round(price),
        originalPrice,
        discountPercent,
        image,
        gallery: [image],
        description:
          description ||
          `${name} با طراحی لوکس و کیفیت ممتاز (اطلاعات و قیمت نمونه نمایشی).`,
        sizes,
        material,
        isBestseller,
        inStock,
      })
      .where(eq(products.id, productId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "محصول مورد نظر یافت نشد." }, { status: 404 });
    }

    return NextResponse.json({
      product: updated,
      message: "اطلاعات محصول با موفقیت ویرایش شد.",
    });
  } catch (error) {
    console.error("PUT /api/products/[id] error:", error);
    return NextResponse.json({ error: "خطا در ویرایش محصول." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDbReady();
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "شناسه محصول نامعتبر است." }, { status: 400 });
    }

    const [deleted] = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "محصول مورد نظر یافت نشد." }, { status: 404 });
    }

    return NextResponse.json({
      message: `«${deleted.name}» از فهرست محصولات حذف شد.`,
    });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json({ error: "خطا در حذف محصول." }, { status: 500 });
  }
}
