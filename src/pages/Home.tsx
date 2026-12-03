import React, { useMemo } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductGrid } from "../components/product/ProductGrid";
import { SITE } from "../config/site";
import { useStore } from "../context/StoreContext";
import { AGE_GROUPS, CATEGORIES } from "../data/categories";
import { waLink } from "../lib/whatsapp";

export function Home() {
  const { liveProducts } = useStore();
  const featuredProducts = useMemo(() => {
    const featured = liveProducts.filter((p) => p.featured || p.publishedAt !== null);
    return (featured.length >= 8 ? featured : liveProducts).slice(0, 8);
  }, [liveProducts]);
  const primaryCategories = CATEGORIES.slice(0, 4);

  return (
    <div className="home-page amani-editorial">
      <section className="amani-hero" aria-labelledby="amani-hero-title">
        <div className="amani-hero-meta">
          <span>AMANI KIDS HUB</span>
          <span className="amani-hero-index">01 / A LITTLE WORLD</span>
          <span>KAMPALA · UGANDA</span>
        </div>
        <div className="amani-hero-copy">
          <p className="amani-kicker"><span /> A world made for growing up</p>
          <h1 id="amani-hero-title">A little world<br /><em>for little people.</em></h1>
          <p className="amani-hero-description">Everyday outfits, tiny essentials and special finds for every new chapter.</p>
          <div className="amani-hero-actions">
            <Link to="/shop" className="amani-shop-link">Explore the collection <ArrowRight size={17} /></Link>
            <span className="amani-hero-note">BABY TO KIDS CLOSET</span>
          </div>
        </div>
        <div className="amani-hero-bottom">
          <span>GROW / PLAY / DISCOVER</span>
          <span className="amani-scroll-cue">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
        </div>
      </section>

      <section className="amani-intro" aria-label="Welcome to Amani Kids">
        <div className="amani-section-index">02 — THE AMANI WORLD</div>
        <div className="amani-intro-main">
          <h2>Little moments.<br /><span>Big memories.</span></h2>
          <div className="amani-intro-aside">
            <p>From first days to first adventures, find pieces chosen for comfort, colour and the joy of being little.</p>
            <Link to="/shop" className="amani-underlined-link">Discover Amani <ArrowRight size={15} /></Link>
          </div>
        </div>
        <div className="amani-colour-rule" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      </section>

      <section className="amani-departments" aria-labelledby="amani-departments-title">
        <div className="amani-section-heading">
          <div>
            <span className="amani-kicker"><span /> FIND THEIR NEXT FAVOURITE</span>
            <h2 id="amani-departments-title">A place for every<br /><em>little stage.</em></h2>
          </div>
          <Link to="/shop" className="amani-underlined-link">Shop all departments <ArrowRight size={15} /></Link>
        </div>
        <div className="amani-department-list">
          {primaryCategories.map((cat, index) => (
            <Link key={cat.slug} to={`/category/${cat.slug}`} className={`amani-department amani-department-${index + 1}`}>
              <span className="amani-department-no">0{index + 1}</span>
              <span className="amani-department-name">{cat.name}</span>
              <span className="amani-department-arrow"><ArrowRight size={19} /></span>
            </Link>
          ))}
        </div>
        <div className="amani-more-categories">
          <span>MORE TO DISCOVER</span>
          {CATEGORIES.slice(4).map((cat) => <Link key={cat.slug} to={`/category/${cat.slug}`}>{cat.shortName}</Link>)}
        </div>
      </section>

      <section className="amani-age-story">
        <div className="amani-age-story-top">
          <span>03 — GROWING WITH THEM</span>
          <span>FROM THE VERY FIRST DAYS</span>
        </div>
        <div className="amani-age-story-copy">
          <p className="amani-kicker"><span /> THE RIGHT FIT FOR EVERY CHAPTER</p>
          <h2>Small beginnings.<br /><em>Endless possibilities.</em></h2>
          <p>Explore the collection by age and find something just right for the little person in your life.</p>
        </div>
        <div className="amani-age-links">
          {AGE_GROUPS.map((age, index) => (
            <Link key={age.id} to={`/shop?age=${age.id}`}>
              <span>0{index + 1}</span><strong>{age.shortLabel}</strong><ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="amani-featured" aria-labelledby="amani-featured-title">
        <div className="amani-featured-heading">
          <div>
            <span className="amani-kicker"><span /> THE CURRENT EDIT</span>
            <h2 id="amani-featured-title">Picked for <em>them.</em></h2>
          </div>
          <Link to="/shop" className="amani-underlined-link">View all {liveProducts.length} pieces <ArrowRight size={15} /></Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="amani-visit">
        <div className="amani-visit-copy">
          <span className="amani-kicker"><span /> COME SAY HELLO</span>
          <h2>Find us in<br /><em>your little world.</em></h2>
          <p>Come browse the collection in person at {SITE.shortAddress}, or message us if you need a hand choosing a size or finding a gift.</p>
          <div className="amani-visit-actions">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions <MapPin size={15} /></a>
            <a href={waLink(`Hello ${SITE.name}! I would like to browse and order outfits.`)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="amani-visit-image">
          <img src={SITE.storefrontSignagePhoto} alt="Amani Kids Hub storefront signage" loading="lazy" />
          <span>NSA MALL · SHOP A13 · KAMPALA</span>
        </div>
      </section>
    </div>
  );
}
