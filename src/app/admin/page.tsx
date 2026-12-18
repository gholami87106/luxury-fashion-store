"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Edit3,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { Order, Product } from "@/db/schema";
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  PRESET_PRODUCT_IMAGES,
  formatToman,
  toPersianDigits,
} from "@/lib/sample-data";

function AdminContent() {
  const searchParams = useSearchParams();
  const editQueryId = searchParams.get("edit");

  const { products, refreshProducts, showToast } = useStore();

  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("طرح نمونه استودیویی");
  const [category, setCategory] = useState("hoodies");
  const [gender, setGender] = useState("men");
  const [price, setPrice] = useState("4850000");
  const [originalPrice, setOriginalPrice] = useState("");
  const [image, setImage] = useState(PRESET_PRODUCT_IMAGES[0].url);
  const [sizesText, setSizesText] = useState("S, M, L, XL");
  const [material, setMaterial] = useState("الیاف طبیعی پرمیوم");
  const [description, setDescription] = useState("");
  const [isBestseller, setIsBestseller] = useState(true);
  const [inStock, setInStock] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [resetting, setResetting] = useState(false);

  const loadProductIntoForm = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setSubtitle(product.subtitle || "");
    setCategory(product.category);
    setGender(product.gender);
    setPrice(String(product.price));
    setOriginalPrice(product.originalPrice ? String(product.originalPrice) : "");
    setImage(product.image);
    setSizesText(
      Array.isArray(product.sizes) && product.sizes.length > 0
        ? product.sizes.join(", ")
        : "S, M, L, XL"
    );
    setMaterial(product.material || "الیاف طبیعی پرمیوم");
    setDescription(product.description || "");
    setIsBestseller(Boolean(product.isBestseller));
    setInStock(Boolean(product.inStock));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setSubtitle("طرح نمونه استودیویی");
    setCategory("hoodies");
    setGender("men");
    setPrice("4500000");
    setOriginalPrice("");
    setImage(PRESET_PRODUCT_IMAGES[0].url);
    setSizesText("S, M, L, XL");
    setMaterial("الیاف طبیعی پرمیوم");
    setDescription("");
    setIsBestseller(false);
    setInStock(true);
  };

  useEffect(() => {
    if (editQueryId && products.length > 0) {
      const target = products.find((p) => p.id === Number(editQueryId));
      if (target) {
        loadProductIntoForm(target);
      }
    }
  }, [editQueryId, products]);

  useEffect(() => {
    if (activeTab === "orders") {
      setLoadingOrders(true);
      fetch("/api/orders", { cache: "no-store" })
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data.orders)) setOrders(data.orders);
        })
        .catch(() => null)
        .finally(() => setLoadingOrders(false));
    }
  }, [activeTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const numericPrice = Number(price);
    const numericOriginal = originalPrice.trim() ? Number(originalPrice) : null;

    if (!name.trim() || name.trim().length < 2) {
      showToast("لطفاً نام محصول را وارد کنید.", "error");
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      showToast("قیمت فروش باید عددی معتبر به تومان باشد.", "error");
      return;
    }
    if (!image.trim()) {
      showToast("لطفاً تصویر محصول را انتخاب یا وارد کنید.", "error");
      return;
    }

    const sizes = sizesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      setSubmitting(true);
      const endpoint = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          subtitle: subtitle.trim(),
          category,
          gender,
          price: Math.round(numericPrice),
          originalPrice:
            numericOriginal && numericOriginal > numericPrice
              ? Math.round(numericOriginal)
              : null,
          image: image.trim(),
          sizes: sizes.length > 0 ? sizes : ["S", "M", "L", "XL"],
          material: material.trim(),
          description: description.trim(),
          isBestseller,
          inStock,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "خطا در ذخیره محصول", "error");
        return;
      }

      showToast(
        data.message ||
          (editingId ? "محصول ویرایش شد." : "محصول جدید اضافه شد."),
        "success"
      );
      await refreshProducts();
      resetForm();
    } catch {
      showToast("خطا در ارتباط با سرور.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (product: Product) => {
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "خطا در حذف محصول", "error");
        return;
      }
      showToast(data.message || "محصول حذف شد.", "info");
      if (editingId === product.id) resetForm();
      await refreshProducts();
    } catch {
      showToast("خطا در حذف محصول.", "error");
    }
  };

  const handleResetSamples = async () => {
    try {
      setResetting(true);
      const res = await fetch("/api/products/reset", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        showToast(data.message || "محصولات نمونه بازنشانی شدند.", "success");
        resetForm();
        await refreshProducts();
      } else {
        showToast(data.error || "خطا در بازنشانی", "error");
      }
    } catch {
      showToast("خطا در ارتباط با سرور.", "error");
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#E5C76B] mb-2"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>بازگشت به ویترین فروشگاه</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            پنل مدیریت محصولات و سفارش‌ها
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            افزودن لباس جدید، ویرایش قیمت‌های نمونه و مدیریت موجودی فروشگاه در پایگاه داده PostgreSQL
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === "products"
                ? "bg-[#D4AF37] text-[#07090E]"
                : "bg-white/[0.05] text-slate-300 border border-white/10"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>مدیریت محصولات ({toPersianDigits(products.length)})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === "orders"
                ? "bg-[#D4AF37] text-[#07090E]"
                : "bg-white/[0.05] text-slate-300 border border-white/10"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>سفارش‌های ثبت‌شده</span>
          </button>

          <button
            type="button"
            disabled={resetting}
            onClick={handleResetSamples}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.09] text-[#E5C76B] border border-[#D4AF37]/30 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{resetting ? "در حال بازنشانی..." : "بازنشانی محصولات نمونه"}</span>
          </button>
        </div>
      </div>

      {activeTab === "products" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <div className="lg:col-span-5 rounded-3xl glass-gold-card p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                {editingId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-[#D4AF37]" />
                    <span>ویرایش محصول انتخاب‌شده</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-[#D4AF37]" />
                    <span>افزودن محصول لوکس جدید</span>
                  </>
                )}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-rose-400 hover:underline"
                >
                  انصراف از ویرایش
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  نام محصول *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً: پالتو کشمیر ایتالیایی"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  زیرعنوان کوتاه
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="طرح نمونه استودیویی • دوخت اختصاصی"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    دسته‌بندی
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-[#07090E] border border-white/12 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="hoodies">هودی و سویشرت</option>
                    <option value="coats">پالتو و کاپشن</option>
                    <option value="tshirts">تی‌شرت و تاپ</option>
                    <option value="pants">شلوار و جین</option>
                    <option value="accessories">اکسسوری</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    جنسیت / استایل
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-[#07090E] border border-white/12 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="women">زنانه</option>
                    <option value="men">مردانه</option>
                    <option value="unisex">یونیسکس (مشترک)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    قیمت فروش (تومان) *
                  </label>
                  <input
                    type="number"
                    dir="ltr"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white text-left focus:outline-none focus:border-[#D4AF37]"
                  />
                  {Number(price) > 0 && (
                    <span className="block text-[11px] text-[#E5C76B] mt-1">
                      معادل: {formatToman(Number(price))}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    قیمت قبل از تخفیف (اختیاری)
                  </label>
                  <input
                    type="number"
                    dir="ltr"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    placeholder="مثلاً: 6500000"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#07090E] border border-white/12 text-sm text-white text-left focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Preset Luxury Images + URL Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  انتخاب سریع تصویر استودیویی یا وارد کردن آدرس تصویر *
                </label>
                <div className="grid grid-cols-4 gap-2 mb-2.5">
                  {PRESET_PRODUCT_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setImage(preset.url)}
                      title={preset.label}
                      className={`relative h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        image === preset.url
                          ? "border-[#D4AF37] scale-[1.03]"
                          : "border-white/10 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  dir="ltr"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/images/prod-nike-hoodie.jpg"
                  className="w-full h-10 px-3 rounded-xl bg-[#07090E] border border-white/12 text-xs text-slate-200 text-left focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    سایزبندی (با کاما جدا کنید)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={sizesText}
                    onChange={(e) => setSizesText(e.target.value)}
                    placeholder="S, M, L, XL"
                    className="w-full h-10 px-3 rounded-xl bg-[#07090E] border border-white/12 text-xs text-white text-left focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    جنس و متریال
                  </label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#07090E] border border-white/12 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  توضیحات محصول
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="مشخصات دوخت، تن‌خور و جزئیات استایل محصول..."
                  className="w-full p-3 rounded-xl bg-[#07090E] border border-white/12 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBestseller}
                    onChange={(e) => setIsBestseller(e.target.checked)}
                    className="accent-[#D4AF37] w-4 h-4 rounded"
                  />
                  <span>نمایش در بخش محصولات پرفروش</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(e) => setInStock(e.target.checked)}
                    className="accent-[#D4AF37] w-4 h-4 rounded"
                  />
                  <span>موجود در انبار</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-gold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {submitting
                    ? "در حال ذخیره تغییرات..."
                    : editingId
                    ? "ذخیره تغییرات محصول"
                    : "افزودن محصول به فروشگاه"}
                </span>
              </button>
            </form>
          </div>

          {/* Product List Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-3xl glass-panel p-5 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-white mb-4">
                فهرست محصولات فعلی ({toPersianDigits(products.length)} مورد)
              </h2>

              <div className="space-y-3">
                {products.map((item) => (
                  <div
                    key={item.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 rounded-2xl border transition-all ${
                      editingId === item.id
                        ? "bg-[#D4AF37]/10 border-[#D4AF37]"
                        : "bg-[#090D16]/90 border-white/[0.08] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover rounded-xl border border-white/10 shrink-0"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link
                            href={`/products/${item.id}`}
                            className="text-sm font-extrabold text-white hover:text-[#E5C76B] truncate"
                          >
                            {item.name}
                          </Link>
                          {item.isBestseller && (
                            <span className="px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#F0D78C] text-[10px] font-bold">
                              پرفروش
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">
                          {CATEGORY_LABELS[item.category] ?? item.category} •{" "}
                          {GENDER_LABELS[item.gender] ?? item.gender}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-extrabold text-[#E5C76B]">
                            {formatToman(item.price)}
                          </span>
                          {item.discountPercent > 0 && (
                            <span className="text-[11px] text-emerald-400">
                              ({toPersianDigits(item.discountPercent)}٪ تخفیف)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => loadProductIntoForm(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-[#D4AF37] text-slate-200 hover:text-[#07090E] text-xs font-bold transition-all"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>ویرایش</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-300 hover:text-white text-xs font-bold transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>حذف</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Orders Tab */
        <div className="rounded-3xl glass-panel p-6 sm:p-8">
          <h2 className="text-lg font-extrabold text-white mb-6">
            فهرست سفارش‌های ثبت‌شده مشتریان
          </h2>

          {loadingOrders ? (
            <p className="text-sm text-slate-400 py-10 text-center">
              در حال دریافت اطلاعات سفارش‌ها...
            </p>
          ) : orders.length === 0 ? (
            <p className="text-sm text-slate-400 py-10 text-center">
              هنوز سفارشی ثبت نشده است. با افزودن محصول به سبد خرید و تکمیل فرم خرید، سفارش‌ها در این بخش نمایش داده می‌شوند.
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-5 rounded-2xl bg-[#090D16] border border-white/10 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
                    <div>
                      <span className="font-mono text-sm font-extrabold text-[#E5C76B]" dir="ltr">
                        {ord.trackingCode}
                      </span>
                      <span className="mx-2 text-slate-600">|</span>
                      <span className="text-sm font-bold text-white">
                        {ord.customerName}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#F0D78C] text-xs font-semibold">
                      {ord.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                    <div>شماره تماس: {ord.phone}</div>
                    <div>مقصد: {ord.city}</div>
                    <div>
                      مبلغ کل:{" "}
                      <strong className="text-[#E5C76B]">
                        {formatToman(ord.totalAmount)}
                      </strong>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400">نشانی: {ord.address}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-slate-400">
          در حال بارگذاری پنل مدیریت...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
