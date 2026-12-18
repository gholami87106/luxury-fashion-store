"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Crown, Sparkles } from "lucide-react";
import { HERO_SLIDES, toPersianDigits } from "@/lib/sample-data";
import { useStore } from "@/context/StoreContext";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const { setActiveGender, setActiveCategory, setOnlyDiscounted } = useStore();

  const total = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  const handleHeroCta = (genderFilter?: string) => {
    setActiveCategory("all");
    setOnlyDiscounted(false);
    setActiveGender(genderFilter ?? "all");
    document
      .getElementById("bestsellers-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="اسلایدر کالکشن جدید"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8"
    >
      <div className="relative h-[460px] sm:h-[540px] lg:h-[610px] rounded-3xl overflow-hidden border border-[#D4AF37]/25 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.92)] bg-[#07090E]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Slide Background Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover object-left sm:object-center transition-transform duration-[6500ms] ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
              />

              {/* Multi-layered Obsidian & Midnight Gradient Overlays for RTL Readability */}
              <div className="absolute inset-0 bg-gradient-to-l from-[#07090E]/95 via-[#07090E]/72 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-transparent to-[#07090E]/35" />

              {/* Subtle Golden Ambient Glow */}
              <div className="absolute -top-24 right-10 w-80 h-80 rounded-full bg-[#D4AF37]/12 blur-3xl pointer-events-none" />

              {/* Editorial Text Content */}
              <div className="relative z-20 h-full flex items-center px-6 sm:px-12 lg:px-16">
                <div
                  className={`max-w-xl space-y-5 transition-all duration-700 delay-100 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                >
                  {/* Collection Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 backdrop-blur-md">
                    <Crown className="w-4 h-4 text-[#E5C76B]" />
                    <span className="text-xs sm:text-sm font-bold text-[#F0D78C] tracking-wide">
                      {slide.badge}
                    </span>
                  </div>

                  {/* Main Title */}
                  <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.22] tracking-tight">
                    {slide.title}
                  </h1>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-lg text-slate-300 leading-relaxed font-normal max-w-lg">
                    {slide.description}
                  </p>

                  {/* Accent Caption */}
                  <div className="flex items-center gap-2 text-xs text-[#E5C76B]/85">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{slide.accentNote}</span>
                  </div>

                  {/* Champagne Gold CTA */}
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleHeroCta(slide.filterGender)}
                      className="btn-gold px-7 sm:px-9 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base shadow-xl"
                    >
                      {slide.ctaText}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setOnlyDiscounted(true);
                        document
                          .getElementById("catalog-section")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 py-3.5 sm:py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#D4AF37]/50 text-xs sm:text-sm font-semibold text-slate-100 backdrop-blur-md transition-all"
                    >
                      مشاهده تخفیفات ۵۰٪
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Previous & Next Controls */}
        <div className="absolute bottom-6 left-6 sm:left-10 z-30 flex items-center gap-2.5">
          <button
            type="button"
            onClick={prevSlide}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#07090E]/80 hover:bg-[#D4AF37] text-slate-200 hover:text-[#07090E] border border-white/15 hover:border-[#D4AF37] backdrop-blur-md flex items-center justify-center transition-all"
            aria-label="اسلاید قبلی"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#07090E]/80 hover:bg-[#D4AF37] text-slate-200 hover:text-[#07090E] border border-white/15 hover:border-[#D4AF37] backdrop-blur-md flex items-center justify-center transition-all"
            aria-label="اسلاید بعدی"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Pagination Dots */}
        <div className="absolute bottom-7 right-6 sm:right-12 z-30 flex items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => {
            const active = idx === current;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`اسلاید ${toPersianDigits(idx + 1)}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  active
                    ? "w-9 bg-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.8)]"
                    : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            );
          })}
          <span className="mr-2 text-xs text-slate-400 font-medium hidden sm:inline">
            {toPersianDigits(current + 1)} / {toPersianDigits(total)}
          </span>
        </div>
      </div>
    </section>
  );
}
