import React, { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { CartDrawer } from "./components/cart/CartDrawer";
import { BrandLoader } from "./components/layout/BrandLoader";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { MobileBar } from "./components/layout/MobileBar";
import { SearchModal } from "./components/layout/SearchModal";
import { ToastContainer } from "./components/ui/ToastContainer";
import { StoreProvider } from "./context/StoreContext";
import { AboutPage } from "./pages/AboutPage";
import { CartPage } from "./pages/CartPage";
import { CategoryPage } from "./pages/CategoryPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ComingSoonPage } from "./pages/ComingSoonPage";
import { ContactPage } from "./pages/ContactPage";
import { Home } from "./pages/Home";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ProductDetail } from "./pages/ProductDetail";
import { Shop } from "./pages/Shop";
import { TrackOrderPage } from "./pages/TrackOrderPage";
import { WishlistPage } from "./pages/WishlistPage";

const AdminPage = lazy(() =>
  import("./pages/AdminPage").then((m) => ({ default: m.AdminPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24 text-center text-sm text-[var(--ink-soft)]">
      Preparing page...
    </div>
  );
}

function StoreShell() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const [displayLocation, setDisplayLocation] = useState(location);
  const [loaderMode, setLoaderMode] = useState<"initial" | "route" | null>("initial");
  const [loaderKey, setLoaderKey] = useState(0);

  // Initial page load reveal
  useEffect(() => {
    const duration = prefersReduced ? 280 : 1050;
    const timer = window.setTimeout(() => {
      setLoaderMode((prev) => (prev === "initial" ? null : prev));
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  // Unified route transition using the exact same full-screen BrandLoader
  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      if (
        location.search !== displayLocation.search ||
        location.hash !== displayLocation.hash
      ) {
        setDisplayLocation(location);
      }
      return;
    }

    setLoaderMode("route");
    setLoaderKey((k) => k + 1);

    const swapDelay = prefersReduced ? 40 : 140;
    const hideDelay = prefersReduced ? 200 : 520;

    const swapTimer = window.setTimeout(() => {
      setDisplayLocation(location);
      window.scrollTo({ top: 0, behavior: "auto" });
    }, swapDelay);

    const hideTimer = window.setTimeout(() => {
      setLoaderMode(null);
    }, hideDelay);

    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(hideTimer);
    };
  }, [
    location,
    displayLocation.pathname,
    displayLocation.search,
    displayLocation.hash,
    prefersReduced,
  ]);

  const isPendingSwap = location.pathname !== displayLocation.pathname;
  const loaderVisible = loaderMode !== null || isPendingSwap;
  const activeMode = isPendingSwap ? "route" : loaderMode ?? "route";

  return (
    <>
      <BrandLoader
        isVisible={loaderVisible}
        mode={activeMode}
        loaderKey={loaderKey}
      />

      <div className="min-h-screen flex flex-col bg-[var(--ivory)] text-[var(--ink)]">
        <Header />

        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <Routes location={displayLocation}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/track/:orderId" element={<TrackOrderPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/coming-soon" element={<ComingSoonPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <MobileBar />
        <CartDrawer />
        <SearchModal />
        <ToastContainer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <StoreShell />
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
