"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Crown,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { showToast } = useStore();

  const [fullName, setFullName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [subject, setSubject] = useState("مشاوره تخصصی سایز و استایل");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (fullName.trim().length < 3) {
      showToast("لطفاً نام و نام خانوادگی خود را کامل وارد کنید.", "error");
      return;
    }
    if (contactInfo.trim().length < 5) {
      showToast("لطفاً شماره موبایل یا آدرس ایمیل معتبر وارد کنید.", "error");
      return;
    }
    if (message.trim().length < 8) {
      showToast("لطفاً متن پیام خود را کامل‌تر بنویسید.", "error");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          contactInfo: contactInfo.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "خطا در ارسال پیام", "error");
        return;
      }

      showToast(data.message || "پیام شما ثبت شد.", "success");
      setFullName("");
      setContactInfo("");
      setMessage("");
    } catch {
      showToast("خطا در ارتباط با سرور.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-page-enter">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#E5C76B] mb-3"
        >
          <ArrowRight className="w-3.5 h-3.5" />
          <span>بازگشت به صفحه اصلی</span>
        </Link>
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold text-[#F0D78C] block w-fit mb-2">
          <Crown className="w-3.5 h-3.5" />
          <span>VIP CONCIERGE • ارتباط مستقیم با ما</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">
          تماس با تیم پشتیبانی و مشاوره استایل
        </h1>
        <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
          تیم پشتیبانی ۲۴/۷ فروشگاه FASHION – LUXURY STYLE آماده پاسخگویی به سوالات شما درباره راهنمای سایز، پیگیری سفارش و هماهنگی استایل است.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Details Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl glass-gold-card p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#E5C76B]" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-white">تلفن پشتیبانی ۲۴/۷</h2>
                <p className="text-xs text-slate-400 mt-1" dir="ltr">
                  ۰۲۱ - ۲۲۰۴ ۸۹۰۰
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#E5C76B]" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-white">نشانی شوروم مرکزی</h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  تهران، خیابان فرشته (الهیه)، مجتمع تجاری رویال پلازا، طبقه دوم، واحد ۲۰۴
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#E5C76B]" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-white">ساعات بازدید حضوری</h2>
                <p className="text-xs text-slate-400 mt-1">
                  همه‌روزه حتی ایام تعطیل از ساعت ۱۰:۳۰ الی ۲۲:۳۰
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#E5C76B]" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-white">پست الکترونیک</h2>
                <p className="text-xs text-slate-400 mt-1" dir="ltr">
                  concierge@fashion-luxury.ir
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl glass-panel p-5 flex items-center gap-3.5">
            <Headphones className="w-8 h-8 text-[#D4AF37] shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              تمامی پیام‌های ارسالی در پایگاه داده ثبت شده و در کمتر از ۳۰ دقیقه توسط مشاورین استایل پاسخ داده می‌شوند.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-white mb-6">
            فرم ارسال پیام مستقیم
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  نام و نام خانوادگی *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="نام کامل شما"
                  className="w-full h-11 px-4 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  شماره تماس یا ایمیل *
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="09123456789 / email@domain.com"
                  className="w-full h-11 px-4 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white text-left focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                موضوع پیام
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="مشاوره تخصصی سایز و استایل">
                  مشاوره تخصصی سایز و استایل
                </option>
                <option value="پیگیری وضعیت ارسال سفارش">
                  پیگیری وضعیت ارسال سفارش
                </option>
                <option value="همکاری تجاری و خرید عمده">
                  همکاری تجاری و خرید سازمانی
                </option>
                <option value="پیشنهادات و انتقادات">پیشنهادات و انتقادات</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                متن پیام شما *
              </label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="پیام یا سوال خود را اینجا بنویسید..."
                className="w-full p-4 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-gold px-8 py-3.5 rounded-xl text-sm inline-flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "در حال ارسال..." : "ثبت و ارسال پیام"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
