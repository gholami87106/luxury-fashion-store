"use client";

import React, { useEffect, useState } from "react";
import { Crown, Lock, Mail, User as UserIcon, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function AuthModal() {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authMode,
    setUser,
    showToast,
  } = useStore();

  const [mode, setMode] = useState<"login" | "register">(authMode);
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMode(authMode);
    setErrorMsg("");
  }, [authMode, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const validateForm = (): string | null => {
    const cleanId = identifier.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const irPhoneRegex = /^09\d{9}$/;

    if (mode === "register" && fullName.trim().length < 3) {
      return "لطفاً نام و نام خانوادگی خود را وارد کنید (حداقل ۳ کاراکتر).";
    }
    if (!emailRegex.test(cleanId) && !irPhoneRegex.test(cleanId)) {
      return "لطفاً شماره موبایل معتبر (مانند 09123456789) یا آدرس ایمیل صحیح وارد کنید.";
    }
    if (password.length < 6) {
      return "رمز عبور باید حداقل شامل ۶ کاراکتر باشد.";
    }
    if (mode === "register" && password !== confirmPassword) {
      return "رمز عبور و تکرار آن با یکدیگر مطابقت ندارند.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          fullName: fullName.trim(),
          identifier: identifier.trim(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "خطایی در احراز هویت رخ داد.");
        showToast(data.error || "خطا در ورود/ثبت‌نام", "error");
        return;
      }

      setUser(data.user);
      showToast(data.message || "خوش آمدید!", "success");
      setFullName("");
      setIdentifier("");
      setPassword("");
      setConfirmPassword("");
      setIsAuthModalOpen(false);
    } catch {
      setErrorMsg("خطا در برقراری ارتباط با سرور.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      dir="rtl"
    >
      <div
        onClick={() => setIsAuthModalOpen(false)}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl glass-gold-card p-6 sm:p-8 animate-page-enter">
        <button
          type="button"
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute left-5 top-5 p-2 rounded-xl bg-white/[0.04] text-slate-400 hover:text-white"
          aria-label="بستن پنجره"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/45 flex items-center justify-center mb-3">
            <Crown className="w-6 h-6 text-[#E5C76B]" />
          </div>
          <h2 className="text-xl font-extrabold text-white">
            {mode === "login" ? "ورود به حساب کاربری" : "عضویت در باشگاه مشتریان"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            FASHION – LUXURY STYLE • تجربه خرید اختصاصی
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#07090E] border border-white/10 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg("");
            }}
            className={`py-2.5 rounded-lg text-xs font-bold transition-all ${
              mode === "login"
                ? "bg-[#D4AF37] text-[#07090E]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ورود به حساب
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErrorMsg("");
            }}
            className={`py-2.5 rounded-lg text-xs font-bold transition-all ${
              mode === "register"
                ? "bg-[#D4AF37] text-[#07090E]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ثبت‌نام سریع
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300 leading-relaxed">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                نام و نام خانوادگی
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثلاً: آریا رادمهر"
                  className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#07090E]/90 border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
                <UserIcon className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              شماره موبایل یا ایمیل
            </label>
            <div className="relative">
              <input
                type="text"
                dir="ltr"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="09123456789 / name@mail.com"
                className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#07090E]/90 border border-white/12 text-sm text-white text-left placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
              <Mail className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              رمز عبور
            </label>
            <div className="relative">
              <input
                type="password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۶ کاراکتر"
                className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#07090E]/90 border border-white/12 text-sm text-white text-left placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
              <Lock className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                تکرار رمز عبور
              </label>
              <div className="relative">
                <input
                  type="password"
                  dir="ltr"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="تکرار رمز عبور"
                  className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#07090E]/90 border border-white/12 text-sm text-white text-left placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
                <Lock className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full btn-gold py-3 rounded-xl text-sm mt-2 disabled:opacity-60"
          >
            {submitting
              ? "در حال بررسی..."
              : mode === "login"
              ? "ورود به حساب"
              : "تکمیل ثبت‌نام"}
          </button>
        </form>
      </div>
    </div>
  );
}
