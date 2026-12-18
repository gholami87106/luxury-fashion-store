"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  Flame,
  RotateCcw,
  Search,
  Settings2,
  SlidersHorizontal,
} from "lucide-react";
import { useStore, type SortOption } from "@/context/StoreContext";
import { CATEGORY_LABELS, toPersianDigits } from "@/lib/sample-data";
import ProductCard from "./ProductCard";
import ScrollReveal from "./ScrollReveal";

export default function CatalogSection() {
  const {
    products,
    loadingProducts,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    activeGender,
    setActiveGender,
    onlyDiscounted,
    setOnlyDiscounted,
    sortBy,
    setSortBy,
    resetCatalogFilters,
  } = useStore();

  const bestsellers = useMemo(() => {
    const flagged = products.filter((p) => p.isBestseller);
    return flagged.length > 0 ? flagged.slice(0, 4) : products.slice(0, 4);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (
        activeGender !== "all" &&
        item.gender !== activeGender &&
        item.gender !== "unisex"
      ) {
        return false;
      }
      if (onlyDiscounted && item.discountPercent <= 0) {
        return false;
      }
      if (q) {
        const matches =
          item.name.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (CATEGORY_LABELS[item.category] ?? "").includes(q);
        if (!matches) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => b.id - a.id);
    } else {
      sorted.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || a.id - b.id);
    }

    return sorted;
  }, [
    products,
    searchQuery,
    activeCategory,
    activeGender,
    onlyDiscounted,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    activeCategory !== "all" ||
    activeGender !== "all" ||
    onlyDiscounted;

  return (
    <>
      {/* Section 5: Bestselling Products Showcase */}
      <section
        id="bestsellers-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] tracking-wider">
                <Flame className="w-4 h-4 text-[#E5C76B]" />
                <span>BEST SELLERS • محبوب‌ترین انتخاب‌ها</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
                محصولات پرفروش
              </h2>
            </div>

            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C76B] hover:text-white transition-colors"
            >
              <Settings2 className="w-4 h-4" />
              <span>ویرایش قیمت‌ها و مشخصات نمونه در پنل مدیریت</span>
            </Link>
          </div>
        </ScrollReveal>

        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[440px] rounded-2xl bg-white/[0.03] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((product, idx) => (
              <ScrollReveal key={product.id} delayMs={idx * 70}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* Full Interactive Catalog with Live Search, Category Filter & Price Sort */}
      <section
        id="catalog-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-28"
      >
        <ScrollReveal>
          <div className="rounded-3xl glass-panel p-5 sm:p-7 mb-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-[#D4AF37] tracking-wider">
                  LUXURY COLLECTION • ویترین کامل
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  جستجو، فیلتر و مرتب‌سازی هوشمند محصولات
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Inline Live Search */}
                <div className="relative flex-1 sm:w-64">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="نام لباس را بنویسید..."
                    className="w-full h-10 pr-9 pl-3 rounded-xl bg-[#07090E] border border-white/12 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <Search className="w-4 h-4 text-[#D4AF37] absolute right-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Price Sort Select */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="مرتب‌سازی بر اساس قیمت"
                    className="h-10 pr-9 pl-4 rounded-xl bg-[#07090E] border border-white/12 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-[#D4AF37] appearance-none cursor-pointer"
                  >
                    <option value="bestseller">مرتب‌سازی: پرفروش‌ترین</option>
                    <option value="newest">مرتب‌سازی: جدیدترین</option>
                    <option value="price-asc">قیمت: ارزان‌ترین به گران‌ترین</option>
                    <option value="price-desc">قیمت: گران‌ترین به ارزان‌ترین</option>
                  </select>
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#D4AF37] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Category & Gender Filter Pills */}
            <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs text-slate-400 ml-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>دسته‌بندی:</span>
                </span>

                {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveCategory(key)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeCategory === key
                        ? "bg-[#D4AF37] text-[#07090E] shadow-md"
                        : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-[#D4AF37]/45"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: "همه" },
                    { id: "women", label: "زنانه" },
                    { id: "men", label: "مردانه" },
                  ] as const
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGender(g.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeGender === g.id
                        ? "bg-[#D4AF37]/20 text-[#F0D78C] border border-[#D4AF37]/50"
                        : "bg-white/[0.03] text-slate-400 border border-white/10 hover:text-white"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setOnlyDiscounted(!onlyDiscounted)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    onlyDiscounted
                      ? "bg-[#D4AF37] text-[#07090E] border-[#D4AF37]"
                      : "bg-white/[0.03] text-[#E5C76B] border-[#D4AF37]/30 hover:bg-[#D4AF37]/10"
                  }`}
                >
                  فقط تخفیف‌دارها
                </button>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetCatalogFilters}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs text-rose-300 hover:bg-rose-500/10 border border-rose-500/25 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>حذف فیلترها</span>
                  </button>
                )}
              </div>
            </div>

            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>
                نمایش{" "}
                <strong className="text-[#E5C76B]">
                  {toPersianDigits(filteredProducts.length)}
                </strong>{" "}
                محصول از کالکشن لوکس
              </span>
            </div>
          </div>
        </ScrollReveal>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl glass-panel p-12 text-center space-y-4">
            <p className="text-lg font-bold text-white">
              محصولی مطابق با فیلتر انتخابی شما یافت نشد
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              می‌توانید فیلترهای جستجو را پاک کنید یا از طریق پنل مدیریت، محصول جدیدی اضافه نمایید.
            </p>
            <button
              type="button"
              onClick={resetCatalogFilters}
              className="btn-gold px-6 py-2.5 rounded-xl text-xs"
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
