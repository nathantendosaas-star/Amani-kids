import React from "react";
import { ArrowRight, MessageCircle, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { ProductImage } from "../components/ui/ProductImage";
import { QuantitySelector } from "../components/ui/QuantitySelector";
import { useStore } from "../context/StoreContext";
import { formatUGX } from "../lib/format";
import { cartWhatsAppText, waLink } from "../lib/whatsapp";

export function CartPage() {
  const { cart, cartSubtotal, updateCartQty, removeFromCart, clearCart } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Shopping Bag" }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--line)]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
            Shopping Bag
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Review your items before proceeding to demo checkout or WhatsApp ordering.
          </p>
        </div>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-[var(--red)] hover:underline self-start sm:self-auto"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="py-12">
          <EmptyState
            title="Your bag is empty"
            description="Browse outfits, baby rompers, sweaters, blankets, and backpacks to fill your bag."
            actionLabel="Browse Collection"
            actionTo="/shop"
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 divide-y divide-[var(--line)] border-b border-[var(--line)]">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col sm:flex-row sm:items-center gap-4 py-5"
              >
                <Link to={`/product/${item.productId}`} className="w-22 shrink-0">
                  <ProductImage
                    src={item.imagePath}
                    alt={item.name}
                    aspectRatio="4/5"
                    compact
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.productId}`}
                    className="font-medium text-base text-[var(--ink)] hover:text-[var(--burgundy)]"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[var(--ink-soft)] mt-1">
                    Size: {item.size}
                    {item.color ? ` · Colour: ${item.color}` : ""}
                  </p>
                  <p className="text-xs text-[var(--ink-soft)] tabular-nums mt-1">
                    {formatUGX(item.unitPrice)} each
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <QuantitySelector
                    value={item.qty}
                    onChange={(next) => updateCartQty(item.key, next)}
                  />
                  <div className="text-right min-w-[96px]">
                    <p className="text-sm font-semibold text-[var(--ink)] tabular-nums">
                      {formatUGX(item.unitPrice * item.qty)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-soft)] hover:text-[var(--red)] mt-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 space-y-4 sticky top-20">
            <h2 className="font-display text-xl font-medium text-[var(--ink)]">
              Order Summary
            </h2>
            <div className="space-y-2.5 text-sm border-b border-[var(--line)] pb-4">
              <div className="flex justify-between">
                <span className="text-[var(--ink-soft)]">Subtotal (Demo)</span>
                <span className="font-semibold text-[var(--ink)] tabular-nums">
                  {formatUGX(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-soft)]">Delivery / Collection</span>
                <span className="text-[var(--ink-soft)]">Selected next</span>
              </div>
            </div>

            <Link to="/checkout" className="btn-primary w-full">
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={waLink(cartWhatsAppText(cart, cartSubtotal))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>

            <Link
              to="/shop"
              className="block text-center text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--burgundy)] pt-1"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
