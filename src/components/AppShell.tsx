"use client";

import React from "react";
import type { Product } from "@/db/schema";
import { StoreProvider } from "@/context/StoreContext";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import WishlistDrawer from "./WishlistDrawer";
import AuthModal from "./AuthModal";
import CheckoutModal from "./CheckoutModal";
import ToastContainer from "./ToastContainer";

export default function AppShell({
  children,
  initialProducts = [],
}: {
  children: React.ReactNode;
  initialProducts?: Product[];
}) {
  return (
    <StoreProvider initialProducts={initialProducts}>
      <div className="min-h-screen flex flex-col bg-[#07090E] text-[#F8FAFC]">
        <Header />
        <main className="flex-1 animate-page-enter">{children}</main>
        <Footer />
        <CartDrawer />
        <WishlistDrawer />
        <AuthModal />
        <CheckoutModal />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
