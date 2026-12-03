import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { CATEGORIES } from "../../data/categories";
import { CompactWordmark } from "../art/BrandArtwork";

export function Header() {
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const updateHeaderState = () => {
      const isHome = location.pathname === "/";
      const hero = document.querySelector<HTMLElement>(".amani-hero-artwork");
      const stillOverHero = Boolean(isHome && hero && hero.getBoundingClientRect().bottom > 0);
      setHeroVisible(stillOverHero);
      setScrolled(window.scrollY > 8);
    };
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);
    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setCatOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCatOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
      isActive
        ? "text-[var(--burgundy)] border-[var(--burgundy)]"
        : "text-[var(--ink)] border-transparent hover:text-[var(--burgundy)]"
    }`;

  return (
    <>
      <header
        className={`z-50 bg-[var(--ivory)]/95 backdrop-blur-sm border-b border-[var(--line)] transition-all duration-300 ${location.pathname === "/" ? "amani-home-header" : "sticky top-0"} ${location.pathname === "/" && heroVisible ? "amani-home-header-over-hero" : ""} ${location.pathname === "/" && !heroVisible ? "amani-home-header-scrolled" : ""} ${
          scrolled ? "shadow-[0_2px_12px_rgba(30,26,27,0.05)]" : ""
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-15 flex items-center justify-between gap-4 sm:gap-8">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={`${location.pathname === "/" ? "flex" : "lg:hidden flex"} h-10 w-10 items-center justify-center text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" aria-label="Amani Kids Hub Home">
              <CompactWordmark />
            </Link>
          </div>

          {/* Focused Primary Navigation */}
          <nav
            className={`${location.pathname === "/" ? "hidden" : "hidden lg:flex"} items-center gap-8`}
            aria-label="Primary navigation"
          >
            <NavLink to="/shop" className={linkClass}>
              Shop
            </NavLink>

            <div ref={catRef} className="relative">
              <button
                type="button"
                aria-expanded={catOpen}
                aria-haspopup="true"
                onClick={() => setCatOpen((o) => !o)}
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
                  location.pathname.startsWith("/category/")
                    ? "text-[var(--burgundy)] border-[var(--burgundy)]"
                    : "text-[var(--ink)] border-transparent hover:text-[var(--burgundy)]"
                }`}
              >
                Categories
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    catOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {catOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.14 }}
                    className="absolute left-0 top-full mt-3 w-64 bg-[var(--surface)] border border-[var(--line)] shadow-[0_12px_28px_rgba(30,26,27,0.08)] py-2 z-50 rounded-md"
                  >
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        className="block px-4 py-2 text-sm text-[var(--ink)] hover:bg-[var(--ivory)] hover:text-[var(--burgundy)] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/coming-soon" className={linkClass}>
              Coming Soon
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </nav>

          {/* Compact Utility Actions */}
          <div className={`${location.pathname === "/" ? "hidden" : "flex"} items-center gap-1 sm:gap-2 shrink-0`}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="inline-flex h-10 items-center gap-2 px-2.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              <span className="tabular-nums text-xs font-semibold text-[var(--burgundy)]">
                ({cartCount})
              </span>
            </button>

          </div>
        </div>
      </header>

      {/* Clean Slide-Out Store Menu (Mobile + Secondary Destinations) */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-[75]"
            role="dialog"
            aria-modal="true"
            aria-label="Store navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[var(--ink)]/35 backdrop-blur-[3px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 w-full max-w-[460px] rounded-none bg-[var(--ivory)] border-r border-[var(--line)] shadow-[12px_0_48px_rgba(36,32,34,.10)] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 h-15 border-b border-[var(--line)]">
                <CompactWordmark />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center text-[var(--ink)] hover:text-[var(--burgundy)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-7 py-7 space-y-9">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)] pb-2">
                    Shop
                  </p>
                  <Link to="/" className="block py-2 text-base font-medium text-[var(--ink)] hover:text-[var(--burgundy)]">
                    Home
                  </Link>
                  <Link to="/shop" className="block py-2 text-base font-medium text-[var(--ink)] hover:text-[var(--burgundy)]">
                    All Products
                  </Link>
                  <Link to="/coming-soon" className="block py-2 text-base font-medium text-[var(--ink)] hover:text-[var(--burgundy)]">
                    Coming Soon
                  </Link>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)] pb-2">
                    Categories
                  </p>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      className="block py-1.5 text-sm text-[var(--ink)] hover:text-[var(--burgundy)]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>

                <div className="space-y-1 pt-5 border-t border-[var(--line)]">
                  <Link to="/wishlist" className="block py-1.5 text-sm text-[var(--ink)] hover:text-[var(--burgundy)]">
                    Saved Wishlist ({wishlist.length})
                  </Link>
                  <Link to="/orders" className="block py-1.5 text-sm text-[var(--ink)] hover:text-[var(--burgundy)]">
                    Orders (Demo)
                  </Link>
                  <Link to="/about" className="block py-1.5 text-sm text-[var(--ink)] hover:text-[var(--burgundy)]">
                    About the Store
                  </Link>
                  <Link to="/contact" className="block py-1.5 text-sm text-[var(--ink)] hover:text-[var(--burgundy)]">
                    Contact &amp; Directions
                  </Link>
                  <Link to="/admin" className="block py-1.5 text-sm font-semibold text-[var(--burgundy)]">
                    Store Admin Demo
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
