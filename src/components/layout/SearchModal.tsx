import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { CATEGORIES, getCategoryMeta } from "../../data/categories";
import { formatUGX } from "../../lib/format";
import { ProductImage } from "../ui/ProductImage";

export function SearchModal() {
  const { isSearchOpen, setSearchOpen, liveProducts } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return liveProducts.slice(0, 6);
    return liveProducts.filter((p) => {
      const catName = getCategoryMeta(p.category).name.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        catName.includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.ageGroups.some((a) => a.toLowerCase().includes(q)) ||
        p.colors.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [liveProducts, query]);

  const go = (to: string) => {
    setSearchOpen(false);
    navigate(to);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search store products"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[var(--ink)]/30"
          />

          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl rounded-md bg-[var(--surface)] border border-[var(--line)] shadow-[0_18px_40px_rgba(30,26,27,0.12)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[var(--line)]">
              <Search className="w-4 h-4 text-[var(--ink-soft)] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search outfits, rompers, blankets, ages..."
                className="w-full bg-transparent text-sm sm:text-base text-[var(--ink)] placeholder:text-[var(--ink-soft)]/70 focus:outline-none"
                aria-label="Search catalogue"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center text-[var(--ink-soft)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs border-b border-[var(--line)] pb-3">
                <span className="text-[var(--ink-soft)] font-medium">Departments:</span>
                {CATEGORIES.slice(0, 5).map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => go(`/category/${cat.slug}`)}
                    className="font-medium text-[var(--ink)] hover:text-[var(--burgundy)] hover:underline"
                  >
                    {cat.shortName}
                  </button>
                ))}
              </div>

              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display text-lg text-[var(--ink)]">
                    No matching items found
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-soft)]">
                    Try searching by garment type such as romper, sweater, or blanket.
                  </p>
                  <button
                    type="button"
                    onClick={() => go("/shop")}
                    className="btn-primary mt-5"
                  >
                    Browse All Products
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[var(--ink-soft)]">
                    <span>
                      {query.trim()
                        ? `${results.length} matching ${results.length === 1 ? "item" : "items"}`
                        : "Suggested pieces"}
                    </span>
                    <button
                      type="button"
                      onClick={() => go(`/shop${query ? `?q=${encodeURIComponent(query)}` : ""}`)}
                      className="inline-flex items-center gap-1 font-medium text-[var(--burgundy)] hover:underline"
                    >
                      View in Shop <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {results.slice(0, 8).map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => go(`/product/${product.id}`)}
                        className="flex items-center gap-3.5 p-2 text-left hover:bg-[var(--ivory)] transition-colors rounded-sm"
                      >
                        <div className="w-14 shrink-0">
                          <ProductImage
                            src={product.imageSlots[0]?.path}
                            alt={product.name}
                            aspectRatio="4/5"
                            compact
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm text-[var(--ink)] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[var(--ink-soft)] mt-0.5">
                            {getCategoryMeta(product.category).shortName} · {product.ageGroups.join(", ")}
                          </p>
                          <p className="text-xs font-semibold text-[var(--burgundy)] tabular-nums mt-1">
                            {formatUGX(product.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
