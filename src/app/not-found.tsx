import React from "react";
import Link from "next/link";
import { Crown } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center">
        <Crown className="w-8 h-8 text-[#E5C76B]" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-black text-gold-gradient">
        صفحه مورد نظر یافت نشد
      </h1>
      <p className="text-sm text-slate-400 max-w-md leading-relaxed">
        صفحه‌ای که به دنبال آن هستید جابه‌جا شده یا وجود ندارد. از طریق دکمه زیر به کلکسیون اصلی لباس‌های برند بازگردید.
      </p>
      <Link href="/" className="btn-gold px-8 py-3.5 rounded-xl text-sm">
        بازگشت به صفحه اصلی فروشگاه
      </Link>
    </div>
  );
}
