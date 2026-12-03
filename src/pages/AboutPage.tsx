import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { ProductImage } from "../components/ui/ProductImage";
import { SITE } from "../config/site";
import { AGE_GROUPS } from "../data/categories";
import { waLink } from "../lib/whatsapp";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      <Breadcrumbs items={[{ label: "About" }]} />

      {/* Store Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-14 border-b border-[var(--line)]">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--burgundy)]">
            {SITE.name} · {SITE.tagline}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-[var(--ink)] leading-[1.12]">
            A children&apos;s boutique built around comfort and care.
          </h1>
          <p className="text-base text-[var(--ink-soft)] leading-relaxed">
            Located at {SITE.address}, Amani Kids Hub brings together everyday baby essentials,
            two-piece outfits, cozy knitwear, celebration dresses, heavy blankets, and bags.
          </p>
          <p className="text-sm text-[var(--ink-soft)] leading-relaxed border-l-2 border-[var(--line-strong)] pl-4">
            <strong>Story Copy Placeholder:</strong> Replace this paragraph with the store
            owner&apos;s personal story and brand values once confirmed.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link to="/shop" className="btn-primary">
              Browse Collection
            </Link>
            <a
              href={waLink(`Hello ${SITE.name}! I'd like to ask about visiting Shop A13.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--burgundy)]"
            >
              Chat on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div>
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[var(--surface-subtle)]">
              <img
                src={SITE.storefrontSignagePhoto}
                alt="Amani Kids Hub physical storefront signage"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2 text-xs text-[var(--ink-soft)]">
              Storefront Signage · Shop A13
            </p>
          </div>

          <div>
            <ProductImage
              alt="Amani Kids Hub interior rack display"
              aspectRatio="4/5"
              slotLabel="Boutique Interior Slot (4:5)"
            />
            <p className="mt-2 text-xs text-[var(--ink-soft)]">
              Interior Photograph (Placeholder)
            </p>
          </div>
        </div>
      </section>

      {/* Sizing Range */}
      <section className="pb-14 border-b border-[var(--line)]">
        <div className="max-w-2xl mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
            Sizing Spectrum
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)] mt-1">
            From newborn first days to fourteen
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">
            Our core collection centres on 0 to 24 months, alongside boys&apos; sets (1–5 years),
            girls&apos; dresses (3–9 years), and junior girls&apos; outfits up to 14 years.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {AGE_GROUPS.map((age) => (
            <Link
              key={age.id}
              to={`/shop?age=${age.id}`}
              className="group border-t border-[var(--line)] pt-4 hover:border-[var(--burgundy)] transition-colors"
            >
              <p className="font-display text-lg font-medium text-[var(--ink)] group-hover:text-[var(--burgundy)]">
                {age.label}
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-soft)] leading-relaxed">
                {age.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Visit */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 text-sm text-[var(--ink-soft)]">
          <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
            Visit Us in Kampala
          </h2>
          <p>{SITE.address}</p>
          <p>
            Telephone:{" "}
            <a href={`tel:${SITE.phoneTel}`} className="font-medium text-[var(--ink)] tabular-nums">
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="text-xs">{SITE.hoursNote}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Open in Google Maps
          </a>
          <Link to="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
