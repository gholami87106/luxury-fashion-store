"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  LogOut,
  Menu,
  Search,
  Settings2,
  Share2,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useStore } from "@/context/StoreContext";
import { formatToman, toPersianDigits } from "@/lib/sample-data";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    products,
    cartTotalCount,
    setIsCartOpen,
    wishlistIds,
    setIsWishlistOpen,
    user,
    logout,
    openAuthModal,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    activeGender,
    setActiveGender,
    onlyDiscounted,
    setOnlyDiscounted,
    resetCatalogFilters,
    showToast,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  const scrollToCatalog = () => {
    setTimeout(() => {
      const el = document.getElementById("catalog-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  };

  const handleNavAction = (type: "home" | "women" | "men" | "accessories" | "discounts") => {
    setMobileMenuOpen(false);
    if (type === "home") {
      resetCatalogFilters();
      if (pathname !== "/") {
        router.push("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (type === "women") {
      setActiveCategory("all");
      setActiveGender("women");
      setOnlyDiscounted(false);
    } else if (type === "men") {
      setActiveCategory("all");
      setActiveGender("men");
      setOnlyDiscounted(false);
    } else if (type === "accessories") {
      setActiveCategory("accessories");
      setActiveGender("all");
      setOnlyDiscounted(false);
    } else if (type === "discounts") {
      setActiveCategory("all");
      setActiveGender("all");
      setOnlyDiscounted(true);
    }

    if (pathname !== "/") {
      router.push("/#catalog-section");
    } else {
      scrollToCatalog();
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    if (pathname !== "/") {
      router.push("/#catalog-section");
    } else {
      scrollToCatalog();
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-header">
      {/* Top Luxury Strip */}
      <div className="border-b border-white/[0.05] bg-[#05070B]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] sm:text-xs text-slate-400">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-300 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              آنلاین
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 hidden sm:inline" />
            <span className="truncate">
              ارسال رایگان VIP برای سفارش‌های بالای ۵ میلیون تومان • کالکشن نمونه ۲۰۲۶
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.origin);
                  showToast("لینک آنلاین فروشگاه کپی شد!", "success");
                } catch {
                  showToast(window.location.origin, "info");
                }
              }}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#E5C76B] transition-colors font-medium"
              title="کپی آدرس آنلاین فروشگاه"
            >
              <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>کپی لینک سایت</span>
            </button>
            <span className="hidden md:inline text-white/15">|</span>
            <Link
              href="/admin"
              className="hidden md:inline-flex items-center gap-1.5 text-[#E5C76B] hover:text-white transition-colors font-medium"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>پنل مدیریت محصولات</span>
            </Link>
            <span className="hidden md:inline text-white/15">|</span>
            <Link
              href="/contact"
              className="hidden md:inline hover:text-[#E5C76B] transition-colors"
            >
              پشتیبانی اختصاصی ۲۴/۷
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Mobile Hamburger + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 hover:border-[#D4AF37]/50 hover:text-[#E5C76B] transition-all"
              aria-label="باز کردن منو"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <BrandLogo onClick={() => resetCatalogFilters()} />
          </div>

          {/* Live Search Input (Desktop & Tablet) */}
          <div ref={searchBoxRef} className="hidden md:block relative flex-1 max-w-md xl:max-w-lg">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="جستجوی زنده در میان هودی، پالتو، کاپشن، اکسسوری..."
                className="w-full h-11 pr-11 pl-9 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]/65 focus:bg-[#0D1322] transition-all"
              />
              <Search className="w-4 h-4 text-[#D4AF37] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="پاک کردن جستجو"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Live Instant Search Dropdown */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full mt-2 inset-x-0 rounded-2xl bg-[#0B101B]/98 border border-[#D4AF37]/30 backdrop-blur-2xl shadow-2xl overflow-hidden z-50">
                {liveSearchResults.length === 0 ? (
                  <div className="p-5 text-center text-xs text-slate-400">
                    محصولی با عبارت «{searchQuery}» یافت نشد.
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.06]">
                    {liveSearchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.id}`}
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center gap-3.5 p-3 hover:bg-white/[0.04] transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-14 object-cover rounded-lg border border-white/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-100 truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#E5C76B] whitespace-nowrap">
                          {formatToman(item.price)}
                        </span>
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 text-center text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                    >
                      مشاهده همه نتایج در فروشگاه
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right User Actions: Auth, Wishlist, Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Login / Register OR Active User */}
            {user ? (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-[#D4AF37]/25">
                <User className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-semibold text-slate-200 max-w-[110px] truncate">
                  {user.fullName}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  title="خروج از حساب"
                  className="mr-1 p-1 text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 h-11 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 text-xs lg:text-sm font-medium text-slate-200 hover:text-[#E5C76B] transition-all"
              >
                <User className="w-4 h-4 text-[#D4AF37]" />
                <span>ورود | ثبت‌نام</span>
              </button>
            )}

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 text-slate-200 hover:text-[#E5C76B] transition-all"
              aria-label="علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
            >
              <Heart
                className={`w-5 h-5 transition-transform duration-300 ${
                  wishlistIds.length > 0 ? "fill-[#D4AF37] text-[#D4AF37]" : ""
                }`}
              />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#D4AF37] text-[#07090E] text-[11px] font-extrabold flex items-center justify-center shadow-lg">
                  {toPersianDigits(wishlistIds.length)}
                </span>
              )}
            </button>

            {/* Cart Button with Live Badge */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3 sm:px-4 h-11 rounded-xl bg-gradient-to-r from-[#D4AF37]/20 to-[#D4AF37]/10 border border-[#D4AF37]/45 hover:border-[#F0D78C] text-slate-100 transition-all shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5 text-[#E5C76B]" />
              <span className="hidden xl:inline text-xs font-semibold text-[#F0D78C]">
                سبد خرید
              </span>
              <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#D4AF37] text-[#07090E] text-xs font-extrabold flex items-center justify-center">
                {toPersianDigits(cartTotalCount)}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Category Navigation Menu */}
        <nav
          aria-label="منوی اصلی دسته‌بندی‌ها"
          className="hidden lg:flex items-center justify-between pt-3 mt-3 border-t border-white/[0.06]"
        >
          <ul className="flex items-center gap-1 xl:gap-2">
            <li>
              <button
                type="button"
                onClick={() => handleNavAction("home")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === "/" &&
                  activeGender === "all" &&
                  activeCategory === "all" &&
                  !onlyDiscounted
                    ? "text-[#E5C76B] bg-[#D4AF37]/12 border border-[#D4AF37]/30"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                خانه
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavAction("women")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === "/" && activeGender === "women"
                    ? "text-[#E5C76B] bg-[#D4AF37]/12 border border-[#D4AF37]/30"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                زنانه
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavAction("men")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === "/" && activeGender === "men"
                    ? "text-[#E5C76B] bg-[#D4AF37]/12 border border-[#D4AF37]/30"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                مردانه
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavAction("accessories")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === "/" && activeCategory === "accessories"
                    ? "text-[#E5C76B] bg-[#D4AF37]/12 border border-[#D4AF37]/30"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                اکسسوری
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavAction("discounts")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all inline-flex items-center gap-1.5 ${
                  pathname === "/" && onlyDiscounted
                    ? "text-[#E5C76B] bg-[#D4AF37]/15 border border-[#D4AF37]/35"
                    : "text-[#E5C76B]/90 hover:text-[#F0D78C] hover:bg-[#D4AF37]/10"
                }`}
              >
                <span>تخفیفات</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#F0D78C] font-bold">
                  ۵۰٪
                </span>
              </button>
            </li>
            <li>
              <Link
                href="/contact"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all inline-block ${
                  pathname === "/contact"
                    ? "text-[#E5C76B] bg-[#D4AF37]/12 border border-[#D4AF37]/30"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                تماس با ما
              </Link>
            </li>
          </ul>

          <Link
            href="/admin"
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              pathname === "/admin"
                ? "bg-[#D4AF37] text-[#07090E] border-[#D4AF37]"
                : "border-[#D4AF37]/35 text-[#E5C76B] hover:bg-[#D4AF37]/15"
            }`}
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>مدیریت و ویرایش محصولات</span>
          </Link>
        </nav>
      </div>

      {/* Mobile Hamburger Menu & Search Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080C15]/98 backdrop-blur-2xl px-4 pt-4 pb-6 space-y-4 animate-page-enter">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی نام محصول..."
              className="w-full h-11 pr-10 pl-9 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
            />
            <Search className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleNavAction("home")}
              className="py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-right text-sm text-slate-100 hover:border-[#D4AF37]/50"
            >
              خانه
            </button>
            <button
              type="button"
              onClick={() => handleNavAction("women")}
              className="py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-right text-sm text-slate-100 hover:border-[#D4AF37]/50"
            >
              زنانه
            </button>
            <button
              type="button"
              onClick={() => handleNavAction("men")}
              className="py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-right text-sm text-slate-100 hover:border-[#D4AF37]/50"
            >
              مردانه
            </button>
            <button
              type="button"
              onClick={() => handleNavAction("accessories")}
              className="py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-right text-sm text-slate-100 hover:border-[#D4AF37]/50"
            >
              اکسسوری
            </button>
            <button
              type="button"
              onClick={() => handleNavAction("discounts")}
              className="py-2.5 px-3 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/35 text-right text-sm font-semibold text-[#E5C76B]"
            >
              تخفیفات ویژه (تا ۵۰٪)
            </button>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-right text-sm text-slate-100 hover:border-[#D4AF37]/50"
            >
              تماس با ما
            </Link>
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#D4AF37]/40 text-sm font-semibold text-[#E5C76B] bg-[#D4AF37]/10"
            >
              <Settings2 className="w-4 h-4" />
              <span>پنل مدیریت محصولات</span>
            </Link>

            {user ? (
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="text-xs text-slate-200 font-semibold">
                  کاربر: {user.fullName}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-rose-400 font-semibold"
                >
                  خروج از حساب
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal("login");
                }}
                className="btn-gold py-2.5 rounded-xl text-sm text-center"
              >
                ورود و ثبت‌نام در سایت
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
