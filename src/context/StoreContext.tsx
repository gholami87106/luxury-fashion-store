"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Order, Product } from "@/db/schema";

export interface CartItem {
  key: string;
  productId: number;
  name: string;
  image: string;
  price: number;
  originalPrice: number | null;
  size: string;
  color: string;
  quantity: number;
}

export interface AuthUser {
  id: number;
  fullName: string;
  identifier: string;
  role: string;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  title: string;
}

export type SortOption = "bestseller" | "newest" | "price-asc" | "price-desc";

interface StoreContextValue {
  products: Product[];
  loadingProducts: boolean;
  refreshProducts: () => Promise<void>;

  cart: CartItem[];
  addToCart: (
    product: Product,
    options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  removeFromCart: (key: string) => void;
  updateCartQuantity: (key: string, delta: number) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;
  cartDiscountSaved: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  wishlistIds: number[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  wishlistProducts: Product[];
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  logout: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authMode: "login" | "register";
  openAuthModal: (mode?: "login" | "register") => void;

  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  lastOrder: Order | null;
  setLastOrder: (order: Order | null) => void;

  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  activeGender: string;
  setActiveGender: (g: string) => void;
  onlyDiscounted: boolean;
  setOnlyDiscounted: (val: boolean) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  resetCatalogFilters: () => void;

  toasts: ToastMessage[];
  showToast: (title: string, type?: "success" | "error" | "info") => void;
  dismissToast: (id: string) => void;
}

const CART_STORAGE_KEY = "fashion_luxury_cart_v1";
const WISHLIST_STORAGE_KEY = "fashion_luxury_wishlist_v1";
const USER_STORAGE_KEY = "fashion_luxury_user_v1";

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({
  children,
  initialProducts = [],
}: {
  children: React.ReactNode;
  initialProducts?: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(
    initialProducts.length === 0
  );

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeGender, setActiveGender] = useState("all");
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("bestseller");

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, type: "success" | "error" | "info" = "success") => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3800);
    },
    []
  );

  const refreshProducts = useCallback(async () => {
    try {
      setLoadingProducts(true);
      const res = await fetch("/api/products", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.products)) {
          setProducts(data.products);
        }
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  // Hydrate LocalStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlistIds(parsed);
      }
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.identifier) setUserState(parsed);
      }
    } catch (err) {
      console.error("Error hydrating localStorage:", err);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Fetch products if initialProducts was empty
  useEffect(() => {
    if (initialProducts.length === 0) {
      refreshProducts();
    } else {
      setProducts(initialProducts);
      setLoadingProducts(false);
    }
  }, [initialProducts, refreshProducts]);

  // Persist cart
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.error("Failed to save cart:", err);
    }
  }, [cart, hydrated]);

  // Persist wishlist
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch (err) {
      console.error("Failed to save wishlist:", err);
    }
  }, [wishlistIds, hydrated]);

  const setUser = useCallback((nextUser: AuthUser | null) => {
    setUserState(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (err) {
      console.error("Failed to save user:", err);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    showToast("شما از حساب کاربری خود خارج شدید.", "info");
  }, [setUser, showToast]);

  const openAuthModal = useCallback((mode: "login" | "register" = "login") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  // Sync cart prices/names if admin edits a product
  useEffect(() => {
    if (products.length === 0) return;
    setCart((prev) =>
      prev.map((item) => {
        const latest = products.find((p) => p.id === item.productId);
        if (!latest) return item;
        if (
          latest.price !== item.price ||
          latest.name !== item.name ||
          latest.image !== item.image ||
          latest.originalPrice !== item.originalPrice
        ) {
          return {
            ...item,
            name: latest.name,
            image: latest.image,
            price: latest.price,
            originalPrice: latest.originalPrice ?? null,
          };
        }
        return item;
      })
    );
  }, [products]);

  const addToCart = useCallback(
    (
      product: Product,
      options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      if (!product.inStock) {
        showToast("این محصول در حال حاضر ناموجود است.", "error");
        return;
      }

      const chosenSize =
        options?.size ||
        (Array.isArray(product.sizes) && product.sizes.length > 0
          ? product.sizes[0]
          : "L");
      const chosenColor =
        options?.color ||
        (Array.isArray(product.colors) && product.colors.length > 0
          ? product.colors[0].name
          : "مشکی ابسیدین");
      const qtyToAdd = Math.max(1, options?.quantity ?? 1);
      const itemKey = `${product.id}_${chosenSize}_${chosenColor}`;

      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === itemKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + qtyToAdd,
          };
          return updated;
        }
        return [
          ...prev,
          {
            key: itemKey,
            productId: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            originalPrice: product.originalPrice ?? null,
            size: chosenSize,
            color: chosenColor,
            quantity: qtyToAdd,
          },
        ];
      });

      showToast(`«${product.name}» به سبد خرید اضافه شد.`, "success");
      if (options?.openDrawer) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast("محصول از سبد خرید حذف شد.", "info");
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          const nextQty = item.quantity + delta;
          return nextQty <= 0 ? null : { ...item, quantity: nextQty };
        })
        .filter((item): item is CartItem => item !== null)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartDiscountSaved = useMemo(
    () =>
      cart.reduce((sum, item) => {
        if (item.originalPrice && item.originalPrice > item.price) {
          return sum + (item.originalPrice - item.price) * item.quantity;
        }
        return sum;
      }, 0),
    [cart]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`«${product.name}» از علاقه‌مندی‌ها حذف شد.`, "info");
          return prev.filter((id) => id !== product.id);
        } else {
          showToast(`«${product.name}» به علاقه‌مندی‌ها اضافه شد.`, "success");
          return [...prev, product.id];
        }
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: number) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  const resetCatalogFilters = useCallback(() => {
    setSearchQuery("");
    setActiveCategory("all");
    setActiveGender("all");
    setOnlyDiscounted(false);
    setSortBy("bestseller");
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      loadingProducts,
      refreshProducts,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      cartTotalCount,
      cartSubtotal,
      cartDiscountSaved,
      isCartOpen,
      setIsCartOpen,
      wishlistIds,
      toggleWishlist,
      isInWishlist,
      wishlistProducts,
      isWishlistOpen,
      setIsWishlistOpen,
      user,
      setUser,
      logout,
      isAuthModalOpen,
      setIsAuthModalOpen,
      authMode,
      openAuthModal,
      isCheckoutOpen,
      setIsCheckoutOpen,
      lastOrder,
      setLastOrder,
      searchQuery,
      setSearchQuery,
      activeCategory,
      setActiveCategory,
      activeGender,
      setActiveGender,
      onlyDiscounted,
      setOnlyDiscounted,
      sortBy,
      setSortBy,
      resetCatalogFilters,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      products,
      loadingProducts,
      refreshProducts,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      cartTotalCount,
      cartSubtotal,
      cartDiscountSaved,
      isCartOpen,
      wishlistIds,
      toggleWishlist,
      isInWishlist,
      wishlistProducts,
      isWishlistOpen,
      user,
      setUser,
      logout,
      isAuthModalOpen,
      authMode,
      openAuthModal,
      isCheckoutOpen,
      lastOrder,
      searchQuery,
      activeCategory,
      activeGender,
      onlyDiscounted,
      sortBy,
      resetCatalogFilters,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
