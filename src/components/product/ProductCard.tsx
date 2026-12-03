import React from "react";
import { Heart, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { getCategoryMeta } from "../../data/categories";
import { formatUGX } from "../../lib/format";
import { Product } from "../../types/store";
import { ProductImage } from "../ui/ProductImage";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = isWishlisted(product.id);
  const category = getCategoryMeta(product.category);
  const defaultSize = product.availableSizes[0] ?? product.ageGroups[0] ?? "Standard";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      size: defaultSize,
      color: product.colors[0] ?? "",
      qty: 1,
      unitPrice: product.price,
      imagePath: product.imageSlots[0]?.path,
      ageGroup: product.ageGroups[0],
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col">
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden">
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          <ProductImage
            src={product.imageSlots[0]?.path}
            alt={product.name}
            aspectRatio="4/5"
            fit={product.imageSlots[0]?.fit ?? "cover"}
            slotLabel={product.imageSlots[0]?.label ?? product.name}
          />
        </div>

        {/* Restrained single text tag when relevant */}
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 z-10 bg-[var(--surface)]/92 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--burgundy)]">
            {product.badge}
          </span>
        )}

        {/* Subtle wishlist control */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-2 right-2 z-10 flex h-9 w-9 items-center justify-center text-[var(--ink)]/70 hover:text-[var(--burgundy)] transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${
              wishlisted ? "fill-[var(--burgundy)] text-[var(--burgundy)]" : ""
            }`}
            strokeWidth={1.65}
          />
        </button>

        {/* Desktop quiet quick-add on hover */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full flex items-center justify-center gap-1.5 bg-[var(--surface)]/95 backdrop-blur-xs border-t border-[var(--line)] py-2.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--burgundy)] hover:text-white transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add ({defaultSize})
          </button>
        </div>
      </Link>

      <div className="pt-3 flex-1 flex flex-col justify-between gap-1.5">
        <div>
          <p className="text-[11px] text-[var(--ink-soft)] truncate">
            {category.shortName} · {product.ageGroups.join(", ")}
          </p>
          <Link to={`/product/${product.id}`} className="block mt-0.5">
            <h3 className="text-sm sm:text-[15px] font-medium text-[var(--ink)] group-hover:text-[var(--burgundy)] transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-sm font-semibold text-[var(--ink)] tabular-nums">
            {formatUGX(product.price)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to bag`}
            className="md:hidden text-xs font-semibold text-[var(--burgundy)] py-1 px-2 hover:underline"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}
