"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/db/schema";
import { useStore } from "@/context/StoreContext";
import { CATEGORY_LABELS, formatToman, toPersianDigits } from "@/lib/sample-data";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const liked = isInWishlist(product.id);

  return (
    <article className="group relative flex flex-col rounded-2xl bg-gradient-to-b from-[#111827]/90 to-[#090D16] border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9)] overflow-hidden">
      {/* Product Image Wrapper (Clicks through to Product Details Page) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#07090E]">
        <Link
          href={`/products/${product.id}`}
          className="block w-full h-full focus:outline-none"
          aria-label={`مشاهده جزئیات ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-transparent to-black/20 opacity-65 group-hover:opacity-45 transition-opacity" />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-1.5 pointer-events-none">
          {product.discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#07090E] text-[11px] font-extrabold shadow-md">
              {toPersianDigits(product.discountPercent)}٪ تخفیف
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2.5 py-1 rounded-lg bg-[#07090E]/85 border border-[#D4AF37]/40 text-[#E5C76B] text-[10px] font-bold backdrop-blur-md">
              پرفروش منتخب
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label="افزودن به علاقه‌مندی"
          className={`absolute top-3.5 left-3.5 w-9 h-9 rounded-xl border backdrop-blur-md flex items-center justify-center transition-all duration-300 ${
            liked
              ? "bg-[#D4AF37]/25 border-[#D4AF37] text-[#E5C76B] scale-105"
              : "bg-[#07090E]/70 border-white/15 text-slate-200 hover:border-[#D4AF37]/60 hover:text-[#E5C76B]"
          }`}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`} />
        </button>

        {/* Hover Quick Detail Pill */}
        <Link
          href={`/products/${product.id}`}
          className="absolute bottom-3 inset-x-3 py-2 rounded-xl bg-[#07090E]/85 border border-[#D4AF37]/35 text-xs font-semibold text-[#F0D78C] backdrop-blur-md flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>مشاهده جزئیات محصول</span>
        </Link>
      </div>

      {/* Card Body */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
            <span>{CATEGORY_LABELS[product.category] ?? product.category}</span>
            <span className="inline-flex items-center gap-1 text-[#E5C76B]">
              <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
              <span>{product.rating || "۴.۹"}</span>
            </span>
          </div>

          <Link
            href={`/products/${product.id}`}
            className="block text-base font-extrabold text-white group-hover:text-[#F0D78C] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>

          <p className="text-xs text-slate-400 mt-1 line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-3 border-t border-white/[0.06] space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] text-slate-400">قیمت نمونه:</span>
            <div className="text-left">
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="block text-[11px] text-slate-500 line-through">
                  {formatToman(product.originalPrice)}
                </span>
              )}
              <span className="text-sm sm:text-base font-black text-[#E5C76B]">
                {formatToman(product.price)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
            className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              product.inStock
                ? "btn-gold"
                : "bg-white/[0.05] text-slate-500 cursor-not-allowed"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{product.inStock ? "افزودن به سبد خرید" : "ناموجود"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
