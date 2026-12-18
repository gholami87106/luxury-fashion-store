"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatToman, toPersianDigits } from "@/lib/sample-data";

export default function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistProducts,
    toggleWishlist,
    addToCart,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" dir="rtl">
      <div
        onClick={() => setIsWishlistOpen(false)}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#090D16] border-r border-[#D4AF37]/25 h-full flex flex-col shadow-2xl animate-drawer-left">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-[#060910]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center">
              <Heart className="w-4 h-4 text-[#E5C76B] fill-[#E5C76B]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">لیست علاقه‌مندی‌ها</h2>
              <p className="text-[11px] text-slate-400">
                {toPersianDigits(wishlistProducts.length)} محصول منتخب شما
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="p-2 rounded-lg bg-white/[0.04] text-slate-400 hover:text-white transition-colors"
            aria-label="بستن علاقه‌مندی‌ها"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-slate-500" />
              </div>
              <p className="text-base font-semibold text-slate-200 mb-1.5">
                لیست علاقه‌مندی‌ها خالی است
              </p>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                با کلیک روی آیکون قلب در کنار هر محصول، استایل‌های مورد علاقه خود را ذخیره کنید.
              </p>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 p-3.5 rounded-2xl bg-[#101625]/90 border border-white/[0.08] hover:border-[#D4AF37]/30 transition-all"
              >
                <Link
                  href={`/products/${product.id}`}
                  onClick={() => setIsWishlistOpen(false)}
                  className="shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-24 object-cover rounded-xl border border-white/10"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/products/${product.id}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="text-sm font-bold text-slate-100 hover:text-[#E5C76B] transition-colors line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs font-bold text-[#E5C76B] mt-1">
                        {formatToman(product.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      className="text-slate-400 hover:text-rose-400 p-1"
                      title="حذف از علاقه‌مندی‌ها"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, { openDrawer: true });
                      setIsWishlistOpen(false);
                    }}
                    className="mt-2 w-full py-2 rounded-lg bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#E5C76B] hover:text-[#07090E] border border-[#D4AF37]/35 text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>افزودن به سبد خرید</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
