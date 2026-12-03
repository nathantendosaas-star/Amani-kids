import React from "react";

export type SortOption = "newest" | "price_asc" | "price_desc" | "name_asc";

export function SortControl({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (next: SortOption) => void;
}) {
  return (
    <div className="inline-flex items-center gap-2">
      <label
        htmlFor="sort-select"
        className="text-xs font-medium text-[var(--ink-soft)] whitespace-nowrap"
      >
        Sort
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs sm:text-sm font-medium text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
      >
        <option value="newest">Featured &amp; Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="name_asc">Name: A to Z</option>
      </select>
    </div>
  );
}
