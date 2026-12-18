"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, MapPin, Phone, ShieldCheck, User, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatToman, toPersianDigits } from "@/lib/sample-data";

const FREE_SHIPPING_THRESHOLD = 5000000;
const SHIPPING_FEE = 180000;

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    cartDiscountSaved,
    clearCart,
    user,
    lastOrder,
    setLastOrder,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.fullName);
      if (/^09\d{9}$/.test(user.identifier)) {
        setPhone((prev) => prev || user.identifier);
      } else if (user.identifier.includes("@")) {
        setEmail((prev) => prev || user.identifier);
      }
    }
  }, [user]);

  useEffect(() => {
    if (isCheckoutOpen && cart.length > 0) {
      setLastOrder(null);
      setErrorMsg("");
    }
  }, [isCheckoutOpen, cart.length, setLastOrder]);

  if (!isCheckoutOpen) return null;

  const shippingCost =
    cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const finalTotal = cartSubtotal + shippingCost;

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (customerName.trim().length < 3) {
      setErrorMsg("لطفاً نام و نام خانوادگی تحویل‌گیرنده را کامل وارد کنید.");
      return;
    }
    if (!/^09\d{9}$/.test(phone.trim())) {
      setErrorMsg("شماره موبایل باید ۱۱ رقمی و با ۰۹ شروع شود (مثلاً 09123456789).");
      return;
    }
    if (city.trim().length < 2) {
      setErrorMsg("لطفاً استان و شهر مقصد را وارد نمایید.");
      return;
    }
    if (!/^\d{10}$/.test(postalCode.trim())) {
      setErrorMsg("کد پستی باید دقیقاً ۱۰ رقم عددی باشد.");
      return;
    }
    if (address.trim().length < 10) {
      setErrorMsg("لطفاً نشانی دقیق پستی خود را وارد کنید (حداقل ۱۰ کاراکتر).");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          address: address.trim(),
          notes: notes.trim(),
          discountSaved: cartDiscountSaved,
          items: cart.map((item) => ({
            productId: item.productId,
            name: item.name,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "خطا در ثبت سفارش.");
        showToast(data.error || "خطا در ثبت سفارش", "error");
        return;
      }

      setLastOrder(data.order);
      clearCart();
      showToast(data.message || "سفارش شما با موفقیت ثبت شد.", "success");
    } catch {
      setErrorMsg("خطا در ارتباط با سرور هنگام ثبت سفارش.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 overflow-y-auto"
      dir="rtl"
    >
      <div
        onClick={() => setIsCheckoutOpen(false)}
        className="fixed inset-0 bg-black/82 backdrop-blur-md"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-3xl glass-gold-card p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto animate-page-enter">
        <button
          type="button"
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute left-5 top-5 p-2 rounded-xl bg-white/[0.05] text-slate-400 hover:text-white"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        {lastOrder ? (
          <div className="py-6 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-emerald-400" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-[#E5C76B] uppercase">
                VIP ORDER CONFIRMED
              </span>
              <h2 className="text-2xl font-extrabold text-white mt-1">
                سفارش شما با موفقیت ثبت شد
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                {lastOrder.customerName} عزیز، سفارش نمونه شما در سامانه ثبت گردید و در بسته‌بندی اختصاصی FASHION آماده ارسال خواهد شد.
              </p>
            </div>

            <div className="max-w-md mx-auto p-4 rounded-2xl bg-[#07090E] border border-[#D4AF37]/35 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">کد رهگیری اختصاصی:</span>
                <span className="font-mono text-sm font-extrabold text-[#E5C76B]" dir="ltr">
                  {lastOrder.trackingCode}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">مبلغ کل سفارش:</span>
                <span className="font-bold text-white">
                  {formatToman(lastOrder.totalAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">مقصد ارسال:</span>
                <span className="text-slate-200">{lastOrder.city}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCheckoutOpen(false)}
              className="btn-gold px-8 py-3 rounded-xl text-sm"
            >
              بازگشت به فروشگاه
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-bold text-[#D4AF37] tracking-wider">
                تکمیل فرآیند خرید امن
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                ثبت سفارش و مشخصات خریدار
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                لطفاً اطلاعات تحویل‌گیرنده را با دقت تکمیل فرمایید (سفارش آزمایشی نمونه).
              </p>
            </div>

            {errorMsg && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleOrderSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    نام و نام خانوادگی تحویل‌گیرنده *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="نام کامل"
                      className="w-full h-11 pr-10 pl-3 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                    <User className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    شماره موبایل فعال *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09123456789"
                      className="w-full h-11 pr-10 pl-3 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white text-left focus:outline-none focus:border-[#D4AF37]"
                    />
                    <Phone className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    استان و شهر *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="مثلاً: تهران، الهیه"
                      className="w-full h-11 pr-10 pl-3 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                    <MapPin className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    کد پستی ۱۰ رقمی *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={10}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="1964912345"
                    className="w-full h-11 px-4 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white text-left focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  نشانی کامل پستی *
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، کوچه، پلاک، طبقه و واحد..."
                  className="w-full p-3 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  توضیحات سفارش (اختیاری - مثلاً بسته‌بندی هدیه)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="در صورت نیاز به کارت هدیه یا زمان تحویل خاص بنویسید..."
                  className="w-full h-11 px-4 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Order Summary Box */}
              <div className="p-4 rounded-2xl bg-[#07090E]/95 border border-[#D4AF37]/25 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>تعداد اقلام سفارش ({toPersianDigits(cart.length)} ردیف)</span>
                  <span>{formatToman(cartSubtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>هزینه ارسال اکسپرس</span>
                  <span>
                    {shippingCost === 0 ? "رایگان VIP" : formatToman(shippingCost)}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm font-extrabold text-white">
                  <span>مبلغ کل قابل پرداخت</span>
                  <span className="text-[#E5C76B] text-base">
                    {formatToman(finalTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || cart.length === 0}
                className="w-full btn-gold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {submitting ? "در حال ثبت نهایی سفارش..." : "تأیید نهایی و ثبت سفارش"}
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
