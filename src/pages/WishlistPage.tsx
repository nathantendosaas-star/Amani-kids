import React, { useMemo } from "react";
import { ProductGrid } from "../components/product/ProductGrid";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { useStore } from "../context/StoreContext";

export function WishlistPage() {
  const { wishlist, liveProducts, addToCart, setCartOpen, pushToast } = useStore();

  const savedProducts = useMemo(
    () => liveProducts.filter((p) => wishlist.includes(p.id)),
    [liveProducts, wishlist]
  );

  const handleAddAll = () => {
    savedProducts.forEach((p) => {
      addToCart({
        productId: p.id,
        name: p.name,
        slug: p.slug,
        size: p.availableSizes[0] ?? p.ageGroups[0],
        color: p.colors[0] ?? "",
        qty: 1,
        unitPrice: p.price,
        imagePath: p.imageSlots[0]?.path,
        ageGroup: p.ageGroups[0],
      });
    });
    pushToast(`Added ${savedProducts.length} saved items to your bag`, "success");
    setCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--line)]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
            Saved Wishlist
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Pieces saved for your little one in this browser.
          </p>
        </div>

        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={handleAddAll}
            className="btn-primary self-start sm:self-auto"
          >
            Add All to Bag
          </button>
        )}
      </div>

      <div className="mt-8">
        {savedProducts.length === 0 ? (
          <EmptyState
            title="No saved items yet"
            description="Tap the heart icon on any item to save it here for later."
            actionLabel="Explore Collection"
            actionTo="/shop"
          />
        ) : (
          <ProductGrid products={savedProducts} />
        )}
      </div>
    </div>
  );
}
