import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Trash2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { formatUGX } from "../../lib/format";
import { cartWhatsAppText, waLink } from "../../lib/whatsapp";
import { TentIcon } from "../art/BrandArtwork";
import { ProductImage } from "../ui/ProductImage";
import { QuantitySelector } from "../ui/QuantitySelector";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, setCartOpen]);

  const go = (to: string) => {
    setCartOpen(false);
    navigate(to);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[var(--ink)]/30"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-[var(--ivory)] border-l border-[var(--line)] flex flex-col h-full"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--line)]">
              <div>
                <h2 className="font-display text-lg font-medium text-[var(--ink)]">
                  Shopping Bag
                </h2>
                <p className="text-xs text-[var(--ink-soft)] tabular-nums">
                  {cartCount} {cartCount === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center text-[var(--ink)] hover:text-[var(--burgundy)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <TentIcon className="w-9 h-9 mb-4" />
                <h3 className="font-display text-xl font-medium text-[var(--ink)]">
                  Your bag is empty
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)] max-w-xs">
                  Explore outfits, baby rompers, sweaters, and blankets to add items here.
                </p>
                <button
                  type="button"
                  onClick={() => go("/shop")}
                  className="btn-primary mt-6"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 divide-y divide-[var(--line)]">
                  {cart.map((item) => (
                    <div key={item.key} className="flex gap-4 py-4">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={() => setCartOpen(false)}
                        className="w-18 shrink-0"
                      >
                        <ProductImage
                          src={item.imagePath}
                          alt={item.name}
                          aspectRatio="4/5"
                          compact
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to={`/product/${item.productId}`}
                              onClick={() => setCartOpen(false)}
                              className="text-sm font-medium text-[var(--ink)] hover:text-[var(--burgundy)] line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-[var(--ink-soft)] mt-0.5">
                              {item.size}
                              {item.color ? ` · ${item.color}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[var(--ink-soft)] hover:text-[var(--red)] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <QuantitySelector
                            value={item.qty}
                            onChange={(next) => updateCartQty(item.key, next)}
                            compact
                          />
                          <span className="text-sm font-semibold text-[var(--ink)] tabular-nums">
                            {formatUGX(item.unitPrice * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[var(--line)] bg-[var(--surface)] p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--ink-soft)]">
                      Subtotal (Demo Pricing)
                    </span>
                    <span className="text-base font-semibold text-[var(--ink)] tabular-nums">
                      {formatUGX(cartSubtotal)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => go("/checkout")}
                    className="btn-primary w-full"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <button
                      type="button"
                      onClick={() => go("/cart")}
                      className="font-medium text-[var(--ink)] hover:text-[var(--burgundy)] underline underline-offset-4"
                    >
                      View Full Bag
                    </button>
                    <a
                      href={waLink(cartWhatsAppText(cart, cartSubtotal))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--green)] hover:underline underline-offset-4"
                    >
                      Order via WhatsApp
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
