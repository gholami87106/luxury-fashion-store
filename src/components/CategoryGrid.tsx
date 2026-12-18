"use client";

import React from "react";
import { ArrowUpLeft } from "lucide-react";
import { CATEGORY_CARDS } from "@/lib/sample-data";
import { useStore } from "@/context/StoreContext";
import ScrollReveal from "./ScrollReveal";

export default function CategoryGrid() {
  const { activeCategory, setActiveCategory, setActiveGender, setOnlyDiscounted } =
    useStore();

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    setActiveGender("all");
    setOnlyDiscounted(false);
    document
      .getElementById("catalog-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#D4AF37] tracking-wider">
              CATEGORIES • دسته‌بندی‌های منتخب
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
              دسته‌بندی محصولات لوکس
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            با انتخاب هر دسته‌بندی، کلکسیون اختصاصی همان استایل را با فیلتر هوشمند مشاهده کنید.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORY_CARDS.map((cat, idx) => {
          const isSelected = activeCategory === cat.id;
          return (
            <ScrollReveal key={cat.id} delayMs={idx * 80}>
              <button
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`group relative w-full h-80 sm:h-88 rounded-2xl overflow-hidden text-right border transition-all duration-500 block ${
                  isSelected
                    ? "border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.28)]"
                    : "border-white/10 hover:border-[#D4AF37]/60 hover:-translate-y-1.5"
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Gradient Veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/45 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                {/* Top Corner Icon */}
                <div className="absolute top-4 left-4 w-9 h-9 rounded-xl bg-[#07090E]/70 border border-white/15 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] text-slate-200 group-hover:text-[#07090E] backdrop-blur-md flex items-center justify-center transition-all duration-300">
                  <ArrowUpLeft className="w-4 h-4" />
                </div>

                {/* Card Bottom Copy */}
                <div className="absolute inset-x-0 bottom-0 p-5 space-y-1.5">
                  <span className="inline-block text-[11px] font-semibold text-[#E5C76B] tracking-wide">
                    {cat.countLabel}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-[#F0D78C] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-300/85 line-clamp-1">
                    {cat.subtitle}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
