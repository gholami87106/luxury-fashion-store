"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Edit3,
  Heart,
  Minus,
  Plus,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/db/schema";
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  formatToman,
  toPersianDigits,
} from "@/lib/sample-data";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const productId = Number(params?.id);

  const {
    products,
    loadingProducts,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [fetchedProduct, setFetchedProduct] = useState<Product | null>(null);
  const [fetchingSingle, setFetchingSingle] = useState(false);

  const productFromStore = useMemo(
    () => products.find((p) => p.id === productId) ?? null,
    [products, productId]
  );

  useEffect(() => {
    if (!productFromStore && Number.isInteger(productId) && productId > 0) {
      setFetchingSingle(true);
      fetch(`/api/products/${productId}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.product) setFetchedProduct(data.product);
        })
        .catch(() => null)
        .finally(() => setFetchingSingle(false));
    }
  }, [productFromStore, productId]);

  const product = productFromStore ?? fetchedProduct;

  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setSelectedSize(
        Array.isArray(product.sizes) && product.sizes.length > 0
          ? product.sizes[0]
          : "L"
      );
      setSelectedColor(
        Array.isArray(product.colors) && product.colors.length > 0
          ? product.colors[0].name
          : "مشکی ابسیدین"
      );
      setQuantity(1);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [products, product]);

  if (loadingProducts || fetchingSingle) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="aspect-[4/5] rounded-3xl bg-white/[0.04] animate-pulse" />
          <div className="space-y-5">
            <div className="h-8 w-2/3 rounded-xl bg-white/[0.04] animate-pulse" />
            <div className="h-6 w-1/3 rounded-xl bg-white/[0.04] animate-pulse" />
            <div className="h-32 w-full rounded-2xl bg-white/[0.04] animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="text-2xl font-extrabold text-white">
          محصول مورد نظر یافت نشد
        </h1>
        <p className="text-sm text-slate-400">
          ممکن است این محصول حذف شده باشد یا آدرس وارد شده صحیح نباشد.
        </p>
        <Link href="/" className="btn-gold inline-block px-7 py-3 rounded-xl text-sm">
          بازگشت به صفحه اصلی فروشگاه
        </Link>
      </div>
    );
  }

  const galleryImages =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? Array.from(new Set([product.image, ...product.gallery]))
      : [product.image];

  const liked = isInWishlist(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-page-enter">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#E5C76B] transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>بازگشت به فروشگاه</span>
          </Link>
          <span>/</span>
          <span>{CATEGORY_LABELS[product.category] ?? product.category}</span>
          <span>/</span>
          <span className="text-[#E5C76B] font-semibold">{product.name}</span>
        </div>

        <Link
          href={`/admin?edit=${product.id}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-[#D4AF37]/30 text-[#E5C76B] hover:bg-[#D4AF37]/15 transition-all"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>ویرایش قیمت و مشخصات این محصول</span>
        </Link>
      </div>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Right Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#0B101B] border border-[#D4AF37]/25 shadow-2xl">
            <img
              src={selectedImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-5 right-5 px-3.5 py-1.5 rounded-xl bg-[#D4AF37] text-[#07090E] text-xs font-black shadow-lg">
                {toPersianDigits(product.discountPercent)}٪ تخفیف ویژه
              </span>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative w-20 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === imgUrl
                      ? "border-[#D4AF37] scale-105"
                      : "border-white/10 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} نمای ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Left Column: Details & Controls */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold text-[#F0D78C]">
                {CATEGORY_LABELS[product.category] ?? product.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-slate-300">
                استایل {GENDER_LABELS[product.gender] ?? "لوکس"}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-[#E5C76B]">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                <span>امتیاز {product.rating || "۴.۹"}</span>
              </span>
            </div>

            {/* Title & Subtitle */}
            <div>
              <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-[#E5C76B]/90 mt-2 font-medium">
                {product.subtitle}
              </p>
            </div>

            {/* Price Box */}
            <div className="p-5 rounded-2xl glass-gold-card flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block mb-1">
                  قیمت نمونه محصول:
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-black text-[#E5C76B]">
                    {formatToman(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-slate-500 line-through">
                      {formatToman(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <span
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                  product.inStock
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                    : "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                }`}
              >
                {product.inStock ? "موجود و آماده ارسال فوری" : "ناموجود"}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-300 leading-7">{product.description}</p>

            {/* Material */}
            <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3">
              <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>جنس و متریال:</span>
              <strong className="text-white">{product.material}</strong>
            </div>

            {/* Size Selector */}
            {Array.isArray(product.sizes) && product.sizes.length > 0 && (
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2.5">
                  انتخاب سایز: <span className="text-[#E5C76B]">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] h-11 px-3.5 rounded-xl text-xs font-extrabold border transition-all ${
                        selectedSize === size
                          ? "bg-[#D4AF37] text-[#07090E] border-[#D4AF37] shadow-lg"
                          : "bg-[#0B101B] text-slate-200 border-white/15 hover:border-[#D4AF37]/50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selector */}
            {Array.isArray(product.colors) && product.colors.length > 0 && (
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2.5">
                  انتخاب رنگ: <span className="text-[#E5C76B]">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all ${
                          active
                            ? "border-[#D4AF37] bg-[#D4AF37]/15 text-white"
                            : "border-white/12 bg-[#0B101B] text-slate-300 hover:border-white/30"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center"
                          style={{ backgroundColor: c.hex }}
                        >
                          {active && <Check className="w-2.5 h-2.5 text-[#D4AF37]" />}
                        </span>
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {/* Quantity Counter */}
              <div className="inline-flex items-center justify-between sm:justify-center gap-4 px-4 h-13 rounded-xl bg-[#0B101B] border border-white/15">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-1.5 text-slate-200 hover:text-[#E5C76B]"
                  aria-label="افزایش تعداد"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="min-w-[24px] text-center text-sm font-extrabold text-white">
                  {toPersianDigits(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1.5 text-slate-200 hover:text-rose-400"
                  aria-label="کاهش تعداد"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(product, {
                    size: selectedSize,
                    color: selectedColor,
                    quantity,
                    openDrawer: true,
                  })
                }
                className="flex-1 btn-gold h-13 px-6 rounded-xl text-sm flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>افزودن به سبد خرید</span>
              </button>

              {/* Wishlist Toggle */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`h-13 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                  liked
                    ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#F0D78C]"
                    : "bg-[#0B101B] border-white/15 text-slate-200 hover:border-[#D4AF37]/50"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${
                    liked ? "fill-[#D4AF37] text-[#D4AF37]" : ""
                  }`}
                />
                <span className="sm:hidden">علاقه‌مندی</span>
              </button>
            </div>
          </div>

          {/* Luxury Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-300">
              <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>ارسال سریع به سراسر کشور</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>پرداخت امن اینترنتی</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-300">
              <RefreshCcw className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>ضمانت بازگشت ۷ روزه</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-white/10">
          <h2 className="text-xl sm:text-2xl font-black text-white mb-6">
            محصولات مشابه پیشنهادی
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
