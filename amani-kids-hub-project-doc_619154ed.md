# Amani Kids Hub: Website Preview Project Document

**Purpose of this document:** the single source of truth for building the Amani Kids Hub preview website. It is written so it can be handed directly to an AI coding agent (Gemini CLI, Claude, Jules) or a human developer. Every decision about design, content, behavior, data, and delivery is recorded here.

**Status:** pre-build. Version 1.0.

---

## Table of Contents

1. [Project Summary](#1-project-summary)
2. [Stakeholders and Ownership](#2-stakeholders-and-ownership)
3. [Store Facts (Real Data)](#3-store-facts-real-data)
4. [Positioning and Pitch Strategy](#4-positioning-and-pitch-strategy)
5. [Brand and Visual Direction](#5-brand-and-visual-direction)
6. [Site Map and Routes](#6-site-map-and-routes)
7. [Page-by-Page Specification](#7-page-by-page-specification)
8. [Simulated Systems (Delivery, Payment, Orders)](#8-simulated-systems-delivery-payment-orders)
9. [Coming Soon Feature](#9-coming-soon-feature)
10. [Admin Demo](#10-admin-demo)
11. [Image Handling and Hosting](#11-image-handling-and-hosting)
12. [Product Data Model](#12-product-data-model)
13. [Application State and Persistence](#13-application-state-and-persistence)
14. [Micro-interactions and Animation Spec](#14-micro-interactions-and-animation-spec)
15. [UX Principles and Copy Guidelines](#15-ux-principles-and-copy-guidelines)
16. [Technical Architecture](#16-technical-architecture)
17. [Accessibility](#17-accessibility)
18. [Performance Budget](#18-performance-budget)
19. [SEO and Social Sharing](#19-seo-and-social-sharing)
20. [Build Order](#20-build-order)
21. [Testing Checklist](#21-testing-checklist)
22. [Deployment](#22-deployment)
23. [Acceptance Criteria](#23-acceptance-criteria)
24. [Open Items to Confirm](#24-open-items-to-confirm)
25. [Phase 2: Going from Preview to Real Store](#25-phase-2-going-from-preview-to-real-store)
26. [Master Prompt for the Coding Agent](#26-master-prompt-for-the-coding-agent)

---

## 1. Project Summary

A fully designed, working **preview website** for **Amani Kids Hub**, a baby and kids clothing store in Kampala, Uganda.

This is a **client pitch**. It must look and behave like a real, finished e-commerce site, using **real product photos**, while everything behind the scenes is **simulated**:

- Delivery, delivery tracking, and delivery fees are simulated.
- Payments (Mobile Money, pay on delivery) are simulated.
- Orders are simulated and stored only in the browser.
- The admin dashboard works as a UI, but there is **no backend and no database**. All data lives in the front end.

**Goal:** when the client sees it, they should have no reason to say no. It should feel like a boutique with status, while staying playful, warm, and useful for baby and kids products.

**Key idea:** it is a *preview that behaves like an actual website*. Nothing should feel like a mockup or a Figma prototype. Real navigation, real interactions, real flows, with simulated data underneath.

### 1.1 What "done" looks like

- The client can browse the shop on their own phone, add items to a cart, check out, watch an order timeline progress live, sign up for Coming Soon, and WhatsApp the store, all from a hosted link.
- The client can open the admin, see hidden products in a "vault," press **Publish**, and watch those products appear on the public site.
- It looks premium, loads fast on mobile data, and uses the store's real logo colors.

### 1.2 Non-goals (for this preview)

- No real payments, no real delivery logistics, no real inventory.
- No real authentication or server-side security.
- No database or CMS.
- No multi-language support (English only for now).
- No real analytics or email sending.

---

## 2. Stakeholders and Ownership

| Role | Who | Notes |
|---|---|---|
| End client | Owner of Amani Kids Hub | The store the website is for |
| Designer / middleman | Referred the project | Not building; relays requirements |
| Developer | Nathan (outsourced developer, agency owner in Kampala) | Builds the site |

**Ownership:** the developer holds all logins (GitHub, Vercel, domains, any third-party accounts) and owns the project until handover. The client is authorized to have their own images used; images were obtained with permission.

---

## 3. Store Facts (Real Data)

Collected from the store's Instagram (`@amani_kids_hub`), its shop signage, and public TikTok content.

| Field | Value |
|---|---|
| Business name | **Amani Kids Hub** (Instagram display name: "Amani kids store") |
| Tagline (from their badge) | **Baby to Kids Closet** |
| Instagram | https://www.instagram.com/amani_kids_hub |
| TikTok | @amani.kids.hub |
| Address | NSA Mall, Shop No. A13, along Ntinda-Kiwatule Road, Kampala, Uganda |
| Phone | 0750786685 (see note) |
| Instagram following (at time of research) | about 359 followers, 27 posts |

> **Phone number note:** the Instagram profile shows 0750786685, but one post shows 0750686685. Confirm the correct number with the client. Store it in **one config constant** (see section 16.4).

### 3.1 Product range (from their posts)

- Two-piece sets (boys: 3 months to 2 years; girls: 12 months to 3 years)
- Three-piece outfits for babies (3 to 18 months)
- Overalls (3 to 12 months)
- Sweater two-piece sets
- Fur outfits (0 to 24 months)
- Dresses (3 to 9 years)
- Boys' two-piece outfits (1 to 5 years)
- Heavy, soft baby blankets
- Girls' outfits up to 14 years (seen on a TikTok)

### 3.2 Audience

- Parents and gift buyers: **adults shopping for babies and kids.** The site must be designed for adult buyers, while the visuals are designed to delight.
- Core range to emphasize: **0 to 24 months.**
- The brief mentions higher-end parents. The real store looks mid-market (mall shop, small following, wide age range). The preview is designed to **make the store feel premium** without lying about what it is.

### 3.3 Logo and signage observations

- The shop sign spells **AMANI** in chunky, glossy foam-cutout letters, each a different color:
  - **A** burgundy, **M** mustard/amber, **A** blue, **N** green, **I** red.
- "KIDS HUB" below it in burgundy with horizontal dashes on either side.
- The profile badge is a small hot-pink-outlined sign with multicolor "AMANI," "KIDS HUB," a yellow **tent** graphic, and the tagline "Baby to Kids Closet."
- The shop wall is a soft **peach**.
- Their product photos are warm-toned: pink satin dress, rust-orange pinafore, burgundy-and-cream fur set, pastel striped rompers, red top with dark trousers.

---

## 4. Positioning and Pitch Strategy

### 4.1 Positioning for this preview

**"Soft Luxury, Playful Touches."**

- **Structure and typography feel like a boutique.** Calm, spacious, rounded, warm.
- **Personality comes from the logo's rainbow**, used sparingly as accents.
- **Burgundy and peach carry the page.** The rainbow appears in small, deliberate places so it never looks like a cheap toy store.

### 4.2 Why this wins the pitch

1. **Real photos, real brand colors:** the client sees *their* store, polished.
2. **A working flow:** cart, checkout, tracking, WhatsApp. Not screenshots.
3. **The admin demo:** shows them they can grow the catalogue themselves.
4. **Coming Soon:** gives them a marketing feature they probably have not considered.
5. **Speed on a phone:** their customers are mostly on mobile data.

### 4.3 Honesty guidelines

- Everything simulated carries a discreet **"Demo"** label (for example, in the checkout footer, the tracking page, and the admin header).
- Do not invent claims about the store (awards, years in business, reviews, "free delivery"). Any such copy in the preview is **placeholder** and listed in section 24.
- Do not present simulated orders as real.

---

## 5. Brand and Visual Direction

### 5.1 Color palette

Estimated from the logo and signage photos. **Confirm with an eyedropper on the original logo file** before final handoff.

| Role | Name | Hex |
|---|---|---|
| Primary: headings, buttons | Burgundy | `#8E1B3F` |
| Page background | Warm peach-blush | `#FBEFE6` |
| Cards and surfaces | Soft white | `#FFFAF6` |
| Text | Deep plum-brown | `#3A1F2B` |
| Brand pink: badges, hover | Hot pink | `#D4246B` |
| Accent 1 | Mustard | `#E9A119` |
| Accent 2 | Blue | `#2F6FC6` |
| Accent 3 | Green | `#237A33` |
| Accent 4: sale, alerts | Red | `#C92A2A` |

```css
:root {
  /* brand */
  --burgundy: #8E1B3F;
  --pink: #D4246B;
  --mustard: #E9A119;
  --blue: #2F6FC6;
  --green: #237A33;
  --red: #C92A2A;

  /* neutrals */
  --blush: #FBEFE6;
  --surface: #FFFAF6;
  --ink: #3A1F2B;
  --ink-soft: #6B4A58;     /* secondary text */
  --line: #EBD8CC;         /* borders and dividers */

  /* tints (for blobs, chips, backgrounds) */
  --burgundy-tint: #F3D9E1;
  --pink-tint: #F9D6E5;
  --mustard-tint: #FBE8BD;
  --blue-tint: #D5E4F7;
  --green-tint: #D2E8D6;
  --red-tint: #F6D3D3;

  /* radius and shadow */
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --shadow-soft: 0 8px 24px rgba(142, 27, 63, 0.10);
  --shadow-pop: 0 14px 36px rgba(142, 27, 63, 0.18);
}
```

**Usage rules**

- Never use pure white (`#FFFFFF`) or pure black (`#000000`) as page-level colors.
- **Mustard is a fill only.** Dark text on mustard; never mustard text on a light background (fails contrast).
- Blue and green work as fills with white text. Check contrast (target WCAG AA, 4.5:1 for body text).
- Text on peach background uses `--ink`; secondary text uses `--ink-soft`.
- Red is reserved for sale tags, errors, and the "I" letter. Do not use it for large surfaces.
- Keep the rainbow to **small areas**: chips, tags, icons, the hero wordmark, small decorative shapes.

### 5.2 Age-group color system

Mirrors the logo letters so "shop by age" feels like the brand.

| Age group id | Label | Color | Tint |
|---|---|---|---|
| `0-3m` | 0-3 months | Mustard | `--mustard-tint` |
| `3-6m` | 3-6 months | Blue | `--blue-tint` |
| `6-12m` | 6-12 months | Green | `--green-tint` |
| `1-2y` | 1-2 years | Red | `--red-tint` |
| `2-3y+` | 2-3 years and up | Pink | `--pink-tint` |

Where these colors appear: age chips, the border or tag on a product card, the filter UI, and the size picker on a product page.

### 5.3 Typography

The site is about **status and the feel of a store**, not a corporate all-sans-serif look.

| Use | Font | Notes |
|---|---|---|
| Headings, hero, product names | **Fraunces** (soft serif) | Warm, premium. Weights 500-700. |
| Playful accents only: age chips, badges, wordmark moments | **Fredoka** or **Baloo 2** | Chunky and rounded, echoes the foam letters. Use sparingly. |
| Body and UI | **Nunito** | Friendly and highly readable on phones. Weights 400, 600, 700. |

**Rules**

- Load with `font-display: swap`. Limit to 2-3 weights per family.
- Self-host fonts or use Google Fonts with `preconnect`.
- Provide system fallbacks: `Georgia, serif` for Fraunces; `system-ui, sans-serif` for Nunito; `ui-rounded, system-ui, sans-serif` for Fredoka.

**Type scale (mobile first, fluid with `clamp`)**

| Token | Size | Use |
|---|---|---|
| `display` | `clamp(2.6rem, 8vw, 5rem)` | Hero |
| `h1` | `clamp(2rem, 5vw, 3.25rem)` | Page titles |
| `h2` | `clamp(1.5rem, 3.5vw, 2.25rem)` | Section titles |
| `h3` | `1.25rem` | Card titles, subsections |
| `body` | `1rem` (16px) | Default |
| `small` | `0.875rem` | Meta text |
| `micro` | `0.75rem` | Badges |

### 5.4 Light skeuomorphism: the "foam letter" look

The logo letters are glossy, chunky, 3D foam cutouts. Echo that in a **few** places. Keep the rest flat.

**Use skeuomorphism on:**

- Primary buttons (chunky pill with a top highlight and a darker bottom edge; sink 2px on press).
- Age-chip tiles (puffy, soft shadow).
- The hero "AMANI" wordmark (large glossy multicolor letters).
- The cart-bounce badge.

**Keep flat and clean:**

- Product cards, text blocks, forms, tables, the admin tables, navigation.

That contrast is what keeps it premium.

**Foam button reference CSS**

```css
.btn-foam {
  font-family: "Fredoka", ui-rounded, system-ui, sans-serif;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(180deg, #a42450 0%, var(--burgundy) 100%);
  border: 0;
  border-radius: 999px;
  padding: 0.85rem 1.6rem;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.35),   /* top gloss */
    0 5px 0 #5f0f29,                           /* bottom edge */
    0 12px 20px rgba(142, 27, 63, 0.25);       /* drop shadow */
  transition: transform 120ms ease, box-shadow 120ms ease;
}
.btn-foam:hover { transform: translateY(-1px); }
.btn-foam:active {
  transform: translateY(3px);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.25),
    0 2px 0 #5f0f29,
    0 6px 10px rgba(142, 27, 63, 0.2);
}
.btn-foam:focus-visible { outline: 3px solid var(--mustard); outline-offset: 3px; }
```

Provide variants: `btn-foam--pink`, `btn-foam--mustard` (dark text), `btn-ghost` (outline, flat, burgundy text).

### 5.5 Shape language and imagery

- **Corners:** large radii (24px and up) on cards, images, drawers, modals.
- **Product photos:** placed over a soft pastel **blob** matching the product's age-group tint. Photos have rounded corners and a soft shadow.
- **Tent icon:** from the store's badge. Reused as the loader, empty-cart illustration, 404 page, order-success screen, and the favicon base. Draw as clean SVG.
- **Floating shapes:** clouds, stars, and tiny dots at very low opacity (6-10%), drifting slowly, **hero only**.
- **Dividers:** gentle wave dividers between sections (SVG), not hard lines.

### 5.6 Photography treatment

- Use their real photos. Do not add stock photos of babies.
- Crop consistently (portrait 4:5 for product cards).
- Use `object-fit: cover` with a sensible `object-position` (top for hanging clothes).
- No heavy filters. A very light warm overlay is acceptable for hero banners only.

### 5.6.1 Logo usage

- Use the real logo and badge from the store (from the profile picture and signage photos). Place the logo files in `images/brand/`.
- Header: the badge or a clean text wordmark "Amani Kids Hub". Footer: the badge.
- If the client supplies a vector logo, convert to SVG. Otherwise recreate the wordmark with the foam-letter style, and **clearly flag it for review**.

---

## 6. Site Map and Routes

| Route | Page | Public? |
|---|---|---|
| `/` | Home | Yes |
| `/shop` | Catalogue (all live products) | Yes |
| `/shop?age=3-6m&category=sets` | Filtered catalogue | Yes |
| `/product/:id` | Product detail | Yes |
| `/cart` | Full cart page (also available as a drawer) | Yes |
| `/checkout` | Checkout (simulated) | Yes |
| `/track/:orderId` | Order tracking (simulated) | Yes |
| `/orders` | List of this browser's orders | Yes |
| `/wishlist` | Saved items | Yes |
| `/coming-soon` | Upcoming products and sign-up | Yes |
| `/about` | About and visit the shop | Yes |
| `/contact` | Contact and WhatsApp | Yes |
| `/admin` | Admin dashboard (demo login) | Demo login |
| `*` | 404 with tent mascot | Yes |

---

## 7. Page-by-Page Specification

### 7.1 Global layout

**Header (sticky)**
- Left: logo or badge.
- Center (desktop): nav links: Shop, Gift bundles, Coming Soon, About.
- Right: search icon, wishlist heart (with count), cart icon (with count, bounces on add).
- Mobile: hamburger opens a full-height slide-in menu with large tap targets.
- Subtle shadow appears after the user scrolls 8px.

**Announcement bar (optional, above header)**
- Thin burgundy bar with a short message, for example "Visit us at NSA Mall, Shop A13." Dismissible.

**Footer**
- Badge, short blurb, address, phone, Instagram and TikTok links, quick links, "Demo preview" note, small print.

**Mobile sticky bottom bar** (visible below 768px width)
- Home, Shop, Wishlist, Cart, and a prominent WhatsApp button.
- Respect safe-area insets on phones with gesture bars.

**Floating WhatsApp button (desktop only)**
- Bottom-right, green WhatsApp-style circle, opens a prefilled chat.

### 7.2 Home (`/`)

1. **Hero**
   - Peach background with slow-drifting clouds and stars.
   - Large 3D "AMANI" wordmark in the logo colors (each letter its own color). Letters pop in one by one on load, then bob gently.
   - Beneath it, "KIDS HUB" in burgundy with side dashes, then the tagline **"Baby to Kids Closet."**
   - Two buttons: **Shop by age** (foam, burgundy) and **Order on WhatsApp** (foam, green).
   - Optional: a small floating card showing "New" and one featured product image that gently floats.
2. **Shop by age**
   - Five puffy chips (section 5.2). Each links to `/shop?age=...`. Spring on tap.
   - Under each chip, a tiny product count (live products only).
3. **Marquee strip**
   - Slow-scrolling text ticker. Placeholder copy: "Soft fabrics • Gift-ready • Delivery across Kampala • Baby to Kids Closet". Pauses on hover. Respects reduced motion (static fallback).
4. **Featured products**
   - A grid of 8 live products (mix of ages). "View all" button.
5. **Gift bundles**
   - 3 curated bundle cards built from existing products, for example "Newborn Welcome Set," "Cozy Winter Set," "Little Princess Set." Bundle price is a placeholder.
6. **Shop by category**
   - Tiles: Sets, Dresses, Overalls, Sweaters, Blankets. Each with a pastel blob and one product photo.
7. **Coming Soon teaser**
   - A horizontal row of 3-4 blurred teaser cards with a "Coming soon" ribbon and **Notify me** button. Link to `/coming-soon`.
8. **Why parents love shopping here** (placeholder content, keep generic and honest)
   - Three icon cards: Soft on skin, Gift-ready packaging, Easy WhatsApp ordering. Flag as placeholder.
9. **Visit the shop**
   - Address, hours placeholder, phone, "Get directions" button (opens maps link), Instagram and TikTok buttons.
10. **Instagram strip**
    - A row of product images linking to the store's Instagram profile (not embedded; just a styled link).

### 7.3 Shop (`/shop`)

**Layout**
- Desktop: left filter sidebar (sticky) plus product grid. Mobile: a **Filters** button opens a bottom sheet.
- Grid: 2 columns on mobile, 3 on tablet, 4 on desktop.

**Filters**
- Age group (the five chips, multi-select).
- Category: Sets, Dresses, Overalls, Sweaters, Blankets, Outerwear, Other.
- Gender: Boys, Girls, Unisex.
- Price range slider (UGX, placeholder range).
- "New arrivals only" toggle (products published from the vault with a New badge).
- Active filters show as removable chips above the grid. **Clear all** link.
- Filter state is reflected in the URL query string so links are shareable.

**Sorting**
- Newest, Price low to high, Price high to low, Name A-Z.

**Product card**
- Portrait image (4:5) over a pastel blob, rounded corners.
- Heart button top-right (wishlist).
- Badges top-left: **New**, **Gift ready**, **Few left** (placeholder; only on a handful of products).
- Name (Fraunces), age-range tag colored by age group, price in UGX.
- On hover (desktop): second image crossfades in, card lifts 6px and tilts 1.5deg. Quick **Add** button slides up.
- On mobile: swipe through images inside the card is **not** required (keep cards light); the product page has the gallery.

**Empty state**
- Tent mascot with "Nothing here yet. Try another age group."

**Loading state**
- Skeleton cards with a soft shimmer.

### 7.4 Product page (`/product/:id`)

**Gallery**
- Large main image with rounded corners. Thumbnails below (desktop) or dot indicators and swipe (mobile).
- Tap or click to zoom (lightbox with pinch-zoom on mobile).
- Images come from the product's folder (section 11).

**Info panel**
- Name, price, short description.
- **Age and size chips** (colored by age group); the chosen chip fills with its color.
- Color name if applicable.
- **Quantity stepper** (min 1, max 10).
- Buttons: **Add to cart** (foam burgundy), **Order on WhatsApp** (foam green), heart.
- Trust row (placeholder, honest): "Soft fabrics," "Gift-ready," "Pick up at NSA Mall or delivery."
- Accordion: Details, Care, Delivery and pick up, Returns (placeholder text, flagged).

**Cross-sell**
- "You may also like" row: 4 products in the same age group or category.
- "Complete the look": if the product is part of a bundle, show the bundle.

**WhatsApp message template**
```
Hello Amani Kids Hub! I'd like to order:
- {product name}
- Size/Age: {size}
- Quantity: {qty}
Link: {product page URL}
```

### 7.5 Cart (drawer and `/cart`)

- Drawer slides in from the right (bottom sheet on mobile). Full-page version at `/cart`.
- Each line: image, name, size, quantity stepper, line total, remove.
- Subtotal; note that delivery is calculated at checkout.
- Buttons: **Checkout** (foam), **Continue shopping**, **Send cart via WhatsApp**.
- Empty cart: tent mascot, "Your cart is empty," button to shop.
- Cart persists in `localStorage`.

**WhatsApp cart message template**
```
Hello Amani Kids Hub! I'd like to order:
1) {name} | {size} | x{qty}
2) ...
Total: UGX {subtotal}
```

### 7.6 Checkout (`/checkout`) (simulated)

**Steps (single page with progress indicator):** Details, Delivery, Payment, Review.

**Details:** full name, phone (Uganda format hint: 07XX XXX XXX), optional email, notes.

**Delivery:**
- Option A: **Delivery** (choose zone from the list in section 8.2, address line, landmark).
- Option B: **Pick up at NSA Mall, Shop A13** (free).

**Payment (simulated):**
- Mobile Money (MTN / Airtel) with a phone field and a fake "approve on your phone" animation.
- Pay on delivery (or pay at pick up).
- Card is **not** shown.

**Review:** order summary, delivery fee, total in UGX, a checkbox "I understand this is a demo preview" (so the client never confuses it with a live store).

**Validation:** inline, friendly messages. Do not clear the form on error.

**On submit:** a short processing animation (1.5 seconds), then the success screen: tent mascot, confetti, order number, **Track my order** button, **Back to shop**.

**Demo footer label:** "Demo mode: no real payment or delivery is processed."

### 7.7 Order tracking (`/track/:orderId`)

- Header: order number, placed date and time, items.
- Animated timeline (section 8.3).
- Estimated arrival (placeholder).
- Delivery details and a "Message the shop on WhatsApp" button.
- If the order id is unknown, show a friendly not-found state with a link to `/orders`.

### 7.8 Orders list (`/orders`)

- Lists orders stored in this browser, newest first, with live status chips.
- Empty state if none.

### 7.9 Wishlist (`/wishlist`)

- Grid of hearted products. Remove with the heart. **Add all to cart** button.
- Empty state with the tent mascot.

### 7.10 Coming Soon (`/coming-soon`)

See section 9.

### 7.11 About (`/about`)

- Short store story (placeholder, to be replaced by client copy).
- A "Baby to Kids Closet" explainer: how the range spans 0 months to teen sizes.
- Visit the shop: address, hours placeholder, directions button, phone, WhatsApp.
- Photo of the shop sign (from the uploaded image, if the client approves).

### 7.12 Contact (`/contact`)

- Large WhatsApp button, phone link (`tel:`), Instagram and TikTok links.
- A simple contact form (simulated: shows a success message, stores nothing).
- Map link or embedded static map image (no heavy iframe).

### 7.13 404

- Tent mascot, "Oops, this page went to play," button home.

---

## 8. Simulated Systems (Delivery, Payment, Orders)

### 8.1 Principles

- The client wants to *see* the experience, so it must feel real.
- Everything is computed in the browser and stored in `localStorage`.
- Every simulated surface includes a discreet **"Demo"** label.
- Timings are short enough for a live demo.

### 8.2 Delivery zones and fees (all placeholder)

| Zone | Placeholder fee (UGX) | Placeholder ETA |
|---|---|---|
| Ntinda | 5,000 | 30-60 min |
| Kiwatule | 5,000 | 30-60 min |
| Bukoto | 6,000 | 45-75 min |
| Naguru / Nakawa | 7,000 | 60-90 min |
| Kololo / Nakasero | 8,000 | 60-90 min |
| Kampala Central | 8,000 | 60-90 min |
| Entebbe Road | 12,000 | 90-150 min |
| Other (ask on WhatsApp) | n/a | n/a |

All values live in `src/data/zones.json` and are flagged in the open items. The "Other" zone shows a message directing the customer to WhatsApp.

### 8.3 Order lifecycle simulation

**Statuses (delivery):** `placed` then `packed` then `out_for_delivery` then `delivered`.
**Statuses (pick up):** `placed` then `packed` then `ready_for_pickup`.

The order stores `createdAt` (timestamp). **Progress is derived from elapsed time**, not from running timers. That way the timeline is correct after a refresh or reopening the tab.

| Status | Starts at (seconds after `createdAt`) |
|---|---|
| placed | 0 |
| packed | 10 |
| out_for_delivery | 25 |
| delivered | 50 |
| ready_for_pickup (pick up) | 25 |

Make the offsets configurable in `src/config/site.ts` so the demo can be sped up or slowed down.

```ts
export type OrderStatus =
  | "placed" | "packed" | "out_for_delivery" | "delivered" | "ready_for_pickup";

const DELIVERY_STEPS: { status: OrderStatus; at: number }[] = [
  { status: "placed", at: 0 },
  { status: "packed", at: 10 },
  { status: "out_for_delivery", at: 25 },
  { status: "delivered", at: 50 },
];
const PICKUP_STEPS: { status: OrderStatus; at: number }[] = [
  { status: "placed", at: 0 },
  { status: "packed", at: 10 },
  { status: "ready_for_pickup", at: 25 },
];

export function getOrderStatus(createdAt: number, method: "delivery" | "pickup", now = Date.now()) {
  const steps = method === "delivery" ? DELIVERY_STEPS : PICKUP_STEPS;
  const elapsed = (now - createdAt) / 1000;
  let current = steps[0];
  for (const s of steps) if (elapsed >= s.at) current = s;
  return current.status;
}
```

The tracking page re-evaluates every second (`setInterval` of 1000 ms) and animates when the status changes.

**Timeline UI**
- Vertical on mobile, horizontal on desktop.
- Four nodes. Completed nodes fill with the brand color in sequence (placed: mustard, packed: blue, out for delivery: pink, delivered: green).
- A small delivery icon (scooter or tent) travels along the line between nodes.
- Each node shows a timestamp (computed from `createdAt` plus the offset).
- On `delivered`: confetti burst and a friendly message.

### 8.4 Order numbers

- Format `AKH-` plus 6 characters (digits and uppercase letters, no ambiguous chars like `O`, `0`, `I`, `1`). Example: `AKH-7K3X9P`.

### 8.5 Order object

```json
{
  "id": "AKH-7K3X9P",
  "createdAt": 1764806400000,
  "customer": { "name": "Jane Doe", "phone": "0700000000", "email": "", "notes": "" },
  "method": "delivery",
  "zone": "ntinda",
  "address": "Plot 12, Ntinda Road",
  "payment": "mobile_money",
  "items": [
    { "productId": "p-014", "name": "Burgundy Fur Set", "size": "6-12m", "qty": 1, "unitPrice": 65000 }
  ],
  "subtotal": 65000,
  "deliveryFee": 5000,
  "total": 70000,
  "simulated": true
}
```

### 8.6 Payment simulation

- **Mobile Money:** user enters a number, taps **Pay**, sees a "Check your phone to approve" screen with an animated phone icon for about 3 seconds, then success. There is no failure path in the main demo, but include a hidden query flag `?fail=1` for demonstrating an error state.
- **Pay on delivery / at pick up:** goes straight to the success screen.
- No real payment SDK. No card entry.

---

## 9. Coming Soon Feature

### 9.1 Purpose

Show the client a marketing tool: tease upcoming products and capture interest. It also makes the site feel alive and active.

### 9.2 Content

- A separate set of teaser images in `images/coming-soon/` (see section 11).
- Data in `src/data/comingSoon.json`:

```json
[
  {
    "id": "cs-001",
    "title": "Spring Linen Sets",
    "blurb": "Light, breathable sets for warm days.",
    "image": "coming-soon/spring-linen/01.webp",
    "ageGroups": ["3-6m", "6-12m"],
    "eta": "Spring drop"
  }
]
```

### 9.3 UI

- **Home teaser row** and the full `/coming-soon` page.
- Each teaser card: image with a soft blur that sharpens slightly on hover or tap ("peek" effect), a diagonal **Coming soon** ribbon, title, blurb, and **Notify me** button.
- Optional: one featured teaser with a countdown chip (placeholder date, configurable).
- Page header: "Something new is on its way."

### 9.4 Sign-up

- **Notify me** opens a modal (bottom sheet on mobile) with: name, phone or email (at least one required), and optional "Which ages interest you?" chips.
- On submit: a success animation (tent mascot waves, confetti), message "You're on the list!"
- Stored in `localStorage` under `akh_signups`:

```json
{ "id": "su-001", "createdAt": 1764806400000, "name": "Jane", "contact": "0700000000", "interests": ["0-3m"], "teaserId": "cs-001" }
```

- Duplicate contact for the same teaser: friendly message "You're already on the list."
- Signups appear in the admin dashboard (section 10).

---

## 10. Admin Demo

### 10.1 Purpose

Show the client how they would manage products themselves. It is a **UI-only demo**: no backend, no database, no real authentication. It should still feel real.

### 10.2 Access

- Route `/admin`. A login screen first.
- **Demo credentials** are stored in `src/config/site.ts` (for example username `admin`, password `amani-demo`) and displayed on the login screen in a small "Demo login" hint card, so the client can get in.
- Login state is stored in `sessionStorage`. **Logout** button in the header.
- A banner at the top of every admin screen: "Demo admin: changes are saved in this browser only."

### 10.3 Dashboard

Cards:
- Live products (count)
- Vault products (count)
- Simulated orders (count)
- Coming Soon sign-ups (count)

Below: a recent orders list (last 5) and a recent sign-ups list (last 5).

### 10.4 Tabs

1. **Dashboard**
2. **Products** (Live and Vault sub-tabs)
3. **Orders**
4. **Sign-ups**
5. **Settings** (Reset demo, demo speed)

### 10.5 Products tab

**Live sub-tab:** table or grid of live products. Each row: thumbnail, name, age group, category, price, status, **Unpublish** (moves it back to the vault).

**Vault sub-tab:** grid of vault products (the hidden images). Each card: image, name, age group, category, price, **Publish** button.

**Publish flow (the key demo moment)**
1. Admin taps **Publish** on a vault card.
2. A simulated upload runs: progress bar fills over about 2 seconds, with text "Uploading images...", "Optimizing...", "Publishing...".
3. A burst of confetti and a success tick.
4. The card slides to the Live list. The product's `status` flips to `live`, and it gets a `publishedAt` timestamp plus a **New** badge for the session.
5. The public site reflects it immediately (shared context). If the client has the public site open in another tab, it updates on refresh.
6. A toast: "Published. It's now live on the shop."

**Add product (simulated):** an "Add new product" form with a fake image dropzone. Because there is no real upload, the form only demonstrates the UI: after submit it shows a success state and adds a product using a *placeholder image* from the vault if available. Mark clearly as demo. This is optional; the Publish flow is the priority.

**Bulk actions:** select multiple vault items and **Publish selected** (one progress bar for the batch).

**Edit product (inline):** change name, price, category, age group. Saved to state and `localStorage`.

### 10.6 Orders tab

- Table of simulated orders (newest first): id, customer, total, method, status.
- Status is auto-derived by time (section 8.3), plus a **Mark as...** control to manually advance (manual override saved on the order).
- Click a row to see details.

### 10.7 Sign-ups tab

- Table of Coming Soon sign-ups: name, contact, interests, teaser, date.
- **Export CSV** button (generates a CSV in the browser and downloads it).

### 10.8 Settings tab

- **Reset demo:** restores the original live and vault split, clears orders and sign-ups, clears wishlist. Requires confirmation.
- **Demo speed:** 1x (default), 2x, 4x for the order timeline.

### 10.9 What is real and not real

| Real | Simulated |
|---|---|
| Publishing changes the public site in the same browser | Upload, image optimization |
| State persists across refresh (localStorage) | Authentication and security |
| CSV export works | Any server or database |

---

## 11. Image Handling and Hosting

### 11.1 Repository layout

```
amani-kids-hub-images/            (public GitHub repo)
  images/
    brand/
      logo.png
      badge.png
      tent.svg
      og-image.jpg
    products/
      two-piece-boys-grey-red/
        01.webp
        02.webp
        03.webp
      pink-satin-dress/
        01.webp
        02.webp
      burgundy-fur-set/
        01.webp
        02.webp
      ... (one folder per product)
    coming-soon/
      spring-linen/
        01.webp
      ... (teaser folders)
```

**Rules**
- **One folder per product.** All photos of the same garment go in the same folder (this is what the ChatGPT grouping step produces).
- Folder names are **kebab-case slugs**. File names are `01.webp`, `02.webp`, and so on. The first file is the main image.
- The repo must be **public**.
- Use WebP. Convert JPG or PNG before committing.

### 11.2 Image preparation

- Target about **1000px on the long edge**, WebP quality 75-82. Aim for **under 150 KB per image** where possible.
- Optional smaller variants for cards: `01-400.webp` (400px wide). If used, product cards use `-400` and the product page uses the full version.
- Strip metadata (EXIF) to reduce size and protect privacy.

**Optional batch script (Node, `sharp`)**

```js
// scripts/optimize.mjs
// usage: node scripts/optimize.mjs ./raw ./images/products
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [src, dest] = process.argv.slice(2);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { await walk(full); continue; }
    if (!/\.(jpe?g|png|webp)$/i.test(e.name)) continue;
    const rel = path.relative(src, full);
    const out = path.join(dest, rel).replace(/\.\w+$/, ".webp");
    await fs.mkdir(path.dirname(out), { recursive: true });
    await sharp(full).rotate().resize({ width: 1000, withoutEnlargement: true })
      .webp({ quality: 78 }).toFile(out);
    const small = out.replace(/\.webp$/, "-400.webp");
    await sharp(full).rotate().resize({ width: 400, withoutEnlargement: true })
      .webp({ quality: 72 }).toFile(small);
    console.log("ok", rel);
  }
}
await walk(src);
```

### 11.3 Hosting plan

| Stage | URL pattern | Notes |
|---|---|---|
| **Demo** | `https://raw.githubusercontent.com/USER/REPO/main/images/...` | Fine for a demo. Not a CDN; rate-limited per visitor IP; weak caching. |
| **Launch / pitch hardening** | `https://cdn.jsdelivr.net/gh/USER/REPO@TAG/images/...` | Free CDN over the GitHub repo, no per-image setup. Pin a tag or commit for stable caching. |
| **Later (if needed)** | Cloudflare R2, Cloudinary, or Bunny.net | For automatic resizing or video. |

**Everything builds URLs from one constant:**

```ts
// src/config/site.ts
export const IMAGE_BASE_URL =
  "https://raw.githubusercontent.com/USER/REPO/main/images"; // swap to jsDelivr later
export const img = (path: string) => `${IMAGE_BASE_URL}/${path}`;
```

Swapping hosts later is then a one-line change. Product data stores **relative paths only** (for example `products/pink-satin-dress/01.webp`), never full URLs.

### 11.4 Loading behavior

- `loading="lazy"` and `decoding="async"` on all images except the hero.
- Always set `width` and `height` (or `aspect-ratio`) to prevent layout shift.
- Show a soft pastel blurred placeholder (a solid tint color or a tiny base64 blur) until the image loads, then fade in.
- Use `fetchpriority="high"` on the hero image only.
- Provide a graceful fallback (a pastel tile with the tent icon) if an image fails to load (`onError`).
- **No videos** in this phase.

---

## 12. Product Data Model

### 12.1 Fields

| Field | Type | Notes |
|---|---|---|
| `id` | string | `p-001`, `p-002`, ... |
| `slug` | string | Matches the image folder name |
| `name` | string | Placeholder names until the client supplies real ones |
| `category` | enum | `sets`, `dresses`, `overalls`, `sweaters`, `blankets`, `outerwear`, `other` |
| `gender` | enum | `boys`, `girls`, `unisex` |
| `ageGroups` | string[] | From `0-3m`, `3-6m`, `6-12m`, `1-2y`, `2-3y+` |
| `price` | number | UGX, **placeholder** |
| `images` | string[] | Relative paths (first is the main image) |
| `description` | string | Short placeholder copy |
| `colors` | string[] | Optional, free text |
| `tags` | string[] | For example `gift-ready`, `winter`, `new` |
| `status` | enum | `live` or `vault` |
| `publishedAt` | number or null | Set when published from the vault |
| `badges` | string[] | `new`, `gift-ready`, `few-left` (placeholder) |

### 12.2 Example

```json
{
  "id": "p-014",
  "slug": "burgundy-fur-set",
  "name": "Burgundy Cozy Fur Set",
  "category": "outerwear",
  "gender": "girls",
  "ageGroups": ["6-12m", "1-2y"],
  "price": 65000,
  "images": [
    "products/burgundy-fur-set/01.webp",
    "products/burgundy-fur-set/02.webp"
  ],
  "description": "A warm, soft two-piece set with a cream fur vest.",
  "colors": ["Burgundy", "Cream"],
  "tags": ["winter", "gift-ready"],
  "status": "live",
  "publishedAt": null,
  "badges": ["gift-ready"]
}
```

### 12.3 Live and vault split

- About **20 products are `live`**; the rest are **`vault`**.
- Choose the 20 live products to show the **widest range**: all five age groups, at least four categories, both genders, and the most photogenic items (best photos first).
- The vault holds the remaining products, ideally with good photos too, so the Publish demo looks great.
- The final numbers depend on how many distinct products the 55 images become after grouping. Aim for roughly **20 live and 15-35 in the vault**.

### 12.4 Generating the catalogue

Write a small script (`scripts/build-products.mjs`) that scans the `images/products/` folders and creates a starter `products.json` with placeholder names (derived from the folder slug), default category and age guesses, a placeholder price, and the image list. The developer then edits names, categories, ages, and prices by hand, and marks the live set.

### 12.5 Placeholder pricing

Prices are **placeholders** and must be replaced with the store's real prices. Suggested placeholder bands for the demo: blankets 35,000-55,000; sets 45,000-75,000; dresses 40,000-70,000; outerwear and fur sets 60,000-95,000. Display with thousands separators: `UGX 65,000`.

---

## 13. Application State and Persistence

### 13.1 State domains

| Domain | Contents | Storage |
|---|---|---|
| Products | Full catalogue incl. status `live`/`vault` | Seeded from `products.json`; overrides in `localStorage` (`akh_products`) |
| Cart | Line items | `localStorage` (`akh_cart`) |
| Wishlist | Product ids | `localStorage` (`akh_wishlist`) |
| Orders | Order objects | `localStorage` (`akh_orders`) |
| Sign-ups | Coming Soon sign-ups | `localStorage` (`akh_signups`) |
| Admin session | Logged-in flag | `sessionStorage` (`akh_admin`) |
| Settings | Demo speed | `localStorage` (`akh_settings`) |

### 13.2 Rules

- Use a single `StoreContext` (React context plus reducer) or a small store such as Zustand.
- Wrap all `localStorage` reads and writes in `try/catch` and handle the empty or unavailable case (private mode).
- Namespace all keys with `akh_` and include a **schema version** (`akh_version`). If the version changes, reset stored data.
- **Product overrides:** only store *deltas* (status, publishedAt, edited fields) keyed by product id, merged over the seed `products.json`. This keeps stored data small and lets new seed data flow in.
- Cross-tab updates: listen to the `storage` event so changes in the admin tab update the public tab without a refresh.

### 13.3 Storage wrapper

```ts
const NS = "akh_";
export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(NS + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch { return fallback; }
  },
  set(key: string, value: unknown) {
    try { localStorage.setItem(NS + key, JSON.stringify(value)); } catch { /* ignore */ }
  },
  remove(key: string) {
    try { localStorage.removeItem(NS + key); } catch { /* ignore */ }
  },
};
```

---

## 14. Micro-interactions and Animation Spec

### 14.1 Global motion principles

- **Soft and bouncy, never frantic.** Think gentle springs, not flashy effects.
- Animate **`transform` and `opacity` only** (GPU friendly) so cheap phones stay smooth.
- Honor `prefers-reduced-motion: reduce`: replace movement with simple fades or instant changes, stop the marquee and floating shapes.
- Keep most durations between 150 ms and 450 ms. Hero intro up to 1.2 s total.

**Shared easing and spring tokens**

```ts
export const ease = {
  soft: [0.22, 1, 0.36, 1],        // gentle ease-out
  pop: [0.34, 1.56, 0.64, 1],      // slight overshoot
};
export const spring = {
  chip: { type: "spring", stiffness: 420, damping: 22 },
  card: { type: "spring", stiffness: 260, damping: 24 },
  drawer: { type: "spring", stiffness: 320, damping: 34 },
};
```

### 14.2 Interaction catalogue

| Element | Trigger | Behavior |
|---|---|---|
| Hero wordmark | Page load | Letters pop in left to right (60 ms stagger, `pop` easing), then bob gently (translateY +/-4px, 3 s loop, each letter offset in phase) |
| Floating shapes | Always (hero) | Clouds and stars drift slowly (20-40 s loops), 6-10% opacity |
| Age chip | Tap/click | Scale to 0.94 on press, springs to 1.06 then settles; selected state fills with its color |
| Product card | Hover (desktop) | Lift 6px, rotate 1.5deg, shadow grows; second image crossfades (250 ms); **Add** button slides up |
| Product card | Press (mobile) | Scale to 0.98 |
| Heart | Tap | Scale pop (1 to 1.35 to 1), fills pink, 6-8 tiny confetti dots burst outward and fade |
| Add to cart | Click | The product thumbnail **flies** along an arc to the cart icon (500 ms), cart icon bounces and the count badge pops |
| Cart drawer | Open/close | Slides in with `drawer` spring; backdrop fades; focus trapped; Esc closes |
| Quantity stepper | Tap | Number does a quick slide-and-fade (up for plus, down for minus) |
| Size chip (product page) | Select | Spring; checkmark draws in |
| Foam buttons | Press | Sink 2-3px (see 5.4) |
| Scroll reveals | Enter viewport | Fade up 16px with 80 ms stagger between siblings; once only |
| Section dividers | Scroll | Wave divider shifts slightly with scroll (subtle parallax, max 12px) |
| Page transitions | Route change | 200 ms fade and 8px rise; scroll to top |
| Marquee | Always | Slow horizontal scroll; pauses on hover |
| Image load | On load | Fade from blur placeholder (300 ms) |
| Filters bottom sheet | Open/close | Slides up with `drawer` spring; rounded top corners |
| Checkout steps | Next/back | Content slides horizontally (direction aware) |
| Mobile Money approval | Pay | Phone icon pulses, three dots animate, then a tick draws in |
| Order success | Placed | Confetti (2 s), tent mascot waves, order number counts in |
| Order timeline | Status change | Node fills with its color (sweep), connecting line fills, delivery icon travels the line (800 ms) |
| Delivered | Final status | Confetti burst and the icon does a happy hop |
| Coming Soon card | Hover/tap | Blur reduces from 8px to 3px (never fully clear) |
| Notify success | Submit | Mascot waves, confetti, message fades in |
| Admin Publish | Click | Progress bar fills (2 s), burst, card slides to Live column, toast |
| Toasts | Event | Slide in from the top (mobile) or bottom-right (desktop), auto dismiss in 3 s |
| Skeleton loaders | Loading | Soft shimmer sweep, pastel tints |
| 404 / empty states | Mount | Mascot gentle sway |

### 14.3 Recommended libraries

- **Framer Motion** for springs, layout animations, and presence.
- A **tiny confetti** helper (for example `canvas-confetti`, about 3 KB) loaded **dynamically** only when needed.
- **Lottie is not required.** Prefer SVG and CSS to keep the bundle small.

### 14.4 Performance rules for motion

- No animation on layout properties (`width`, `height`, `top`, `left`) except via Framer's layout animations where needed.
- Pause offscreen animations (use `IntersectionObserver` or `whileInView`).
- Limit simultaneous running animations on the home page.

---

## 15. UX Principles and Copy Guidelines

### 15.1 UX principles

1. **Mobile first.** Design and test at 360-414px wide first.
2. **Shop by age is the primary path.** Parents think "what size is my baby," not "what category."
3. **Few taps to order.** Product to cart to checkout is quick. WhatsApp is always one tap away.
4. **WhatsApp is a first-class channel** (this is how many Ugandan shops sell). The links are real and working.
5. **Clarity over cleverness.** Prices, sizes, and stock cues are plain and large.
6. **Delight in the margins.** Playfulness lives in micro-interactions and small details, not in clutter.
7. **Honesty.** Demo and placeholder content is labeled.
8. **Big touch targets.** At least 44x44 px.

### 15.2 WhatsApp link format

```ts
// src/lib/whatsapp.ts
import { WHATSAPP_NUMBER } from "../config/site"; // "256750786685" (country code 256, leading 0 dropped)
export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
```

### 15.3 Voice and tone

- Warm, friendly, polished. Short sentences. Gentle, never childish toward the adult buyer.
- Use "little one," "your baby," and "gift" language sparingly.
- Avoid exaggerated claims (for example "the best in Uganda").
- Currency format: `UGX 65,000`.

**Sample microcopy**

| Place | Copy |
|---|---|
| Hero tagline | Baby to Kids Closet |
| Hero sub | Soft, sweet outfits for your little one, from newborn to growing explorer. |
| Add to cart toast | Added to your cart |
| Empty cart | Your cart is empty. Let's find something sweet. |
| Checkout demo note | Demo mode: no real payment or delivery is processed. |
| Coming Soon | Something new is on its way. |
| Notify success | You're on the list! We'll tell you first. |
| 404 | Oops, this page went to play. |
| WhatsApp button | Order on WhatsApp |

---

## 16. Technical Architecture

### 16.1 Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **React 18 + Vite + TypeScript** | Fast, static output, matches the developer's React experience |
| Styling | **Tailwind CSS** with the design tokens above as theme extensions | Speed and consistency |
| Animation | **Framer Motion** | Springs and layout animation |
| Routing | **React Router v6** | Client-side routing |
| State | **React Context + useReducer** (or Zustand) | Small and simple |
| Icons | **lucide-react** | Light, consistent |
| Confetti | **canvas-confetti** (dynamic import) | Tiny |
| Hosting | **Vercel** (static) | Free, fast, easy |
| Images | Public GitHub repo, served via raw then jsDelivr | See section 11 |

No backend, no database, no environment secrets.

### 16.2 Project structure

```
amani-kids-hub/
  index.html
  package.json
  vite.config.ts
  tailwind.config.ts
  public/
    favicon.svg
    og-image.jpg
  scripts/
    build-products.mjs
    optimize.mjs
  src/
    main.tsx
    App.tsx
    config/
      site.ts            // store info, WhatsApp number, IMAGE_BASE_URL, demo credentials, timing
    data/
      products.json
      comingSoon.json
      zones.json
      bundles.json
    context/
      StoreContext.tsx
    lib/
      storage.ts
      whatsapp.ts
      format.ts          // UGX formatter, dates
      orders.ts          // order id, status derivation
      csv.ts
    components/
      layout/            // Header, Footer, MobileBar, AnnouncementBar, WhatsAppFab
      ui/                // FoamButton, AgeChip, Badge, Toast, Modal, Sheet, Skeleton, Blob
      product/           // ProductCard, ProductGrid, Gallery, SizePicker, QtyStepper
      cart/              // CartDrawer, CartLine
      checkout/          // Stepper, DeliveryForm, PaymentForm, Review
      tracking/          // OrderTimeline
      home/              // Hero, AgeChips, Marquee, BundleCards, ComingSoonRow
      admin/             // AdminLogin, AdminShell, VaultGrid, PublishDialog, OrdersTable, SignupsTable
      art/               // TentIcon, Clouds, Stars, WaveDivider, Mascot (SVG)
    pages/
      Home.tsx  Shop.tsx  Product.tsx  Cart.tsx  Checkout.tsx
      Track.tsx  Orders.tsx  Wishlist.tsx  ComingSoon.tsx  About.tsx  Contact.tsx
      Admin.tsx  NotFound.tsx
    styles/
      globals.css        // tokens, base, foam button
```

### 16.3 Routing and SPA fallback

- Configure Vercel to rewrite all routes to `index.html` (`vercel.json`):

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
```

- Code-split routes with `React.lazy` and `Suspense` (the admin bundle must not load on the public site).

### 16.4 Config constants (single place)

```ts
// src/config/site.ts
export const SITE = {
  name: "Amani Kids Hub",
  tagline: "Baby to Kids Closet",
  address: "NSA Mall, Shop A13, Ntinda-Kiwatule Road, Kampala",
  phoneDisplay: "0750 786 685",
  phoneTel: "+256750786685",
  whatsapp: "256750786685",        // CONFIRM with client
  instagram: "https://www.instagram.com/amani_kids_hub",
  tiktok: "https://www.tiktok.com/@amani.kids.hub",
};
export const IMAGE_BASE_URL = "https://raw.githubusercontent.com/USER/REPO/main/images";
export const ADMIN_DEMO = { username: "admin", password: "amani-demo" };
export const DEMO = { speed: 1, showBadges: true };
```

### 16.5 Component contracts (key ones)

- `ProductCard({ product })`: image, name, age tag, price, heart, hover behavior. No data fetching inside.
- `AgeChip({ group, selected, onToggle })`: colored, foam style.
- `OrderTimeline({ order })`: derives the status from `createdAt` each second and renders the animated steps.
- `PublishDialog({ products, onDone })`: handles the progress simulation and calls `publish(ids)` from context.
- `StoreContext` exposes: `products`, `liveProducts`, `vaultProducts`, `publish(ids)`, `unpublish(ids)`, `updateProduct(id, patch)`, `cart`, `addToCart`, `removeFromCart`, `updateQty`, `wishlist`, `toggleWishlist`, `orders`, `placeOrder`, `signups`, `addSignup`, `resetDemo`.

### 16.6 Browser support

- Latest two versions of Chrome, Safari (iOS 15+), Firefox, Edge, Samsung Internet. Android Chrome on mid-range and low-end devices is the priority test target.

---

## 17. Accessibility

- Color contrast meets **WCAG AA** for all text (verify burgundy on blush, white on burgundy, white on blue and green, dark text on mustard).
- Every interactive element is reachable by keyboard with a **visible focus ring** (mustard 3px outline with offset).
- Semantic HTML: landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, proper heading order.
- All product images have **meaningful alt text** (for example "Burgundy fur vest set for babies") generated from the product name; decorative images use `alt=""`.
- Buttons are `<button>`, links are `<a>`. Icon-only buttons have `aria-label`.
- Modals, drawers, and sheets **trap focus**, close with Esc, and return focus to the trigger.
- Form fields have labels, error messages tied with `aria-describedby`, and do not rely on color alone.
- Toasts use `role="status"` / `aria-live="polite"`.
- The order timeline exposes its status as text (not just color).
- Respect `prefers-reduced-motion`.
- Touch targets at least 44x44 px.
- Respect the system's text-size settings (use `rem`).

---

## 18. Performance Budget

Target device: a mid-range Android phone on 4G in Kampala.

| Metric | Target |
|---|---|
| Largest Contentful Paint | under 2.5 s on 4G |
| Cumulative Layout Shift | under 0.05 |
| Total JS (gzipped, initial route) | under 200 KB |
| Hero image | under 150 KB |
| Product card image (400w) | under 40 KB |
| Product page main image (1000w) | under 150 KB |
| Lighthouse (mobile) | Performance 85+, Accessibility 95+, Best Practices 95+, SEO 90+ |

**Tactics**
- Route-level code splitting; the admin and checkout bundles load on demand.
- Dynamic import for confetti.
- Lazy-load all below-the-fold images; fixed aspect ratios; `fetchpriority="high"` only on the hero.
- Preload the primary font; limit font weights.
- Avoid large animation libraries beyond Framer Motion; no Lottie.
- Minimal third-party scripts (none in the preview).
- Use WebP and the 400w variants for grids.
- Test with Lighthouse and throttled "Slow 4G" in DevTools.

---

## 19. SEO and Social Sharing

- Unique `<title>` and meta description per page. Home: "Amani Kids Hub | Baby to Kids Closet in Kampala."
- Open Graph and Twitter card tags using the logo or a hero image (`og-image.jpg`, 1200x630).
- `lang="en"`, canonical URL, favicon (tent icon), `theme-color` set to burgundy.
- Add `robots` **`noindex`** meta for the preview deployment so the demo does not get indexed (remove at launch).
- Semantic markup and descriptive alt text help later SEO work.
- Add `LocalBusiness` JSON-LD (name, address, phone) at launch only, once the real details are confirmed.

---

## 20. Build Order

| Step | Work | Output |
|---|---|---|
| 1 | Project setup: Vite, TypeScript, Tailwind, Framer Motion, router; design tokens and fonts; `config/site.ts` with `IMAGE_BASE_URL` | Empty themed shell |
| 2 | Run `build-products.mjs`; edit `products.json`; choose the live set (about 20) | Real catalogue |
| 3 | Global layout: header, footer, mobile bottom bar, WhatsApp button | Navigable shell |
| 4 | Home: hero with animated wordmark, age chips, marquee, featured grid, categories | Home page |
| 5 | Shop with filters, sorting, URL state; product card with hover | Catalogue |
| 6 | Product page: gallery, size chips, quantity, add to cart, WhatsApp | Product page |
| 7 | Cart drawer and page; fly-to-cart animation | Cart |
| 8 | Wishlist | Wishlist |
| 9 | Checkout (simulated), payment simulation, success screen | Checkout |
| 10 | Order tracking timeline, orders list | Tracking |
| 11 | Coming Soon page, home teaser row, sign-up modal | Coming Soon |
| 12 | Admin: login, dashboard, vault, Publish flow, orders, sign-ups, reset | Admin demo |
| 13 | Gift bundles, About, Contact, 404, empty states | Remaining pages |
| 14 | Polish: micro-interaction pass, skeletons, error states, reduced-motion | Polish |
| 15 | Performance and accessibility pass; Lighthouse | Optimized |
| 16 | Deploy to Vercel; test on real phones; fix issues | Live preview link |

**Priority if time is short** (the pitch's wow moments): hero, shop by age, product cards and page, add to cart animation, checkout and tracking timeline, Coming Soon, admin Publish.

---

## 21. Testing Checklist

**Devices and browsers**
- [ ] Android Chrome (mid-range phone), iPhone Safari, desktop Chrome and Firefox.
- [ ] Widths: 360, 390, 414, 768, 1024, 1440.

**Core flows**
- [ ] Browse by age chip, filter by category, sort, and clear filters.
- [ ] Filter state persists in the URL and a copied link reproduces it.
- [ ] Open a product, switch images, zoom, select size, change quantity.
- [ ] Add to cart (animation plays), edit quantity, remove, refresh (cart persists).
- [ ] Heart a product, view the wishlist, refresh (persists).
- [ ] Complete checkout for **delivery** and for **pick up**.
- [ ] Tracking timeline advances on its own and is correct after a refresh.
- [ ] Orders list shows the new order with a live status.
- [ ] WhatsApp links open a chat with the prefilled text (product and cart variants).
- [ ] Coming Soon sign-up succeeds; duplicates are handled; it appears in admin.

**Admin**
- [ ] Demo login works and wrong credentials show an error.
- [ ] Publish moves a product from vault to live and it appears on the public site immediately.
- [ ] Unpublish reverses it.
- [ ] Bulk publish works.
- [ ] Orders tab shows orders; manual status override works.
- [ ] CSV export of sign-ups downloads a valid file.
- [ ] Reset demo restores the original split and clears orders and sign-ups.
- [ ] The public site picks up admin changes from another tab (storage event).

**Edge cases**
- [ ] `localStorage` unavailable (private mode): the site still works (state in memory).
- [ ] An image fails to load: fallback tile appears, no layout break.
- [ ] Empty states: cart, wishlist, orders, shop with no results.
- [ ] Unknown order id and 404 route.
- [ ] Very small screen (320px) has no horizontal scroll.
- [ ] Slow 4G throttle: the page is usable and images load progressively.

**Quality**
- [ ] Lighthouse mobile scores meet the targets in section 18.
- [ ] Keyboard-only navigation works across all main flows.
- [ ] Reduced-motion setting disables motion.
- [ ] Contrast checks pass.
- [ ] No console errors.

---

## 22. Deployment

1. Push the site code to a GitHub repo (separate from the images repo, or a monorepo with images in `/images`).
2. Connect the repo to **Vercel**; framework preset **Vite**; build command `npm run build`; output `dist`.
3. Add `vercel.json` for the SPA rewrite (section 16.3).
4. Set the `noindex` meta (section 19) for the preview.
5. Test on real phones using the Vercel preview URL.
6. Share the link with the middleman and client.
7. Before sharing, double-check every simulated surface is labeled "Demo."
8. Image hosting: begin with raw GitHub URLs; **switch to jsDelivr** (pin a tag) before the pitch if you expect more than a few viewers.

---

## 23. Acceptance Criteria

The preview is accepted when:

- [ ] It looks and feels like a premium kids boutique on both phone and desktop.
- [ ] The palette is derived from the real logo, and typography matches section 5.3.
- [ ] About 20 products appear publicly; vault products appear **only** in the admin.
- [ ] Publishing a vault product in the admin makes it appear on the public site **without a reload** (same browser).
- [ ] The full order flow works end to end; the tracking timeline advances on its own and survives a refresh.
- [ ] The Coming Soon sign-up works and appears in the admin; CSV export works.
- [ ] WhatsApp order links open a prefilled chat with the correct number.
- [ ] All simulated areas are labeled "Demo."
- [ ] Images are lazy-loaded and compressed; Lighthouse mobile targets are met.
- [ ] No console errors; keyboard navigation and contrast pass.
- [ ] A hosted link works on the client's own phone.

---

## 24. Open Items to Confirm

| # | Item | Owner | Default if unanswered |
|---|---|---|---|
| 1 | Correct phone and WhatsApp number (0750786685 vs 0750686685) | Client | Use 0750786685 |
| 2 | Original logo file (vector or high-res) for exact colors | Client / designer | Use colors estimated from photos |
| 3 | Real product names, prices, sizes, and ages | Client | Placeholder names and prices |
| 4 | Which products should be live vs vault | Developer / client | Developer picks the best 20 |
| 5 | Real delivery zones, fees, and ETAs | Client | Placeholder table (section 8.2) |
| 6 | Real payment methods (Mobile Money numbers, cash) | Client | Simulated |
| 7 | Opening hours | Client | Placeholder or omitted |
| 8 | Store story and About copy | Client | Short generic placeholder |
| 9 | Coming Soon teaser images and what they represent | Client | Use unused photos as teasers |
| 10 | Positioning: move upmarket or keep the current tone? | Client / designer | Premium feel, honest copy |
| 11 | Approval to use the shop sign photo on the About page | Client | Omit |
| 12 | Domain name | Client | None for the preview |
| 13 | Whether bundles ("gift sets") are something the store actually offers | Client | Show as examples with placeholder prices |
| 14 | Demo admin credentials | Developer | `admin` / `amani-demo` |

---

## 25. Phase 2: Going from Preview to Real Store

If the client approves, here is how the simulated pieces become real. This also helps the sales conversation (it shows a clear path and gives you a follow-on scope).

| Preview (simulated) | Real version | Options |
|---|---|---|
| Products in `products.json` | Database and admin CMS | Firebase (Firestore + Storage + Auth), Supabase, or Sanity |
| Admin Publish (localStorage) | Real image upload and product CRUD | Firebase Storage or Cloudinary |
| Admin login | Real authentication | Firebase Auth |
| Orders in `localStorage` | Orders in the database; notifications to the owner | Firestore plus WhatsApp or email notification |
| Mobile Money simulation | Real payments | Flutterwave, Pesapal, or DPO (verify availability and fees) |
| Delivery simulation | Real status updates by the owner; optional rider integration | Admin updates status; later a courier API |
| Coming Soon sign-ups in `localStorage` | Stored sign-ups with export or email list | Firestore plus an email tool |
| Image hosting via GitHub | Proper CDN and automatic resizing | Cloudinary, Cloudflare R2, or Bunny.net |
| `noindex` preview | Indexed site with LocalBusiness schema | SEO setup and Google Business profile |

Suggested Phase 2 scope: **Catalogue and admin first** (the owner can add products), then **orders via WhatsApp or the database**, then **payments** once volume justifies it.

---

## 26. Master Prompt for the Coding Agent

Copy this into the coding agent as the first message (and attach this whole document):

```
You are building "Amani Kids Hub", a preview e-commerce website for a baby and kids
clothing store in Kampala, Uganda. Read the attached project document in full and treat
it as the source of truth.

Key rules:
1. Stack: React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion + React Router.
   No backend, no database. All data lives in the front end.
2. Everything beyond the product images is SIMULATED (delivery, payments, orders,
   admin). Persist state in localStorage (namespaced "akh_"). Label simulated areas
   discreetly with "Demo".
3. Design: "Soft Luxury, Playful Touches". Use the palette and design tokens in section 5,
   Fraunces for headings, Nunito for body, Fredoka for playful accents only. Use light
   skeuomorphism (foam buttons, puffy age chips, 3D hero wordmark) only where specified.
   Keep everything else flat and clean. Large rounded corners, pastel blobs behind products.
4. Images are served from a public GitHub repo. Build URLs from one constant
   (IMAGE_BASE_URL) so the host can be swapped later. Product data stores relative paths.
5. About 20 products are "live" on the public site; the rest are "vault" (admin only).
   The admin "Publish" button flips a product to live with a simulated upload animation,
   and the public site updates immediately (shared context + localStorage + storage event).
6. Build the Coming Soon feature with blurred teaser cards and a sign-up modal; sign-ups
   are stored locally and shown in the admin.
7. Simulated order tracking derives its status from elapsed time since createdAt (so it is
   correct after refresh) as described in section 8.3.
8. Performance and accessibility matter: mobile first, lazy images, route-level code
   splitting, reduced-motion support, WCAG AA contrast, 44px touch targets.
9. Follow the build order in section 20. After each step, run the app and verify it works
   before moving on. Commit after each step with a clear message.
10. Do not invent business claims. Use clearly marked placeholders for prices, delivery
    fees, and copy as described in section 24.

Start with step 1 (project setup, tokens, fonts, config) and show me the file structure
before continuing.
```

---

*End of document.*
