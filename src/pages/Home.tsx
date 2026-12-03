import React, { useMemo } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductGrid } from "../components/product/ProductGrid";
import { SITE } from "../config/site";
import { useStore } from "../context/StoreContext";
import { AGE_GROUPS, CATEGORIES } from "../data/categories";
import { waLink } from "../lib/whatsapp";

// Use an existing Amani product photograph for the campaign-led homepage hero.
// Keeping the image on the public GitHub raw CDN avoids introducing generated or stock imagery.
const HERO_CAMPAIGN_IMAGE =
  "https://raw.githubusercontent.com/nathantendosaas-star/Amani-kids/main/images/clothes/outfits-sets/beige-brown-tracksuit/SaveClip.App_480648099_17998755059733646_7043339020650921972_n.jpg";

export function Home() {
  const { liveProducts } = useStore();
  const featuredProducts = useMemo(() => {
    const featured = liveProducts.filter((p) => p.featured || p.publishedAt !== null);
    return (featured.length >= 8 ? featured : liveProducts).slice(0, 8);
  }, [liveProducts]);
  const primaryCategories = CATEGORIES.slice(0, 4);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Baby to kids closet · Kampala</span>
          <h1>Little outfits.<br /><em>Big</em> little moments.</h1>
          <p>Everyday favourites, thoughtful gifts and special-occasion pieces for the little people you love.</p>
          <div className="home-hero-actions">
            <Link to="/shop" className="btn-primary">Shop the collection <ArrowRight size={16} /></Link>
            <a href={waLink(`Hello ${SITE.name}! I would like to browse and order outfits.`)} target="_blank" rel="noopener noreferrer" className="text-link">Chat with us</a>
          </div>
          <div className="hero-age-links">
            <span>Shop by age</span>
            {AGE_GROUPS.map((age) => <Link key={age.id} to={`/shop?age=${age.id}`}>{age.shortLabel}</Link>)}
          </div>
        </div>
        <div className="home-hero-visual">
          <img
            src={HERO_CAMPAIGN_IMAGE}
            alt="Amani Kids beige and brown children's two-piece outfit"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-image-note"><span>AMANI / THE EVERYDAY EDIT</span><span>Made for little beginnings</span></div>
          <div className="hero-photo-stamp" aria-hidden="true">
            <span>Little</span>
            <strong>looks</strong>
            <span>big days</span>
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true">GROW · PLAY · BLOOM</div>
      </section>

      <section className="home-categories section-wrap">
        <div className="section-heading">
          <div><span className="eyebrow">Find their next favourite</span><h2>Made for every little stage.</h2></div>
          <Link to="/shop" className="text-link">Shop everything <ArrowRight size={15} /></Link>
        </div>
        <div className="category-editorial-grid">
          {primaryCategories.map((cat, index) => (
            <Link key={cat.slug} to={`/category/${cat.slug}`} className={`category-editorial category-tone-${index + 1}`}>
              <span className="category-number">0{index + 1}</span>
              <span className="category-mark" aria-hidden="true">{["A", "B", "C", "D"][index]}</span>
              <span className="category-title">{cat.name}</span>
              <span className="category-arrow"><ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
        <div className="category-more">Also explore {CATEGORIES.slice(4).map((cat, i) => <React.Fragment key={cat.slug}><Link to={`/category/${cat.slug}`}>{cat.name}</Link>{i < CATEGORIES.slice(4).length - 1 ? <span>·</span> : null}</React.Fragment>)}</div>
      </section>

      <section className="home-featured section-wrap">
        <div className="section-heading">
          <div><span className="eyebrow">A little something special</span><h2>Picked for your little ones.</h2></div>
          <Link to="/shop" className="text-link">View all {liveProducts.length} pieces <ArrowRight size={15} /></Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="home-age-band">
        <div className="age-band-inner">
          <span className="eyebrow">From tiny toes to big-kid adventures</span>
          <h2>Growing up looks good<br />on them.</h2>
          <p>Browse by age to find the right fit for every new chapter.</p>
          <div className="age-band-links">{AGE_GROUPS.map((age) => <Link key={age.id} to={`/shop?age=${age.id}`}>{age.label}<ArrowRight size={14} /></Link>)}</div>
        </div>
      </section>

      <section className="home-visit section-wrap">
        <div className="visit-copy"><span className="eyebrow">Come say hello</span><h2>A little shop<br />with a lot of heart.</h2><p>Find us at {SITE.shortAddress}. Come browse in person, or message us if you need a hand choosing a size or finding a gift.</p><div className="visit-links"><a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} /> Get directions</a><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></div></div>
        <div className="visit-photo"><img src={SITE.storefrontSignagePhoto} alt="Inside Amani Kids Hub" loading="lazy" /></div>
      </section>
    </div>
  );
}
