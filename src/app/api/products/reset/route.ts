import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";
import { INITIAL_SAMPLE_PRODUCTS } from "@/lib/sample-data";
import { asc, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await ensureDbReady();
    await db.delete(products);
    await db.insert(products).values(INITIAL_SAMPLE_PRODUCTS);

    const list = await db
      .select()
      .from(products)
      .orderBy(desc(products.isBestseller), asc(products.id));

    return NextResponse.json({
      products: list,
      message: "محصولات نمونه پیش‌فرض با موفقیت بازنشانی شدند.",
    });
  } catch (error) {
    console.error("POST /api/products/reset error:", error);
    return NextResponse.json(
      { error: "خطا در بازنشانی محصولات نمونه." },
      { status: 500 }
    );
  }
}
