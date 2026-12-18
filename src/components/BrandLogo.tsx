"use client";

import React from "react";
import Link from "next/link";
import { Crown } from "lucide-react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export default function BrandLogo({ size = "md", onClick }: BrandLogoProps) {
  const iconSizes = {
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  }[size];

  const titleSizes = {
    sm: "text-xl",
    md: "text-2xl sm:text-[26px]",
    lg: "text-3xl",
  }[size];

  return (
    <Link
      href="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 select-none focus:outline-none"
      aria-label="FASHION - LUXURY STYLE"
    >
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37]/20 via-[#131B2E] to-[#07090E] border border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.18)] group-hover:border-[#F0D78C]/80 transition-all duration-300">
        <Crown
          className={`${iconSizes} text-[#E5C76B] logo-crown-animate transition-transform duration-300 group-hover:scale-110`}
          strokeWidth={1.8}
        />
      </div>
      <div className="flex flex-col items-start leading-none" dir="ltr">
        <span
          className={`font-luxury font-bold tracking-[0.22em] text-gold-gradient ${titleSizes} transition-all duration-300 group-hover:tracking-[0.25em]`}
        >
          FASHION
        </span>
        <span className="text-[9px] sm:text-[10px] tracking-[0.34em] text-slate-400 font-medium mt-1 uppercase group-hover:text-[#E5C76B]/90 transition-colors">
          LUXURY STYLE
        </span>
      </div>
    </Link>
  );
}
