import React from "react";
import { Link } from "react-router-dom";
import { SITE } from "../../config/site";
import { CATEGORIES } from "../../data/categories";
import { waLink } from "../../lib/whatsapp";
import { CompactWordmark } from "../art/BrandArtwork";

export function Footer() {
  return (
    <footer className="amani-footer">
      <div className="amani-footer-inner">
        <div className="amani-footer-top">
          <div className="amani-footer-brand">
            <Link to="/" className="amani-footer-logo" aria-label="Amani Kids Hub home"><CompactWordmark /></Link>
            <p className="amani-footer-tagline">A LITTLE WORLD FOR LITTLE PEOPLE.</p>
            <address className="amani-footer-address">
              {SITE.address}<br />
              <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            </address>
            <a className="amani-footer-contact" href={waLink(`Hello ${SITE.name}! I have a question about an outfit.`)} target="_blank" rel="noopener noreferrer">
              Talk to us on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>

          <nav className="amani-footer-column" aria-label="Explore">
            <h3>EXPLORE</h3>
            <Link to="/shop">All pieces</Link>
            <Link to="/coming-soon">Coming soon</Link>
            <Link to="/about">Our story</Link>
            <Link to="/contact">Visit &amp; contact</Link>
          </nav>

          <nav className="amani-footer-column" aria-label="Departments">
            <h3>DEPARTMENTS</h3>
            {CATEGORIES.slice(0, 6).map((category) => (
              <Link key={category.slug} to={`/category/${category.slug}`}>{category.shortName}</Link>
            ))}
          </nav>

          <nav className="amani-footer-column" aria-label="Follow along">
            <h3>FOLLOW ALONG</h3>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer">TikTok ↗</a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Find the store ↗</a>
          </nav>
        </div>

        <div className="amani-footer-bottom">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span>MADE FOR THE LITTLE THINGS.</span>
          <span>KAMPALA, UGANDA</span>
        </div>
      </div>
    </footer>
  );
}
