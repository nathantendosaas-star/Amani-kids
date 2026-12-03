import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { FilterPanel, FilterState } from "../components/product/FilterPanel";
import { ProductGrid } from "../components/product/ProductGrid";
import { SortControl, SortOption } from "../components/product/SortControl";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { ProductImage } from "../components/ui/ProductImage";
import { useStore } from "../context/StoreContext";
import { CATEGORIES } from "../data/categories";
import { CategorySlug } from "../types/store";

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { liveProducts } = useStore();

  const category = CATEGORIES.find((c) => c.slug === slug);
  const [sort, setSort] = useState<SortOption>("newest");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    ages: [],
    categories: [],
    gender: "all",
    maxPrice: 100000,
    newOnly: false,
  });

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    const list = liveProducts.filter((p) => {
      if (p.category !== (category.slug as CategorySlug)) return false;
      if (
        filters.ages.length > 0 &&
        !filters.ages.some((age) => p.ageGroups.includes(age))
      ) {
        return false;
      }
      if (filters.gender !== "all" && p.gender !== filters.gender) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.newOnly && !p.newArrival && !p.publishedAt) return false;
      return true;
    });

    const sorted = [...list];
    if (sort === "price_asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name_asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [category, filters, liveProducts, sort]);

  if (!category) {
    const categoryImageBySlug: Record<string, string> = {
    sets: "images/clothes/outfits-sets/beige-brown-tracksuit/SaveClip.App_480648099_17998755059733646_7043339020650921972_n.jpg",
    rompers: "images/clothes/baby-rompers/pink-baby-outfit/SaveClip.App_485852303_18003282251733646_4813653378017709392_n.jpg",
    sweaters: "images/clothes/sweaters-cardigans/cream-brown-striped-cardigan/SaveClip.App_475104512_17996213198733646_321152189708242552_n.jpg",
    dresses: "images/clothes/outfits-sets/yellow-cartoon-shirt-shorts/SaveClip.App_481021081_17999339771733646_8985603154061008709_n.jpg",
    overalls: "images/clothes/baby-rompers/white-printed-footed-romper/SaveClip.App_487174314_18003282239733646_1662181239180983755_n.jpg",
    blankets: "images/blankets/SaveClip.App_486412326_18003282848733646_4413716092943840569_n.jpg",
    bags: "images/backpacks/SaveClip.App_475531953_17996813192733646_6896767338634237291_n.jpg",
  };
\n  return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <EmptyState
          title="Category not found"
          description="We couldn't find that clothing department. Browse our full collection instead."
          actionLabel="Back to Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="amani-catalog-page amani-category-page mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Shop", to: "/shop" },
          { label: category.name },
        ]}
      />

      {/* Clean Editorial Category Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[var(--line)]">
        <div className="lg:col-span-7 space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--burgundy)]">
            Department
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed max-w-xl">
            {category.description}
          </p>

          <div className="pt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className={`pb-0.5 border-b transition-colors ${
                  c.slug === category.slug
                    ? "font-semibold text-[var(--burgundy)] border-[var(--burgundy)]"
                    : "text-[var(--ink-soft)] border-transparent hover:text-[var(--ink)]"
                }`}
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <ProductImage
            alt={`${category.name} banner`}
            aspectRatio="16/9"
            slotLabel={category.bannerSlotLabel}\n            src={categoryImageBySlug[category.slug]}
          />
        </div>
      </div>

      {/* Compact Toolbar */}
      <div className="flex items-center justify-between gap-4 py-5">
        <p className="text-xs sm:text-sm text-[var(--ink-soft)] tabular-nums">
          {categoryProducts.length} {categoryProducts.length === 1 ? "piece" : "pieces"}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter
          </button>
          <SortControl value={sort} onChange={setSort} />
        </div>
      </div>

      <div className="mt-4">
        {categoryProducts.length === 0 ? (
          <EmptyState
            title={`No ${category.shortName.toLowerCase()} match these filters`}
            description="Reset your filters to view every piece in this department."
            actionLabel="Reset Filters"
            onAction={() =>
              setFilters({
                ages: [],
                categories: [],
                gender: "all",
                maxPrice: 100000,
                newOnly: false,
              })
            }
          />
        ) : (
          <ProductGrid products={categoryProducts} />
        )}
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-[80] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Filter category"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[var(--ink)]/30"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-sm bg-[var(--ivory)] border-l border-[var(--line)] flex flex-col h-full"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--line)]">
                <h2 className="font-display text-lg font-medium text-[var(--ink)]">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <FilterPanel
                  filters={filters}
                  onChange={setFilters}
                  onReset={() =>
                    setFilters({
                      ages: [],
                      categories: [],
                      gender: "all",
                      maxPrice: 100000,
                      newOnly: false,
                    })
                  }
                  hideCategoryFilter
                />
              </div>
              <div className="p-6 border-t border-[var(--line)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-primary w-full"
                >
                  View {categoryProducts.length} Results
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
