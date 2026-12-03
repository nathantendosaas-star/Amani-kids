export type AgeGroupId = "0-3m" | "3-6m" | "6-12m" | "1-2y" | "2-3y+";

export type CategorySlug =
  | "sets"
  | "rompers"
  | "sweaters"
  | "dresses"
  | "overalls"
  | "blankets"
  | "bags";

export type GenderFilter = "boys" | "girls" | "unisex";

export type ProductStatus = "live" | "vault";

export type StockStatus = "in_stock" | "low_stock";

export interface ImageSlot {
  path: string;
  label: string;
  fit?: "cover" | "contain";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  gender: GenderFilter;
  ageGroups: AgeGroupId[];
  availableSizes: string[];
  colors: string[];
  price: number; // Placeholder UGX value
  originalPrice?: number;
  imageSlots: ImageSlot[];
  description: string;
  careNote: string;
  stockStatus: StockStatus;
  featured: boolean;
  newArrival: boolean;
  status: ProductStatus;
  publishedAt: number | null;
  tags: string[];
  badge?: "New" | "Gift Ready" | "Few Left";
  isDemoData: true;
}

export interface CartItem {
  key: string; // productId::size::color
  productId: string;
  name: string;
  slug: string;
  size: string;
  color: string;
  qty: number;
  unitPrice: number;
  imagePath?: string;
  ageGroup?: AgeGroupId;
}

export interface DeliveryZone {
  id: string;
  name: string;
  fee: number | null;
  eta: string;
  isPlaceholder: true;
}

export type OrderMethod = "delivery" | "pickup";

export type PaymentMethod = "mobile_money" | "pay_on_delivery";

export type OrderStatus =
  | "placed"
  | "packed"
  | "out_for_delivery"
  | "delivered"
  | "ready_for_pickup";

export interface Order {
  id: string;
  createdAt: number;
  customer: {
    name: string;
    phone: string;
    email?: string;
    notes?: string;
  };
  method: OrderMethod;
  zoneId?: string;
  zoneName?: string;
  address?: string;
  landmark?: string;
  payment: PaymentMethod;
  momoPhone?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  manualStatus?: OrderStatus;
  simulated: true;
}

export interface ComingSoonTeaser {
  id: string;
  title: string;
  blurb: string;
  slotLabel: string;
  imagePath: string;
  ageGroups: AgeGroupId[];
  eta: string;
}

export interface ComingSoonSignup {
  id: string;
  createdAt: number;
  name: string;
  contact: string;
  interests: AgeGroupId[];
  teaserId: string;
  teaserTitle: string;
}

export interface GiftBundle {
  id: string;
  title: string;
  subtitle: string;
  ageGroup: AgeGroupId;
  productIds: string[];
  bundlePrice: number; // Placeholder UGX
  slotLabel: string;
  isPlaceholder: true;
}
