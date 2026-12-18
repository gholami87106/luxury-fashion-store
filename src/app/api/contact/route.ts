import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    await ensureDbReady();
    const body = await request.json();

    const fullName = String(body.fullName ?? "").trim();
    const contactInfo = String(body.contactInfo ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!fullName || fullName.length < 3) {
      return NextResponse.json(
        { error: "لطفاً نام و نام خانوادگی خود را وارد کنید." },
        { status: 400 }
      );
    }

    if (!contactInfo || contactInfo.length < 5) {
      return NextResponse.json(
        { error: "لطفاً شماره تماس یا ایمیل معتبر وارد کنید." },
        { status: 400 }
      );
    }

    if (!message || message.length < 8) {
      return NextResponse.json(
        { error: "متن پیام کوتاه است. لطفاً جزئیات پیام خود را بنویسید." },
        { status: 400 }
      );
    }

    await db.insert(contactMessages).values({
      fullName,
      contactInfo,
      subject: subject || "مشاوره استایل و فروش ویژه",
      message,
    });

    return NextResponse.json(
      {
        message:
          "پیام شما در بخش پشتیبانی اختصاصی FASHION ثبت شد. کارشناسان ما به‌زودی با شما تماس می‌گیرند.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "خطا در ارسال پیام. لطفاً مجدداً تلاش نمایید." },
      { status: 500 }
    );
  }
}
