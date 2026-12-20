"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Headphones,
  Mail,
  MapPin,
  Phone,
  RefreshCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useStore } from "@/context/StoreContext";

const TRUST_FEATURES = [
  {
    icon: Headphones,
    title: "پشتیبانی ۲۴/۷",
    subtitle: "پاسخگویی اختصاصی در تمام ساعات شبانه‌روز",
  },
  {
    icon: ShieldCheck,
    title: "پرداخت امن",
    subtitle: "تراکنش رمزنگاری‌شده با استانداردهای بانکی",
  },
  {
    icon: Truck,
    title: "ارسال سریع به سراسر کشور",
    subtitle: "تحویل اکسپرس در بسته‌بندی لوکس VIP",
  },
  {
    icon: RefreshCcw,
    title: "ضمانت بازگشت کالا",
    subtitle: "امکان تعویض سایز و بازگشت تا ۷ روز کاری",
  },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { setActiveCategory, setActiveGender, setOnlyDiscounted } = useStore();

  const jumpToCollection = (opts: {
    category?: string;
    gender?: string;
    discount?: boolean;
  }) => {
    setActiveCategory(opts.category ?? "all");
    setActiveGender(opts.gender ?? "all");
    setOnlyDiscounted(Boolean(opts.discount));
    if (pathname !== "/") {
      router.push("/#catalog-section");
    } else {
      document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="mt-20 border-t border-[#D4AF37]/20 bg-[#05070C] text-slate-300">
      {/* Top 4 Trust Pillars */}
      <div className="border-b border-white/[0.06] bg-gradient-to-b from-[#0B101B] to-[#060910]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-[#D4AF37]/45 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/35 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/20 transition-all">
                    <Icon className="w-6 h-6 text-[#E5C76B]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#F0D78C] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <BrandLogo size="lg" />
            <p className="text-xs sm:text-sm text-slate-400 leading-7">
              فروشگاه اینترنتی <span className="text-[#E5C76B] font-semibold">FASHION – LUXURY STYLE</span> مرجع استایل‌های مینیمال، مدرن و پوشاک خاص زنانه و مردانه با تمرکز بر کیفیت پارچه و ظرافت دوخت است.
            </p>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-sm font-extrabold text-white mb-4 pb-2 border-b border-[#D4AF37]/25 inline-block">
              دسته‌بندی‌های منتخب
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ category: "hoodies" })}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  هودی و سویشرت
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ category: "coats" })}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  پالتو و کاپشن
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ category: "tshirts" })}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  تی‌شرت و تاپ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ category: "pants" })}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  شلوار و جین
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ discount: true })}
                  className="text-[#E5C76B] hover:text-[#F0D78C] font-medium transition-colors"
                >
                  تخفیفات ویژه فصل (تا ۵۰٪)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Access */}
          <div>
            <h4 className="text-sm font-extrabold text-white mb-4 pb-2 border-b border-[#D4AF37]/25 inline-block">
              دسترسی سریع
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-[#E5C76B] transition-colors">
                  صفحه اصلی فروشگاه
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#E5C76B] transition-colors">
                  پنل مدیریت و ویرایش محصولات
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E5C76B] transition-colors">
                  تماس با ما و مشاوره استایل
                </Link>
              </li>
              <li>
                <Link
                  href="/demo"
                  className="text-[#E5C76B] hover:text-[#F0D78C] font-medium transition-colors"
                >
                  معرفی امکانات نمونه‌کار (دمو)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ gender: "women" })}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  کالکشن زنانه
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCollection({ gender: "men" })}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  کالکشن مردانه
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Boutique Contact */}
          <div>
            <h4 className="text-sm font-extrabold text-white mb-4 pb-2 border-b border-[#D4AF37]/25 inline-block">
              اطلاعات تماس مزون مرکزی
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>تهران، فرشته (الهیه)، مجتمع تجاری رویال پلازا، طبقه دوم، واحد ۲۰۴</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span dir="ltr">۰۲۱ - ۲۲۰۴ ۸۹۰۰</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span dir="ltr">concierge@fashion-luxury.ir</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sample Store Disclaimer & Copyright */}
        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-slate-500">
          <p>
            © ۲۰۲۶ FASHION – LUXURY STYLE. تمامی حقوق طراحی محفوظ است.
          </p>
          <p className="text-center md:text-left text-slate-400/80">
            توجه: اطلاعات، نام‌ها و قیمت‌های درج‌شده در این وب‌سایت نمونه نمایشی بوده و قابلیت ویرایش کامل در پنل مدیریت دارند.
          </p>
        </div>
      </div>
    </footer>
  );
}
