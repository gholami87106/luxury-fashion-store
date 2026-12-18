"use client";

import React from "react";
import { Crown, Percent, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ScrollReveal from "./ScrollReveal";

export default function DiscountBanner() {
  const { setOnlyDiscounted, setActiveCategory, setActiveGender } = useStore();

  const handleShopDiscount = () => {
    setActiveCategory("all");
    setActiveGender("all");
    setOnlyDiscounted(true);
    document
      .getElementById("catalog-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ScrollReveal>
        <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/45 bg-[#07090E] shadow-[0_25px_70px_-15px_rgba(212,175,55,0.18)]">
          {/* Background Image + Rich Obsidian & Gold Gradient */}
          <img
            src="/images/hero-1.jpg"
            alt="تخفیف ویژه تا ۵۰٪"
            className="absolute inset-0 w-full h-full object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090E] via-[#0B101B]/92 to-[#07090E]/95" />

          {/* Champagne Shimmer Orbs */}
          <div className="absolute -top-24 left-1/3 w-80 h-80 rounded-full bg-[#D4AF37]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 right-12 w-72 h-72 rounded-full bg-[#E5C76B]/12 blur-3xl pointer-events-none" />

          <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-right">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45">
                <Crown className="w-4 h-4 text-[#E5C76B]" />
                <span className="text-xs font-bold text-[#F0D78C] tracking-wider">
                  LIMITED VIP OFFER • پیشنهاد ویژه فصل
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-gold-gradient leading-tight">
                تخفیف ویژه تا ۵۰٪
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                منتخب‌ترین لباس‌های برند، پالتوها، کاپشن‌ها و اکسسوری‌های لوکس با شرایط استثنایی برای مدت محدود در دسترس شماست.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-4 shrink-0">
              <div className="px-6 py-3 rounded-2xl bg-[#0D1322]/90 border border-[#D4AF37]/30 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center">
                  <Percent className="w-5 h-5 text-[#E5C76B]" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">حراج اختصاصی کلکسیون</p>
                  <p className="text-sm font-extrabold text-white">
                    ارسال فوری به سراسر کشور
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShopDiscount}
                className="btn-gold px-9 py-4 rounded-xl text-sm sm:text-base inline-flex items-center gap-2 shadow-2xl"
              >
                <Sparkles className="w-4 h-4" />
                <span>همین حالا خرید کنید</span>
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
