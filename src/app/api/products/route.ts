import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";
import { asc, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureDbReady();
    const list = await db
      .select()
      .from(products)
      .orderBy(desc(products.isBestseller), asc(products.id));

    return NextResponse.json({ products: list });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "خطا در دریافت لیست محصولات از سرور." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDbReady();
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const subtitle = String(body.subtitle ?? "طرح نمونه استودیویی").trim();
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
        { error: "لطفاً نام معتبر برای محصول وارد کنید." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "قیمت محصول باید عددی بزرگ‌تر از صفر (به تومان) باشد." },
        { status: 400 }
      );
    }

    if (!image) {
      return NextResponse.json(
        { error: "انتخاب یا وارد کردن تصویر محصول الزامی است." },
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

    const colors =
      Array.isArray(body.colors) && body.colors.length > 0
        ? body.colors
        : [
            { name: "مشکی ابسیدین", hex: "#0F131A" },
            { name: "طلایی شامپاینی", hex: "#D4AF37" },
          ];

    const [created] = await db
      .insert(products)
      .values({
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
          `${name} با دوخت دقیق و طراحی لوکس از کالکشن اختصاصی FASHION (اطلاعات و قیمت نمونه نمایشی).`,
        sizes,
        colors,
        material,
        isBestseller,
        inStock,
        rating: "۴.۹",
      })
      .returning();

    return NextResponse.json(
      { product: created, message: "محصول جدید با موفقیت به فروشگاه اضافه شد." },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "خطا در ثبت محصول جدید." },
      { status: 500 }
    );
  }
}
