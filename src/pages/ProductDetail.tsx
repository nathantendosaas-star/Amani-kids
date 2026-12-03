import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Heart,
  Maximize2,
  MessageCircle,
  X,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { ProductGrid } from "../components/product/ProductGrid";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { ProductImage } from "../components/ui/ProductImage";
import { QuantitySelector } from "../components/ui/QuantitySelector";
import { useStore } from "../context/StoreContext";
import { getCategoryMeta } from "../data/categories";
import { formatUGX } from "../lib/format";
import { productWhatsAppText, waLink } from "../lib/whatsapp";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const {
    products,
    liveProducts,
    addToCart,
    setCartOpen,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const product = products.find((p) => p.id === id || p.slug === id);

  const [activeSlotIndex, setActiveSlotIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<"details" | "care" | "delivery" | null>(
    "details"
  );

  useEffect(() => {
    if (product) {
      setActiveSlotIndex(0);
      setSelectedSize(product.availableSizes[0] ?? product.ageGroups[0] ?? "Standard");
      setSelectedColor(product.colors[0] ?? "");
      setQty(1);
    }
  }, [product?.id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return liveProducts
      .filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category ||
            p.ageGroups.some((a) => product.ageGroups.includes(a)))
      )
      .slice(0, 4);
  }, [liveProducts, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <EmptyState
          title="Product not found"
          description="This item may have been moved or is not currently listed."
          actionLabel="Explore Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  const category = getCategoryMeta(product.category);
  const wishlisted = isWishlisted(product.id);
  const activeSlot = product.imageSlots[activeSlotIndex] ?? product.imageSlots[0];

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      size: selectedSize,
      color: selectedColor,
      qty,
      unitPrice: product.price,
      imagePath: activeSlot?.path,
      ageGroup: product.ageGroups[0],
    });
    setCartOpen(true);
  };

  const whatsappHref = waLink(
    productWhatsAppText({
      name: product.name,
      size: selectedSize,
      color: selectedColor,
      qty,
      url: window.location.href,
    })
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Shop", to: "/shop" },
          { label: category.name, to: `/category/${category.slug}` },
          { label: product.name },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left: Clean Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 space-y-3">
          <div className="relative">
            <ProductImage
              src={activeSlot?.path}
              alt={`${product.name} — ${activeSlot?.label ?? "Main view"}`}
              aspectRatio="4/5"
              fit={activeSlot?.fit ?? "cover"}
              slotLabel={activeSlot?.label ?? product.name}
              priority
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Enlarge product image"
              className="absolute bottom-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--surface)]/90 border border-[var(--line)] text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {product.imageSlots.length > 1 && (
            <div className="grid grid-cols-4 gap-2.5">
              {product.imageSlots.map((slot, idx) => (
                <button
                  key={slot.path}
                  type="button"
                  onClick={() => setActiveSlotIndex(idx)}
                  aria-label={`View ${slot.label}`}
                  className={`border transition-colors p-0.5 rounded-sm ${
                    idx === activeSlotIndex
                      ? "border-[var(--burgundy)]"
                      : "border-transparent hover:border-[var(--line)]"
                  }`}
                >
                  <ProductImage
                    src={slot.path}
                    alt={slot.label}
                    aspectRatio="4/5"
                    fit={slot.fit ?? "cover"}
                    compact
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 pb-5 border-b border-[var(--line)]">
            <p className="text-xs text-[var(--ink-soft)]">
              {category.name} · <span className="capitalize">{product.gender}</span> ·{" "}
              {product.stockStatus === "low_stock"
                ? "Few left (demo)"
                : "In stock (demo)"}
            </p>

            <h1 className="font-display text-2xl sm:text-4xl font-medium text-[var(--ink)] leading-tight">
              {product.name}
            </h1>

            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-xl font-semibold text-[var(--ink)] tabular-nums">
                {formatUGX(product.price)}
              </span>
              <span className="text-xs text-[var(--ink-soft)]">
                Placeholder preview price
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed">
            {product.description}
          </p>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
                Size / Age
              </span>
              <span className="text-xs text-[var(--ink-soft)]">{selectedSize}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.availableSizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={`rounded-sm px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                      active
                        ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                        : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colour Selection */}
          {product.colors.length > 0 && (
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)] mb-2.5">
                Colour
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={active}
                      className={`rounded-sm px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                        active
                          ? "bg-[var(--burgundy)] text-white border-[var(--burgundy)]"
                          : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Purchase Actions */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <QuantitySelector value={qty} onChange={setQty} />

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-primary flex-1 min-w-[180px]"
              >
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--burgundy)] transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlisted ? "fill-[var(--burgundy)] text-[var(--burgundy)]" : ""
                  }`}
                />
              </button>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>
          </div>

          {/* Hairline Accordions */}
          <div className="pt-4 border-t border-[var(--line)] divide-y divide-[var(--line)]">
            {(
              [
                {
                  key: "details",
                  title: "Product Details",
                  body: `Category: ${category.name}. Recommended ages: ${product.ageGroups.join(
                    ", "
                  )}. Demo listing — confirm exact fabric composition and available sizes with Amani Kids Hub before ordering.`,
                },
                {
                  key: "care",
                  title: "Care Note (Placeholder)",
                  body: product.careNote,
                },
                {
                  key: "delivery",
                  title: "Pick Up & Kampala Delivery (Demo)",
                  body: "Pick up in person at NSA Mall, Shop No. A13, Ntinda-Kiwatule Road, or test our simulated Kampala zone delivery flow in checkout.",
                },
              ] as const
            ).map((item) => {
              const isOpen = openAccordion === item.key;
              return (
                <div key={item.key} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAccordion(isOpen ? null : item.key)}
                    className="w-full flex items-center justify-between text-left font-medium text-sm text-[var(--ink)]"
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">
                      {item.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[var(--line)]">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)] mb-8">
            You May Also Like
          </h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomOpen && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged product image"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomOpen(false)}
              className="fixed inset-0 bg-[var(--ink)]/65"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="relative z-10 w-full max-w-lg rounded-md bg-[var(--surface)] p-3 border border-[var(--line)] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
              <ProductImage
                src={activeSlot?.path}
                alt={product.name}
                aspectRatio="4/5"
                fit={activeSlot?.fit ?? "cover"}
                slotLabel={`${product.name} · ${activeSlot?.label ?? "Zoom View"}`}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
