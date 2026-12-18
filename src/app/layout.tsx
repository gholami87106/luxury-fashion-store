import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { db } from "@/db";
import { products, type Product } from "@/db/schema";
import { ensureDbReady } from "@/db/ensure-db";
import { asc, desc } from "drizzle-orm";

export const metadata: Metadata = {
  title: "FASHION – LUXURY STYLE | فروشگاه اینترنتی لباس برند و لوکس",
  description:
    "جدیدترین کالکشن لباس‌های برند و خاص زنانه و مردانه، هودی، پالتو، کاپشن و اکسسوری لوکس با طراحی مدرن و مینیمال.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  let initialProducts: Product[] = [];
  try {
    await ensureDbReady();
    initialProducts = await db
      .select()
      .from(products)
      .orderBy(desc(products.isBestseller), asc(products.id));
  } catch {
    initialProducts = [];
  }

  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#D4AF37]/30 selection:text-[#F0D78C]">
        <AppShell initialProducts={initialProducts}>{children}</AppShell>
      </body>
    </html>
  );
}
