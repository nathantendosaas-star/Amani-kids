import React from "react";
import { Link } from "react-router-dom";
import { SITE } from "../../config/site";
import { CATEGORIES } from "../../data/categories";
import { waLink } from "../../lib/whatsapp";
import { CompactWordmark } from "../art/BrandArtwork";

export function Footer() {
  return (
    <footer className="amani-footer border-t pt-16 pb-24 md:pb-12 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="amani-footer-top">
          <div className="amani-footer-brand">
            <Link to="/" className="inline-block"><CompactWordmark /></Link>
            <p className="amani-footer-tagline">A LITTLE WORLD FOR LITTLE PEOPLE.</p>
            <p className="amani-footer-address">{SITE.address}<br /><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></p>
            <a className="amani-footer-contact" href={waLink(`Hello ${SITE.name}! I have a question about an outfit.`)} target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp <span>↗</span></a>
          </div>
          <div className="amani-footer-column">
            <h3>EXPLORE</h3>
            <Link to="/shop">All pieces</Link>
            <Link to="/coming-soon">Coming soon</Link>
            <Link to="/about">Our story</Link>
            <Link to="/contact">Visit & contact</Link>
          </div>
          <div className="amani-footer-column">
            <h3>DEPARTMENTS</h3>
            {CATEGORIES.slice(0, 6).map((cat) => <Link key={cat.slug} to={`/category/${cat.slug}`}>{cat.shortName}</Link>)}
          </div>
          <div className="amani-footer-column">
            <h3>FOLLOW ALONG</h3>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer">TikTok ↗</a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Find the store ↗</a>
          </div>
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
