import React from "react";
import { AGE_GROUPS, CATEGORIES } from "../../data/categories";
import { formatUGX } from "../../lib/format";
import { AgeGroupId, CategorySlug, GenderFilter } from "../../types/store";

export interface FilterState {
  ages: AgeGroupId[];
  categories: CategorySlug[];
  gender: GenderFilter | "all";
  maxPrice: number;
  newOnly: boolean;
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  hideCategoryFilter?: boolean;
}

export function FilterPanel({
  filters,
  onChange,
  onReset,
  hideCategoryFilter = false,
}: FilterPanelProps) {
  const toggleAge = (id: AgeGroupId) => {
    const exists = filters.ages.includes(id);
    onChange({
      ...filters,
      ages: exists ? filters.ages.filter((a) => a !== id) : [...filters.ages, id],
    });
  };

  const toggleCategory = (slug: CategorySlug) => {
    const exists = filters.categories.includes(slug);
    onChange({
      ...filters,
      categories: exists
        ? filters.categories.filter((c) => c !== slug)
        : [...filters.categories, slug],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
          Refine Selection
        </span>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-[var(--burgundy)] hover:underline"
        >
          Reset all
        </button>
      </div>

      {/* Age Groups */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)] mb-3">
          Age Range
        </h3>
        <div className="flex flex-wrap gap-2">
          {AGE_GROUPS.map((age) => {
            const active = filters.ages.includes(age.id);
            return (
              <button
                key={age.id}
                type="button"
                onClick={() => toggleAge(age.id)}
                aria-pressed={active}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium border transition-colors ${
                  active
                    ? "bg-[var(--burgundy)] text-white border-[var(--burgundy)]"
                    : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                }`}
              >
                {age.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      {!hideCategoryFilter && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)] mb-3">
            Category
          </h3>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => {
              const checked = filters.categories.includes(cat.slug);
              return (
                <label
                  key={cat.slug}
                  className="flex items-center gap-2.5 text-sm text-[var(--ink)] cursor-pointer py-0.5"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat.slug)}
                    className="h-4 w-4 accent-[var(--burgundy)]"
                  />
                  <span>{cat.name}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Gender */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)] mb-3">
          Style
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { value: "all", label: "All" },
              { value: "unisex", label: "Unisex" },
              { value: "girls", label: "Girls" },
              { value: "boys", label: "Boys" },
            ] as const
          ).map((opt) => {
            const active = filters.gender === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...filters, gender: opt.value })}
                className={`rounded-sm px-3 py-2 text-xs font-medium border transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Price */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)]">
            Max Price (Demo)
          </h3>
          <span className="text-xs font-semibold text-[var(--ink)] tabular-nums">
            {formatUGX(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={35000}
          max={100000}
          step={5000}
          value={filters.maxPrice}
          onChange={(e) =>
            onChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          aria-label="Maximum demo price"
          className="w-full accent-[var(--burgundy)] cursor-pointer"
        />
      </div>

      {/* New Arrivals */}
      <label className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--line)] cursor-pointer">
        <span className="text-sm font-medium text-[var(--ink)]">
          New Arrivals Only
        </span>
        <input
          type="checkbox"
          checked={filters.newOnly}
          onChange={(e) => onChange({ ...filters, newOnly: e.target.checked })}
          className="h-4 w-4 accent-[var(--burgundy)]"
        />
      </label>
    </div>
  );
}
