import React, { useState } from "react";
import { NotifyModal } from "../components/home/NotifyModal";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { ProductImage } from "../components/ui/ProductImage";
import { getAgeGroupMeta } from "../data/categories";
import { COMING_SOON_TEASERS } from "../data/comingSoon";
import { ComingSoonTeaser } from "../types/store";

export function ComingSoonPage() {
  const [selectedTeaser, setSelectedTeaser] = useState<ComingSoonTeaser | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Coming Soon" }]} />

      <div className="pb-8 border-b border-[var(--line)] mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--burgundy)]">
          Early Access Preview
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)] mt-1">
          Something new is on its way
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[var(--ink-soft)] max-w-2xl leading-relaxed">
          Preview upcoming arrivals before they reach Shop A13 at NSA Mall. Register below to join the early notification list.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {COMING_SOON_TEASERS.map((teaser) => (
          <article key={teaser.id} className="group flex flex-col justify-between">
            <div>
              <div className="relative overflow-hidden">
                <div className="blur-[2px] group-hover:blur-[0.5px] transition-all duration-300">
                  <ProductImage
                    src={teaser.imagePath}
                    alt={teaser.title}
                    aspectRatio="4/5"
                    slotLabel={teaser.slotLabel}
                  />
                </div>
                <span className="absolute top-2.5 left-2.5 z-10 bg-[var(--surface)]/92 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--burgundy)]">
                  {teaser.eta}
                </span>
              </div>

              <div className="pt-3.5">
                <p className="text-[11px] text-[var(--ink-soft)]">
                  {teaser.ageGroups.map((id) => getAgeGroupMeta(id).shortLabel).join(", ")}
                </p>
                <h2 className="font-display text-lg font-medium text-[var(--ink)] mt-0.5">
                  {teaser.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
                  {teaser.blurb}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTeaser(teaser)}
              className="btn-secondary w-full mt-4"
            >
              Notify Me
            </button>
          </article>
        ))}
      </div>

      <NotifyModal teaser={selectedTeaser} onClose={() => setSelectedTeaser(null)} />
    </div>
  );
}
