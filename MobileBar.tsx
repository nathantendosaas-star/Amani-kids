import React from "react";
import { Heart, Home, ShoppingBag, Store } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useStore } from "../../context/StoreContext";

export function MobileBar() {
  const { cartCount, setCartOpen } = useStore();
  const location = useLocation();

  const isPath = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[var(--ivory)]/96 backdrop-blur-sm border-t border-[var(--line)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-13 items-center">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isPath("/") ? "text-[var(--burgundy)]" : "text-[var(--ink-soft)]"
          }`}
        >
          <Home className="w-[18px] h-[18px]" strokeWidth={1.75} />
          <span>Home</span>
        </Link>

        <Link
          to="/shop"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isPath("/shop") || isPath("/category")
              ? "text-[var(--burgundy)]"
              : "text-[var(--ink-soft)]"
          }`}
        >
          <Store className="w-[18px] h-[18px]" strokeWidth={1.75} />
          <span>Shop</span>
        </Link>

        <Link
          to="/wishlist"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            isPath("/wishlist") ? "text-[var(--burgundy)]" : "text-[var(--ink-soft)]"
          }`}
        >
          <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
          <span>Saved</span>
        </Link>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[var(--ink-soft)]"
        >
          <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
          <span className="tabular-nums">Bag ({cartCount})</span>
        </button>
      </div>
    </nav>
  );
}
