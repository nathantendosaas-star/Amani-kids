# Amani Kids Hub — Storefront Preview

**Baby to Kids Closet** · NSA Mall, Shop No. A13, Ntinda-Kiwatule Road, Kampala, Uganda.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Inserting Real Product & Campaign Photos

The storefront uses a centralized `ProductImage` placeholder system (`src/components/ui/ProductImage.tsx`) so all aspect ratios (`4:5`, `4:3`, `16:9`) stay locked without layout shifts or broken requests while photography is being prepared.

To connect your real WebP/JPG product photos later without rebuilding any UI:

1. Host your `/images/products/...` and `/images/coming-soon/...` folders on a CDN or place them inside `public/images/`.
2. Update `IMAGE_BASE_URL` in `src/config/site.ts` (for example `"/images"` or `"https://cdn.jsdelivr.net/gh/USER/REPO@main/images"`).
3. Update or confirm the relative paths in `src/data/products.ts` (`imageSlots[i].path`) and `src/data/comingSoon.ts` (`imagePath`).
4. Replace placeholder demo prices, descriptions, opening hours, and delivery fees in `src/data/products.ts`, `src/data/zones.ts`, and `src/config/site.ts` with confirmed store values.

## Demo Features

- **Shopping Flow**: Category browsing (`/category/:slug`), multi-filter discovery (`/shop`), product detail gallery (`/product/:id`), slide-out cart drawer, wishlist, and WhatsApp order links (`0750 786 685`).
- **Simulated Checkout & Tracking**: Prototype checkout (`/checkout`) with Kampala delivery zones and elapsed-time order tracking (`/track/:orderId`).
- **Store Admin Demo**: Visit `/admin` (`admin` / `amani-demo`) to publish vault items to the live storefront, manage simulated orders, or export Coming Soon sign-ups to CSV.
