import { AgeGroupId, CategorySlug } from "../types/store";

export interface AgeGroupMeta {
  id: AgeGroupId;
  label: string;
  shortLabel: string;
  color: string;
  tint: string;
  textColor: string;
  description: string;
}

export const AGE_GROUPS: AgeGroupMeta[] = [
  {
    id: "0-3m",
    label: "0–3 Months",
    shortLabel: "0–3m",
    color: "var(--mustard)",
    tint: "var(--mustard-tint)",
    textColor: "var(--ink)",
    description: "Gentle newborn essentials & hospital-bag pieces",
  },
  {
    id: "3-6m",
    label: "3–6 Months",
    shortLabel: "3–6m",
    color: "var(--blue)",
    tint: "var(--blue-tint)",
    textColor: "#FFFFFF",
    description: "Soft rompers, overalls & cozy everyday sets",
  },
  {
    id: "6-12m",
    label: "6–12 Months",
    shortLabel: "6–12m",
    color: "var(--green)",
    tint: "var(--green-tint)",
    textColor: "#FFFFFF",
    description: "Easy-move crawlers, knitwear & warm layers",
  },
  {
    id: "1-2y",
    label: "1–2 Years",
    shortLabel: "1–2y",
    color: "var(--red)",
    tint: "var(--red-tint)",
    textColor: "#FFFFFF",
    description: "Play-ready toddler outfits, sweaters & coats",
  },
  {
    id: "2-3y+",
    label: "2–14 Years",
    shortLabel: "2y+",
    color: "var(--pink)",
    tint: "var(--pink-tint)",
    textColor: "#FFFFFF",
    description: "Growing kids closet, occasion dresses & backpacks",
  },
];

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  bannerSlotLabel: string;
  accentTint: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "sets",
    name: "Outfits & Sets",
    shortName: "Sets",
    description:
      "Coordinated two-piece and three-piece outfits for babies and growing kids — easy to dress, soft on skin.",
    bannerSlotLabel: "Category Banner · Outfits & Sets (16:9)",
    accentTint: "var(--burgundy-tint)",
  },
  {
    slug: "rompers",
    name: "Baby Rompers",
    shortName: "Rompers",
    description:
      "One-piece ribbed, striped, and breathable cotton rompers designed for 0 to 24 months.",
    bannerSlotLabel: "Category Banner · Baby Rompers (16:9)",
    accentTint: "var(--mustard-tint)",
  },
  {
    slug: "sweaters",
    name: "Sweaters & Cardigans",
    shortName: "Sweaters",
    description:
      "Warm knit two-piece sweater sets, cardigans, and cozy fur-lined outerwear for cool Kampala mornings.",
    bannerSlotLabel: "Category Banner · Sweaters & Cardigans (16:9)",
    accentTint: "var(--blue-tint)",
  },
  {
    slug: "dresses",
    name: "Dresses & Girls",
    shortName: "Dresses",
    description:
      "Celebration satin dresses, pinafores, and everyday girls' outfits ranging from toddlers up to 14 years.",
    bannerSlotLabel: "Category Banner · Dresses & Girls (16:9)",
    accentTint: "var(--pink-tint)",
  },
  {
    slug: "overalls",
    name: "Overalls & Dungarees",
    shortName: "Overalls",
    description:
      "Durable, comfortable overalls and bib sets tailored for babies aged 3 to 18 months.",
    bannerSlotLabel: "Category Banner · Overalls (16:9)",
    accentTint: "var(--green-tint)",
  },
  {
    slug: "blankets",
    name: "Baby Blankets",
    shortName: "Blankets",
    description:
      "Heavy, plush, cloud-soft baby blankets crafted for nursery naps, stroller outings, and thoughtful gifting.",
    bannerSlotLabel: "Category Banner · Baby Blankets (16:9)",
    accentTint: "var(--mustard-tint)",
  },
  {
    slug: "bags",
    name: "Backpacks & Bags",
    shortName: "Bags",
    description:
      "Lightweight toddler backpacks and practical baby outing bags made for daycare, travel, and playdates.",
    bannerSlotLabel: "Category Banner · Backpacks & Bags (16:9)",
    accentTint: "var(--blue-tint)",
  },
];

export function getAgeGroupMeta(id: AgeGroupId): AgeGroupMeta {
  return AGE_GROUPS.find((a) => a.id === id) ?? AGE_GROUPS[0];
}

export function getCategoryMeta(slug: CategorySlug): CategoryMeta {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}
