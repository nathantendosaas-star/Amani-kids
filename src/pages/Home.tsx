import React, { useEffect, useMemo } from "react";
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

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".amani-hero-stage");
    const heroImage = stage?.querySelector<HTMLElement>(".amani-hero-artwork-image");
    let frame = 0;

    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!stage || !heroImage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const distance = Math.max(0, -stage.getBoundingClientRect().top);
        const offset = Math.min(96, distance * 0.2);
        heroImage.style.setProperty("--amani-parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);

    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".amani-intro, .amani-departments, .amani-age-story, .amani-featured, .amani-visit, .amani-department-card"
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((target) => target.classList.add("is-in-view"));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

      revealTargets.forEach((target) => {
        target.classList.add("amani-reveal-ready");
        observer.observe(target);
      });

      return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", updateParallax);
        window.removeEventListener("resize", updateParallax);
      };
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return (
    <div className="home-page amani-editorial">
      <div className="amani-hero-stage">
        <section className="amani-hero amani-hero-artwork" aria-label="Amani Kids — a little world for little people">
          <picture className="amani-hero-artwork-picture">
            <source media="(max-width: 640px)" srcSet="https://cdn.jsdelivr.net/gh/nathantendosaas-star/Amani-kids@main/public/images/hero/amani-blocks-mobile.png" />
            <img
              className="amani-hero-artwork-image"
              src="https://cdn.jsdelivr.net/gh/nathantendosaas-star/Amani-kids@main/public/images/hero/amani-wooden-block-letters.png"
              alt="The word Amani formed from colourful wooden children's building blocks in a warm sculptural play world"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <span className="amani-hero-scroll-label">A LITTLE WORLD FOR LITTLE PEOPLE <span aria-hidden="true">↓</span></span>
        </section>
      </div>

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
        <div className="amani-department-gallery">
          {[
            { slug: "sets", name: "Outfits & Sets", label: "THE EVERYDAY EDIT", image: "images/clothes/outfits-sets/beige-brown-tracksuit/SaveClip.App_480648099_17998755059733646_7043339020650921972_n.jpg", alt: "Children's coordinated outfit from the Amani collection" },
            { slug: "rompers", name: "Baby Rompers", label: "LITTLE BEGINNINGS", image: "images/clothes/baby-rompers/pink-baby-outfit/SaveClip.App_485852303_18003282251733646_4813653378017709392_n.jpg", alt: "Baby romper from the Amani collection" },
            { slug: "sweaters", name: "Sweaters & Cardigans", label: "SOFT LAYERS", image: "images/clothes/sweaters-cardigans/cream-brown-striped-cardigan/SaveClip.App_475104512_17996213198733646_321152189708242552_n.jpg", alt: "Striped children's cardigan from the Amani collection" },
            { slug: "bags", name: "Backpacks & Bags", label: "READY FOR ADVENTURE", image: "images/backpacks/SaveClip.App_475531953_17996813192733646_6896767338634237291_n.jpg", alt: "Children's backpack from the Amani collection" },
          ].map((item, index) => (
            <Link key={item.slug} to={`/category/${item.slug}`} className={`amani-department-card amani-department-card-${index + 1}`}>
              <div className="amani-department-photo">
                <img
                  src={`https://cdn.jsdelivr.net/gh/nathantendosaas-star/Amani-kids@main/${item.image}`}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="amani-department-photo-index">0{index + 1}</span>
                <span className="amani-department-photo-arrow"><ArrowRight size={18} /></span>
              </div>
              <span className="amani-department-card-label">{item.label}</span>
              <span className="amani-department-card-title">{item.name}</span>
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
