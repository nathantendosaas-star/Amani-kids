import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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

const MIN_ROUTE_LOADER_MS = 350;
const REDUCED_ROUTE_LOADER_MS = 250;
const ROUTE_LOADER_FAILSAFE_MS = 15000;

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24 text-center text-sm text-[var(--ink-soft)]">
      Preparing page...
    </div>
  );
}

/** Signals only after the destination route (including any lazy chunk) has committed. */
function RouteReadySignal({
  pending,
  onReady,
}: {
  pending: boolean;
  onReady: () => void;
}) {
  useEffect(() => {
    if (pending) onReady();
  }, [pending, onReady]);

  return null;
}

function StoreShell() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const [loaderMode, setLoaderMode] = useState<"initial" | "route" | null>("initial");
  const [loaderKey, setLoaderKey] = useState(0);
  const [routePending, setRoutePending] = useState(false);

  const hasMountedRef = useRef(false);
  const routeTransitionRef = useRef(false);
  const transitionStartedAtRef = useRef(0);
  const initialTimerRef = useRef<number | null>(null);
  const routeHideTimerRef = useRef<number | null>(null);
  const routeFailsafeTimerRef = useRef<number | null>(null);

  // The initial reveal is short; the app shell is already mounted when this timer starts.
  useEffect(() => {
    initialTimerRef.current = window.setTimeout(() => {
      setLoaderMode((current) => (current === "initial" ? null : current));
    }, prefersReduced ? 300 : 420);

    return () => {
      if (initialTimerRef.current !== null) {
        window.clearTimeout(initialTimerRef.current);
      }
    };
  }, [prefersReduced]);

  // Show the loader before the browser paints the next route. This effect is keyed only
  // to the router location, so rendering the new page cannot cancel its own hide timer.
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (initialTimerRef.current !== null) {
      window.clearTimeout(initialTimerRef.current);
      initialTimerRef.current = null;
    }
    if (routeHideTimerRef.current !== null) {
      window.clearTimeout(routeHideTimerRef.current);
      routeHideTimerRef.current = null;
    }
    if (routeFailsafeTimerRef.current !== null) {
      window.clearTimeout(routeFailsafeTimerRef.current);
      routeFailsafeTimerRef.current = null;
    }

    transitionStartedAtRef.current = performance.now();
    routeTransitionRef.current = true;
    setRoutePending(true);
    setLoaderMode("route");
    setLoaderKey((key) => key + 1);
    window.scrollTo({ top: 0, behavior: "auto" });

    // A failed lazy chunk or unexpected render error must never leave a permanent overlay.
    routeFailsafeTimerRef.current = window.setTimeout(() => {
      routeTransitionRef.current = false;
      setRoutePending(false);
      setLoaderMode(null);
    }, ROUTE_LOADER_FAILSAFE_MS);

    return () => {
      if (routeHideTimerRef.current !== null) {
        window.clearTimeout(routeHideTimerRef.current);
        routeHideTimerRef.current = null;
      }
      if (routeFailsafeTimerRef.current !== null) {
        window.clearTimeout(routeFailsafeTimerRef.current);
        routeFailsafeTimerRef.current = null;
      }
    };
  }, [location.key]);

  const handleRouteReady = useCallback(() => {
    if (!routeTransitionRef.current) return;

    routeTransitionRef.current = false;
    setRoutePending(false);

    if (routeFailsafeTimerRef.current !== null) {
      window.clearTimeout(routeFailsafeTimerRef.current);
      routeFailsafeTimerRef.current = null;
    }

    const minimum = prefersReduced
      ? REDUCED_ROUTE_LOADER_MS
      : MIN_ROUTE_LOADER_MS;
    const elapsed = performance.now() - transitionStartedAtRef.current;
    const remaining = Math.max(0, minimum - elapsed);

    routeHideTimerRef.current = window.setTimeout(() => {
      setLoaderMode(null);
      routeHideTimerRef.current = null;
    }, remaining);
  }, [prefersReduced]);

  return (
    <>
      <BrandLoader
        isVisible={loaderMode !== null}
        mode={loaderMode ?? "route"}
        loaderKey={loaderKey}
      />

      <div className="min-h-screen flex flex-col bg-[var(--ivory)] text-[var(--ink)]">
        <Header />

        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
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
            <RouteReadySignal
              key={location.key}
              pending={routePending}
              onReady={handleRouteReady}
            />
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
