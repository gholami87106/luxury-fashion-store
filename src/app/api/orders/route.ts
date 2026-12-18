import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders, type OrderItemRecord } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureDbReady();
    const list = await db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(50);

    return NextResponse.json({ orders: list });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json({ error: "خطا در دریافت سفارش‌ها." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDbReady();
    const body = await request.json();

    const customerName = String(body.customerName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const city = String(body.city ?? "").trim();
    const address = String(body.address ?? "").trim();
    const postalCode = String(body.postalCode ?? "").trim();
    const notes = String(body.notes ?? "").trim();
    const items: OrderItemRecord[] = Array.isArray(body.items) ? body.items : [];
    const discountSaved = Math.max(0, Math.round(Number(body.discountSaved ?? 0)));

    if (!customerName || customerName.length < 3) {
      return NextResponse.json(
        { error: "لطفاً نام و نام خانوادگی تحویل‌گیرنده را به‌طور کامل وارد کنید." },
        { status: 400 }
      );
    }

    if (!/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: "شماره موبایل باید ۱۱ رقمی و با ۰۹ شروع شود (مانند 09123456789)." },
        { status: 400 }
      );
    }

    if (!city || city.length < 2) {
      return NextResponse.json(
        { error: "لطفاً نام استان و شهر مقصد را وارد کنید." },
        { status: 400 }
      );
    }

    if (!address || address.length < 10) {
      return NextResponse.json(
        { error: "لطفاً نشانی دقیق پستی (حداقل ۱۰ کاراکتر) را وارد نمایید." },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(postalCode)) {
      return NextResponse.json(
        { error: "کد پستی باید دقیقاً ۱۰ رقم بدون خط تیره باشد." },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { error: "سبد خرید شما خالی است." },
        { status: 400 }
      );
    }

    const calculatedTotal = items.reduce(
      (sum, item) => sum + Math.round(Number(item.price)) * Math.max(1, Number(item.quantity)),
      0
    );

    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const trackingCode = `FSH-${randomDigits}`;

    const [created] = await db
      .insert(orders)
      .values({
        trackingCode,
        customerName,
        phone,
        email,
        city,
        address,
        postalCode,
        notes,
        items,
        totalAmount: calculatedTotal,
        discountSaved,
        status: "ثبت شده • در حال آماده‌سازی VIP",
      })
      .returning();

    return NextResponse.json(
      {
        order: created,
        message: `سفارش شما با کد رهگیری ${trackingCode} با موفقیت ثبت شد.`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "خطا در ثبت نهایی سفارش. لطفاً دوباره تلاش کنید." },
      { status: 500 }
    );
  }
}
