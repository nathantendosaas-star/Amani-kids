import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { INITIAL_PRODUCTS } from "../data/products";
import { sessionStore, storage, STORAGE_VERSION } from "../lib/storage";
import {
  AgeGroupId,
  CartItem,
  ComingSoonSignup,
  Order,
  OrderStatus,
  Product,
} from "../types/store";

type ProductOverrides = Record<
  string,
  Partial<Pick<Product, "status" | "publishedAt" | "name" | "price" | "category" | "ageGroups" | "badge" | "newArrival">>
>;

export interface ToastItem {
  id: string;
  message: string;
  tone?: "default" | "success" | "info";
}

interface StoreContextValue {
  products: Product[];
  liveProducts: Product[];
  vaultProducts: Product[];
  publishProducts: (ids: string[]) => void;
  unpublishProducts: (ids: string[]) => void;
  updateProduct: (
    id: string,
    patch: Partial<Pick<Product, "name" | "price" | "category" | "ageGroups">>
  ) => void;
  addDemoProduct: (draft: Omit<Product, "id" | "slug" | "publishedAt" | "isDemoData">) => Product;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "key">) => void;
  updateCartQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  orders: Order[];
  placeOrder: (order: Order) => void;
  setManualOrderStatus: (orderId: string, status: OrderStatus | undefined) => void;

  signups: ComingSoonSignup[];
  addSignup: (signup: Omit<ComingSoonSignup, "id" | "createdAt">) => { duplicate: boolean };

  demoSpeed: number;
  setDemoSpeed: (speed: number) => void;

  isAdminAuthed: boolean;
  setAdminAuthed: (authed: boolean) => void;

  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  toasts: ToastItem[];
  pushToast: (message: string, tone?: ToastItem["tone"]) => void;
  dismissToast: (id: string) => void;

  resetDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function ensureStorageVersion() {
  const current = storage.get<string | null>("version", null);
  if (current !== STORAGE_VERSION) {
    storage.clearAll();
    storage.set("version", STORAGE_VERSION);
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  ensureStorageVersion();

  const [overrides, setOverrides] = useState<ProductOverrides>(() =>
    storage.get<ProductOverrides>("product_overrides", {})
  );
  const [customProducts, setCustomProducts] = useState<Product[]>(() =>
    storage.get<Product[]>("custom_products", [])
  );
  const [cart, setCart] = useState<CartItem[]>(() => storage.get<CartItem[]>("cart", []));
  const [wishlist, setWishlist] = useState<string[]>(() => storage.get<string[]>("wishlist", []));
  const [orders, setOrders] = useState<Order[]>(() => storage.get<Order[]>("orders", []));
  const [signups, setSignups] = useState<ComingSoonSignup[]>(() =>
    storage.get<ComingSoonSignup[]>("signups", [])
  );
  const [demoSpeed, setDemoSpeedState] = useState<number>(() =>
    storage.get<number>("demo_speed", 1)
  );
  const [isAdminAuthed, setAdminAuthedState] = useState<boolean>(() =>
    sessionStore.get<boolean>("admin_authed", false)
  );
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Cross-tab synchronization
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || !e.key.startsWith("akh_")) return;
      const key = e.key.replace(/^akh_/, "");
      if (key === "product_overrides") {
        setOverrides(storage.get<ProductOverrides>("product_overrides", {}));
      } else if (key === "custom_products") {
        setCustomProducts(storage.get<Product[]>("custom_products", []));
      } else if (key === "cart") {
        setCart(storage.get<CartItem[]>("cart", []));
      } else if (key === "wishlist") {
        setWishlist(storage.get<string[]>("wishlist", []));
      } else if (key === "orders") {
        setOrders(storage.get<Order[]>("orders", []));
      } else if (key === "signups") {
        setSignups(storage.get<ComingSoonSignup[]>("signups", []));
      } else if (key === "demo_speed") {
        setDemoSpeedState(storage.get<number>("demo_speed", 1));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastItem["tone"] = "default") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const products = useMemo<Product[]>(() => {
    const mergedBase = [...INITIAL_PRODUCTS, ...customProducts].map((prod) => {
      const patch = overrides[prod.id];
      return patch ? { ...prod, ...patch } : prod;
    });
    return mergedBase;
  }, [customProducts, overrides]);

  const liveProducts = useMemo(
    () =>
      products
        .filter((p) => p.status === "live")
        .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0)),
    [products]
  );

  const vaultProducts = useMemo(
    () => products.filter((p) => p.status === "vault"),
    [products]
  );

  const publishProducts = useCallback(
    (ids: string[]) => {
      const now = Date.now();
      setOverrides((prev) => {
        const next: ProductOverrides = { ...prev };
        ids.forEach((id) => {
          next[id] = {
            ...next[id],
            status: "live",
            publishedAt: now,
            newArrival: true,
            badge: "New",
          };
        });
        storage.set("product_overrides", next);
        return next;
      });
    },
    []
  );

  const unpublishProducts = useCallback((ids: string[]) => {
    setOverrides((prev) => {
      const next: ProductOverrides = { ...prev };
      ids.forEach((id) => {
        next[id] = {
          ...next[id],
          status: "vault",
          publishedAt: null,
        };
      });
      storage.set("product_overrides", next);
      return next;
    });
  }, []);

  const updateProduct = useCallback(
    (
      id: string,
      patch: Partial<Pick<Product, "name" | "price" | "category" | "ageGroups">>
    ) => {
      setOverrides((prev) => {
        const next: ProductOverrides = {
          ...prev,
          [id]: { ...prev[id], ...patch },
        };
        storage.set("product_overrides", next);
        return next;
      });
      pushToast("Product updated in demo catalogue", "success");
    },
    [pushToast]
  );

  const addDemoProduct = useCallback(
    (draft: Omit<Product, "id" | "slug" | "publishedAt" | "isDemoData">) => {
      const id = `p-custom-${Date.now().toString(36)}`;
      const slug =
        draft.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || id;
      const newProduct: Product = {
        ...draft,
        id,
        slug,
        publishedAt: draft.status === "live" ? Date.now() : null,
        isDemoData: true,
      };
      setCustomProducts((prev) => {
        const next = [newProduct, ...prev];
        storage.set("custom_products", next);
        return next;
      });
      return newProduct;
    },
    []
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, "key">) => {
      const key = `${item.productId}::${item.size}::${item.color}`;
      setCart((prev) => {
        const existing = prev.find((c) => c.key === key);
        const next = existing
          ? prev.map((c) =>
              c.key === key ? { ...c, qty: Math.min(10, c.qty + item.qty) } : c
            )
          : [...prev, { ...item, key }];
        storage.set("cart", next);
        return next;
      });
      pushToast(`Added ${item.name} to your cart`, "success");
    },
    [pushToast]
  );

  const updateCartQty = useCallback((key: string, qty: number) => {
    setCart((prev) => {
      const next =
        qty <= 0
          ? prev.filter((c) => c.key !== key)
          : prev.map((c) => (c.key === key ? { ...c, qty: Math.min(10, qty) } : c));
      storage.set("cart", next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => {
      const next = prev.filter((c) => c.key !== key);
      storage.set("cart", next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    storage.set("cart", []);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        storage.set("wishlist", next);
        pushToast(exists ? "Removed from saved items" : "Saved to wishlist", "info");
        return next;
      });
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const placeOrder = useCallback((order: Order) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      storage.set("orders", next);
      return next;
    });
  }, []);

  const setManualOrderStatus = useCallback(
    (orderId: string, status: OrderStatus | undefined) => {
      setOrders((prev) => {
        const next = prev.map((o) =>
          o.id === orderId ? { ...o, manualStatus: status } : o
        );
        storage.set("orders", next);
        return next;
      });
      pushToast("Order status updated", "success");
    },
    [pushToast]
  );

  const addSignup = useCallback(
    (signup: Omit<ComingSoonSignup, "id" | "createdAt">) => {
      const normalizedContact = signup.contact.trim().toLowerCase();
      const duplicate = signups.some(
        (s) =>
          s.teaserId === signup.teaserId &&
          s.contact.trim().toLowerCase() === normalizedContact
      );
      if (duplicate) {
        return { duplicate: true };
      }
      const record: ComingSoonSignup = {
        ...signup,
        id: `su-${Date.now().toString(36)}`,
        createdAt: Date.now(),
      };
      setSignups((prev) => {
        const next = [record, ...prev];
        storage.set("signups", next);
        return next;
      });
      return { duplicate: false };
    },
    [signups]
  );

  const setDemoSpeed = useCallback((speed: number) => {
    setDemoSpeedState(speed);
    storage.set("demo_speed", speed);
  }, []);

  const setAdminAuthed = useCallback((authed: boolean) => {
    setAdminAuthedState(authed);
    sessionStore.set("admin_authed", authed);
  }, []);

  const resetDemo = useCallback(() => {
    storage.clearAll();
    storage.set("version", STORAGE_VERSION);
    setOverrides({});
    setCustomProducts([]);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setSignups([]);
    setDemoSpeedState(1);
    pushToast("Demo store restored to initial catalog", "info");
  }, [pushToast]);

  const value: StoreContextValue = {
    products,
    liveProducts,
    vaultProducts,
    publishProducts,
    unpublishProducts,
    updateProduct,
    addDemoProduct,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    orders,
    placeOrder,
    setManualOrderStatus,
    signups,
    addSignup,
    demoSpeed,
    setDemoSpeed,
    isAdminAuthed,
    setAdminAuthed,
    isSearchOpen,
    setSearchOpen,
    toasts,
    pushToast,
    dismissToast,
    resetDemo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

export type { AgeGroupId };
