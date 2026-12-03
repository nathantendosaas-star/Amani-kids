import React from "react";
import { Link } from "react-router-dom";
import { SITE } from "../../config/site";
import { CATEGORIES } from "../../data/categories";
import { waLink } from "../../lib/whatsapp";
import { CompactWordmark } from "../art/BrandArtwork";

export function Footer() {
  return (
    <footer className="bg-[var(--blush)] border-t border-[var(--line)] pt-14 pb-24 md:pb-12 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--line)]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <CompactWordmark />
            </Link>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--ink-soft)]">
              {SITE.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[var(--ink-soft)] max-w-sm">
              {SITE.address}. Phone:{" "}
              <a href={`tel:${SITE.phoneTel}`} className="text-[var(--ink)] font-medium hover:underline tabular-nums">
                {SITE.phoneDisplay}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--ink)] pt-1">
              <a
                href={waLink(`Hello ${SITE.name}! I have a question about an outfit.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--burgundy)] hover:underline"
              >
                WhatsApp
              </a>
              <span className="text-[var(--line-strong)]" aria-hidden="true">/</span>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Instagram ({SITE.instagramHandle})
              </a>
              <span className="text-[var(--line-strong)]" aria-hidden="true">/</span>
              <a
                href={SITE.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                TikTok ({SITE.tiktokHandle})
              </a>
            </div>
          </div>

          {/* Departments */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)] mb-4">
              Shop
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              <li>
                <Link to="/shop" className="text-[var(--ink)] hover:text-[var(--burgundy)]">
                  All Products
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[var(--ink)] hover:text-[var(--burgundy)]"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)] mb-4">
              Boutique
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/coming-soon" className="text-[var(--ink)] hover:text-[var(--burgundy)]">
                  Coming Soon
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-[var(--ink)] hover:text-[var(--burgundy)]">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-[var(--ink)] hover:text-[var(--burgundy)]">
                  Orders (Demo)
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[var(--ink)] hover:text-[var(--burgundy)]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[var(--ink)] hover:text-[var(--burgundy)]">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-[var(--burgundy)] font-medium hover:underline">
                  Admin Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-soft)]">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <p>Interactive Storefront Preview · Demo pricing &amp; simulated orders</p>
        </div>
      </div>
    </footer>
  );
}
