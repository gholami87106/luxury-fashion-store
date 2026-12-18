import { NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";
import { eq } from "drizzle-orm";
import crypto from "crypto";

export const dynamic = "force-dynamic";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(`fashion_luxury_${password}`).digest("hex");
}

function isValidIdentifier(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const irPhoneRegex = /^09\d{9}$/;
  return emailRegex.test(value) || irPhoneRegex.test(value);
}

export async function POST(request: Request) {
  try {
    await ensureDbReady();
    const body = await request.json();
    const mode = body.mode === "register" ? "register" : "login";
    const fullName = String(body.fullName ?? "").trim();
    const identifier = String(body.identifier ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!identifier || !isValidIdentifier(identifier)) {
      return NextResponse.json(
        { error: "لطفاً یک ایمیل معتبر یا شماره موبایل ۱۱ رقمی (با شروع ۰۹) وارد کنید." },
        { status: 400 }
      );
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        { error: "رمز عبور باید حداقل ۶ کاراکتر باشد." },
        { status: 400 }
      );
    }

    if (mode === "register") {
      if (!fullName || fullName.length < 3) {
        return NextResponse.json(
          { error: "لطفاً نام و نام خانوادگی کامل خود را وارد کنید (حداقل ۳ حرف)." },
          { status: 400 }
        );
      }

      const [existing] = await db
        .select()
        .from(users)
        .where(eq(users.identifier, identifier))
        .limit(1);

      if (existing) {
        return NextResponse.json(
          { error: "این شماره موبایل یا ایمیل قبلاً ثبت شده است. لطفاً وارد شوید." },
          { status: 409 }
        );
      }

      const [created] = await db
        .insert(users)
        .values({
          fullName,
          identifier,
          passwordHash: hashPassword(password),
          role: "customer",
        })
        .returning();

      return NextResponse.json(
        {
          user: {
            id: created.id,
            fullName: created.fullName,
            identifier: created.identifier,
            role: created.role,
          },
          message: `${created.fullName} عزیز، عضویت شما در کلاب مشتریان FASHION با موفقیت انجام شد.`,
        },
        { status: 201 }
      );
    }

    const [found] = await db
      .select()
      .from(users)
      .where(eq(users.identifier, identifier))
      .limit(1);

    if (!found || found.passwordHash !== hashPassword(password)) {
      return NextResponse.json(
        { error: "اطلاعات ورود اشتباه است یا حسابی با این مشخصات یافت نشد." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      user: {
        id: found.id,
        fullName: found.fullName,
        identifier: found.identifier,
        role: found.role,
      },
      message: `${found.fullName} عزیز، خوش آمدید!`,
    });
  } catch (error) {
    console.error("POST /api/auth error:", error);
    return NextResponse.json(
      { error: "خطایی در فرآیند احراز هویت رخ داد." },
      { status: 500 }
    );
  }
}
