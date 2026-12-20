"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Crown,
  Database,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const PORTFOLIO_HIGHLIGHTS = [
  {
    icon: Crown,
    title: "طراحی لوکس و اختصاصی UI/UX",
    description:
      "پالت رنگی مشکی ابسیدین، سرمه‌ای تیره و طلایی شامپاینی با افکت‌های شیشه‌ای (Glassmorphism) و تایپوگرافی استاندارد فارسی.",
    href: "/",
    cta: "مشاهده صفحه اصلی فروشگاه",
  },
  {
    icon: ShoppingBag,
    title: "سبد خرید، علاقه‌مندی و ثبت سفارش واقعی",
    description:
      "محاسبه خودکار مجموع قیمت و سود تخفیف، ذخیره پایدار اطلاعات و صدور کد رهگیری سفارش در پایگاه داده.",
    href: "/products/1",
    cta: "تست صفحه محصول و خرید",
  },
  {
    icon: LayoutDashboard,
    title: "پنل مدیریت محصولات و سفارش‌ها",
    description:
      "امکان افزودن لباس جدید، ویرایش آنی قیمت‌ها و مشخصات، حذف محصول و مشاهده سفارش‌های ثبت‌شده خریداران.",
    href: "/admin",
    cta: "ورود به پنل مدیریت (Admin)",
  },
  {
    icon: Database,
    title: "معماری فول‌استک با PostgreSQL",
    description:
      "پیاده‌سازی کامل با Next.js، TypeScript، Tailwind CSS و پایگاه داده PostgreSQL به همراه API اختصاصی.",
    href: "/contact",
    cta: "تست فرم ارتباط و پشتیبانی",
  },
];

export default function DemoShowcasePage() {
  const { showToast, setIsCartOpen, openAuthModal } = useStore();
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} با موفقیت کپی شد.`, "success");
    } catch {
      showToast(text, "info");
    }
  };

  const clientPitchMessage = `سلام و وقت بخیر 🌟
نمونه‌کار فروشگاه اینترنتی لوکس پوشاک (FASHION – LUXURY STYLE) با طراحی اختصاصی و امکانات کامل فروشگاهی آماده بازدید شماست:

🔗 لینک مشاهده آنلاین سایت:
${origin || ""}

✨ امکانات فعال جهت تست آنلاین:
• اسلایدر حرفه‌ای، جستجوی زنده، فیلتر دسته‌بندی و مرتب‌سازی قیمت
• افزودن به سبد خرید، لیست علاقه‌مندی‌ها و ثبت سفارش با کد رهگیری
• نسخه کاملاً ریسپانسیو موبایل، تبلت و دسکتاپ
• پنل مدیریت جهت افزودن و ویرایش آنلاین محصولات و قیمت‌ها:
${origin ? `${origin}/admin` : "/admin"}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 animate-page-enter">
      {/* Hero Showcase Banner */}
      <div className="relative rounded-3xl glass-gold-card p-7 sm:p-12 overflow-hidden text-center space-y-5">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45">
          <Sparkles className="w-4 h-4 text-[#E5C76B]" />
          <span className="text-xs font-bold text-[#F0D78C] tracking-wider">
            PORTFOLIO SHOWCASE • معرفی رسمی نمونه‌کار
          </span>
        </div>

        <h1 className="relative z-10 text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
          فروشگاه اینترنتی لباس برند و لوکس{" "}
          <span className="text-gold-gradient font-luxury">FASHION</span>
        </h1>

        <p className="relative z-10 text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          این پروژه یک وب‌اپلیکیشن فروشگاهی کامل، مدرن و واکنش‌گرا است که تمامی بخش‌های آن از جستجوی زنده و سبد خرید تا ثبت سفارش و پنل مدیریت محصولات به صورت واقعی و آنلاین کار می‌کنند.
        </p>

        <div className="relative z-10 pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="btn-gold px-8 py-3.5 rounded-xl text-sm inline-flex items-center gap-2"
          >
            <span>مشاهده زنده فروشگاه اصلی</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <Link
            href="/admin"
            className="px-6 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-[#D4AF37]/40 text-xs sm:text-sm font-bold text-[#F0D78C] transition-all"
          >
            مشاهده پنل مدیریت محصولات
          </Link>
        </div>
      </div>

      {/* Interactive Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-3xl glass-panel p-6 sm:p-7 flex flex-col justify-between space-y-5 border border-white/10 hover:border-[#D4AF37]/45 transition-all"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#E5C76B]" />
                </div>
                <h2 className="text-lg font-extrabold text-white">{item.title}</h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-7">
                  {item.description}
                </p>
              </div>

              <Link
                href={item.href}
                className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#07090E] border border-white/10 hover:border-[#D4AF37]/50 text-xs font-bold text-[#E5C76B] transition-all"
              >
                <span>{item.cta}</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Quick Interactive Modals Test Bar */}
      <div className="rounded-3xl glass-panel p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center lg:text-right">
          <h3 className="text-base sm:text-lg font-extrabold text-white">
            تست سریع پنجره‌های تعاملی همین صفحه
          </h3>
          <p className="text-xs text-slate-400">
            بدون خروج از این صفحه می‌توانید کشوی سبد خرید و فرم عضویت/ورود را آزمایش کنید:
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold text-[#F0D78C] hover:bg-[#D4AF37] hover:text-[#07090E] transition-all"
          >
            باز کردن کشوی سبد خرید
          </button>
          <button
            type="button"
            onClick={() => openAuthModal("register")}
            className="px-5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs font-bold text-slate-200 hover:border-[#D4AF37]/50 transition-all"
          >
            تست فرم ورود و ثبت‌نام
          </button>
        </div>
      </div>

      {/* Ready-to-Send Client Link & Pitch Copy Box */}
      <div className="rounded-3xl glass-gold-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-white">
              متن و لینک آماده ارسال برای مشتری (تلگرام / واتساپ)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              کافی است دکمه کپی را بزنید و مستقیم برای کارفرما یا مشتری ارسال کنید.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {origin && (
              <button
                type="button"
                onClick={() => copyText(origin, "لینک اصلی سایت")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-bold text-white hover:border-[#D4AF37]"
              >
                <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>کپی فقط لینک</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => copyText(clientPitchMessage, "متن معرفی نمونه‌کار")}
              className="btn-gold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>کپی متن کامل معرفی + لینک</span>
            </button>
          </div>
        </div>

        <pre className="p-4 rounded-2xl bg-[#07090E] border border-white/10 text-xs text-slate-300 whitespace-pre-wrap leading-7 font-sans overflow-x-auto">
          {clientPitchMessage}
        </pre>

        <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-[#D4AF37]" />
            <span>سازگار با موبایل، تبلت و دسکتاپ</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>گواهی امن HTTPS فعال</span>
          </span>
        </div>
      </div>
    </div>
  );
}
