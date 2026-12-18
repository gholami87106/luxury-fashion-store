"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatToman, toPersianDigits } from "@/lib/sample-data";

const FREE_SHIPPING_THRESHOLD = 5000000;
const SHIPPING_FEE = 180000;

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    cartTotalCount,
    cartSubtotal,
    cartDiscountSaved,
    setIsCheckoutOpen,
  } = useStore();

  if (!isCartOpen) return null;

  const shippingCost =
    cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const finalPayable = cartSubtotal + shippingCost;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" dir="rtl">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#090D16] border-r border-[#D4AF37]/25 h-full flex flex-col shadow-2xl animate-drawer-left">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-[#060910]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#E5C76B]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">سبد خرید اختصاصی</h2>
              <p className="text-[11px] text-slate-400">
                {toPersianDigits(cartTotalCount)} کالا در سبد شما
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-lg bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="بستن سبد خرید"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-slate-500" />
              </div>
              <p className="text-base font-semibold text-slate-200 mb-1.5">
                سبد خرید شما خالی است
              </p>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed mb-6">
                از میان جدیدترین کالکشن لباس‌های برند و خاص، استایل دلخواه خود را انتخاب کنید.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="btn-gold px-6 py-2.5 rounded-xl text-xs"
              >
                مشاهده کالکشن محصولات
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3.5 rounded-2xl bg-[#101625]/90 border border-white/[0.08] hover:border-[#D4AF37]/30 transition-all"
              >
                <Link
                  href={`/products/${item.productId}`}
                  onClick={() => setIsCartOpen(false)}
                  className="shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-xl border border-white/10"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.productId}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-sm font-bold text-slate-100 hover:text-[#E5C76B] transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                        aria-label="حذف از سبد"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10">
                        سایز: {item.size}
                      </span>
                      <span className="truncate">{item.color}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/[0.06]">
                    {/* Quantity Controls */}
                    <div className="inline-flex items-center gap-2 rounded-lg bg-[#080B12] border border-white/10 px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, 1)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-200 hover:bg-[#D4AF37]/20 hover:text-[#E5C76B] transition-colors"
                        aria-label="افزایش تعداد"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-xs font-bold text-white">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, -1)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-200 hover:bg-rose-500/20 hover:text-rose-300 transition-colors"
                        aria-label="کاهش تعداد"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Line Total */}
                    <div className="text-left">
                      <p className="text-xs sm:text-sm font-extrabold text-[#E5C76B]">
                        {formatToman(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#D4AF37]/20 bg-[#060910] space-y-3.5">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>جمع کل کالاها</span>
                <span>{formatToman(cartSubtotal)}</span>
              </div>

              {cartDiscountSaved > 0 && (
                <div className="flex items-center justify-between text-emerald-400">
                  <span>سود شما از تخفیف‌ها</span>
                  <span>{formatToman(cartDiscountSaved)}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-slate-400">
                <span>هزینه ارسال VIP</span>
                <span>
                  {shippingCost === 0 ? (
                    <span className="text-[#E5C76B] font-semibold">رایگان</span>
                  ) : (
                    formatToman(shippingCost)
                  )}
                </span>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-sm font-extrabold text-white">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-base text-[#E5C76B]">
                  {formatToman(finalPayable)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full btn-gold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2"
            >
              <span>ثبت سفارش و تکمیل خرید</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>بسته‌بندی لوکس اختصاصی و ضمانت بازگشت ۷ روزه</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
