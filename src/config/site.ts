export const SITE = {
  name: "Amani Kids Hub",
  tagline: "Baby to Kids Closet",
  address: "NSA Mall, Shop No. A13, along Ntinda-Kiwatule Road, Kampala, Uganda",
  shortAddress: "NSA Mall, Shop A13, Ntinda-Kiwatule Rd",
  city: "Kampala, Uganda",
  phoneDisplay: "0750 786 685",
  phoneTel: "+256750786685",
  whatsapp: "256750786685",
  instagram: "https://www.instagram.com/amani_kids_hub",
  instagramHandle: "@amani_kids_hub",
  tiktok: "https://www.tiktok.com/@amani.kids.hub",
  tiktokHandle: "@amani.kids.hub",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=NSA+Mall+Ntinda+Kiwatule+Road+Kampala+Uganda",
  hoursNote: "Store hours placeholder — confirm opening hours with Amani Kids Hub",
  storefrontSignagePhoto:
    "https://cdn.jsdelivr.net/gh/nathantendosaas-star/Amani-kids@main/public/assets/aistudio/SaveClip.App_465194178_475843898838601_4265414768355418914_n_457f50ab.jpg",
} as const;

/**
 * Single image host configuration.
 * Keep empty until real product photos are uploaded to /public/images or a CDN
 * (e.g. "https://cdn.jsdelivr.net/gh/USER/REPO@main/images").
 */
export const IMAGE_BASE_URL: string = "https://cdn.jsdelivr.net/gh/nathantendosaas-star/Amani-kids@main/images";

export function resolveImageUrl(relativePath?: string): string | null {
  if (!relativePath) return null;
  if (
    relativePath.startsWith("http://") ||
    relativePath.startsWith("https://") ||
    relativePath.startsWith("/assets/")
  ) {
    return relativePath;
  }
  if (!IMAGE_BASE_URL) {
    return null;
  }
  const cleanBase = IMAGE_BASE_URL.replace(/\/+$/, "");
  const cleanPath = relativePath.replace(/^\/+/, "");
  return `${cleanBase}/${cleanPath}`;
}

export const ADMIN_DEMO = {
  username: "admin",
  password: "amani-demo",
} as const;

export const ORDER_TIMING = {
  placedAtSec: 0,
  packedAtSec: 10,
  outOrReadyAtSec: 25,
  deliveredAtSec: 50,
} as const;
