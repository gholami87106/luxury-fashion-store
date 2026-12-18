import React from "react";
import HeroSlider from "@/components/HeroSlider";
import CategoryGrid from "@/components/CategoryGrid";
import CatalogSection from "@/components/CatalogSection";
import DiscountBanner from "@/components/DiscountBanner";

export default function HomePage() {
  return (
    <div className="space-y-2">
      <HeroSlider />
      <CategoryGrid />
      <CatalogSection />
      <DiscountBanner />
    </div>
  );
}
