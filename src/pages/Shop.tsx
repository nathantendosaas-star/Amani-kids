import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { FilterPanel, FilterState } from "../components/product/FilterPanel";
import { ProductGrid } from "../components/product/ProductGrid";
import { SortControl, SortOption } from "../components/product/SortControl";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { useStore } from "../context/StoreContext";
import { CATEGORIES, getAgeGroupMeta, getCategoryMeta } from "../data/categories";
import { AgeGroupId, CategorySlug, GenderFilter } from "../types/store";

const DEFAULT_FILTERS: FilterState = {
  ages: [],
  categories: [],
  gender: "all",
  maxPrice: 100000,
  newOnly: false,
};

export function Shop() {
  const { liveProducts } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const queryParam = searchParams.get("q") || "";
  const sortParam = (searchParams.get("sort") as SortOption) || "newest";

  const filtersFromUrl = useMemo<FilterState>(() => {
    const ageParam = searchParams.get("age");
    const catParam = searchParams.get("category");
    const genderParam = searchParams.get("gender") as GenderFilter | null;
    const maxPriceParam = Number(searchParams.get("maxPrice")) || 100000;
    const newParam = searchParams.get("new") === "1";

    return {
      ages: ageParam ? (ageParam.split(",").filter(Boolean) as AgeGroupId[]) : [],
      categories: catParam
        ? (catParam.split(",").filter(Boolean) as CategorySlug[])
        : [],
      gender: genderParam || "all",
      maxPrice: maxPriceParam,
      newOnly: newParam,
    };
  }, [searchParams]);

  const [filters, setFilters] = useState<FilterState>(filtersFromUrl);
  const [sort, setSort] = useState<SortOption>(sortParam);

  useEffect(() => {
    setFilters(filtersFromUrl);
    setSort(sortParam);
  }, [filtersFromUrl, sortParam]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const syncUrl = (nextFilters: FilterState, nextSort: SortOption, nextQuery = queryParam) => {
    const params = new URLSearchParams();
    if (nextFilters.ages.length > 0) params.set("age", nextFilters.ages.join(","));
    if (nextFilters.categories.length > 0)
      params.set("category", nextFilters.categories.join(","));
    if (nextFilters.gender !== "all") params.set("gender", nextFilters.gender);
    if (nextFilters.maxPrice < 100000) params.set("maxPrice", String(nextFilters.maxPrice));
    if (nextFilters.newOnly) params.set("new", "1");
    if (nextSort !== "newest") params.set("sort", nextSort);
    if (nextQuery) params.set("q", nextQuery);
    setSearchParams(params, { replace: true });
  };

  const handleFilterChange = (next: FilterState) => {
    setFilters(next);
    syncUrl(next, sort);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSort(nextSort);
    syncUrl(filters, nextSort);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSort("newest");
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = queryParam.trim().toLowerCase();
    const list = liveProducts.filter((p) => {
      if (
        filters.ages.length > 0 &&
        !filters.ages.some((age) => p.ageGroups.includes(age))
      ) {
        return false;
      }
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(p.category)
      ) {
        return false;
      }
      if (filters.gender !== "all" && p.gender !== filters.gender) {
        return false;
      }
      if (p.price > filters.maxPrice) {
        return false;
      }
      if (filters.newOnly && !p.newArrival && !p.publishedAt) {
        return false;
      }
      if (q) {
        const catName = getCategoryMeta(p.category).name.toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          catName.includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === "price_asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name_asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else {
      sorted.sort((a, b) => {
        const pubDiff = (b.publishedAt ?? 0) - (a.publishedAt ?? 0);
        if (pubDiff !== 0) return pubDiff;
        return Number(b.newArrival) - Number(a.newArrival);
      });
    }
    return sorted;
  }, [filters, liveProducts, queryParam, sort]);

  const activeTags = useMemo(() => {
    const tags: { label: string; onRemove: () => void }[] = [];
    if (queryParam) {
      tags.push({
        label: `Search: "${queryParam}"`,
        onRemove: () => syncUrl(filters, sort, ""),
      });
    }
    filters.ages.forEach((age) => {
      tags.push({
        label: getAgeGroupMeta(age).label,
        onRemove: () =>
          handleFilterChange({
            ...filters,
            ages: filters.ages.filter((a) => a !== age),
          }),
      });
    });
    filters.categories.forEach((cat) => {
      tags.push({
        label: getCategoryMeta(cat).shortName,
        onRemove: () =>
          handleFilterChange({
            ...filters,
            categories: filters.categories.filter((c) => c !== cat),
          }),
      });
    });
    if (filters.gender !== "all") {
      tags.push({
        label: `Style: ${filters.gender}`,
        onRemove: () => handleFilterChange({ ...filters, gender: "all" }),
      });
    }
    if (filters.newOnly) {
      tags.push({
        label: "New Arrivals",
        onRemove: () => handleFilterChange({ ...filters, newOnly: false }),
      });
    }
    return tags;
  }, [filters, queryParam, sort]);

  return (
    <div className="amani-catalog-page mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Shop" }]} />

      <div className="pb-6 border-b border-[var(--line)]">
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
          All Products
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
          {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"} available in this preview catalogue.
        </p>

        {/* Compact horizontal category bar + Filter & Sort controls */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-5 overflow-x-auto pb-1 text-sm">
            <Link
              to="/shop"
              className={`whitespace-nowrap pb-1 border-b ${
                filters.categories.length === 0
                  ? "font-semibold text-[var(--burgundy)] border-[var(--burgundy)]"
                  : "text-[var(--ink-soft)] border-transparent hover:text-[var(--ink)]"
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="whitespace-nowrap pb-1 border-b border-transparent text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
              >
                {cat.shortName}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setFilterDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter
              {activeTags.length > 0 && (
                <span className="tabular-nums text-[var(--burgundy)] font-semibold">
                  ({activeTags.length})
                </span>
              )}
            </button>
            <SortControl value={sort} onChange={handleSortChange} />
          </div>
        </div>
      </div>

      {/* Active filter tags */}
      {activeTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {activeTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={tag.onRemove}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--ink)] hover:border-[var(--burgundy)]"
            >
              <span>{tag.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-[var(--burgundy)] hover:underline ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="mt-8">
        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No matching pieces"
            description="Adjust or clear your filters to browse the rest of our collection."
            actionLabel="Show All Products"
            onAction={handleReset}
          />
        ) : (
          <ProductGrid products={filteredProducts} />
        )}
      </div>

      {/* Unified Slide-Over Filter Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <div
            className="fixed inset-0 z-[80] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterDrawerOpen(false)}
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
                  onClick={() => setFilterDrawerOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center text-[var(--ink)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <FilterPanel
                  filters={filters}
                  onChange={handleFilterChange}
                  onReset={handleReset}
                />
              </div>
              <div className="p-6 border-t border-[var(--line)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="btn-primary w-full"
                >
                  View {filteredProducts.length} Results
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
