export type ListingCategory = "barang" | "properti";

export interface FavoriteCollection {
  id: string;
  name: string;
  createdAt: string;
}

export interface FavoriteListing {
  id: string;
  title: string;
  price: number;
  pricePeriod?: "bulanan" | "tahunan";
  location: string;
  imageUrl: string;
  category: ListingCategory;
  badgeText: string;
  badgeColor: "dark" | "blue" | "purple";
  hasAdminAI: boolean;
  sellerName: string;
  sellerType: "Perorangan" | "Perusahaan";
  propertySpecs?: string;
  collectionIds: string[];
  savedAt: string;
}

export const INITIAL_COLLECTIONS: FavoriteCollection[] = [
  { id: "col-properti", name: "Cari Rumah & Kos", createdAt: "2026-12-20" },
  { id: "col-gadget", name: "Upgrade Gadget", createdAt: "2026-12-22" },
];

export const INITIAL_FAVORITES: FavoriteListing[] = [
  {
    id: "1",
    title: "iPhone 15 Pro 256GB Natural Titanium Resmi iBox",
    price: 15800000,
    location: "Jakarta Selatan",
    imageUrl:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    category: "barang",
    badgeText: "Bekas",
    badgeColor: "dark",
    hasAdminAI: true,
    sellerName: "TechStore JKT",
    sellerType: "Perusahaan",
    collectionIds: ["col-gadget"],
    savedAt: "2026-12-28T10:00:00Z",
  },
  {
    id: "2",
    title: "Apartemen 2BR Full Furnished Dekat Sudirman",
    price: 9500000,
    pricePeriod: "bulanan",
    location: "Jakarta Pusat",
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    category: "properti",
    badgeText: "Disewakan · Apartemen",
    badgeColor: "blue",
    hasAdminAI: true,
    sellerName: "Metro Properti",
    sellerType: "Perusahaan",
    propertySpecs: "LB 54m² · 2 KT · 1 KM",
    collectionIds: ["col-properti"],
    savedAt: "2026-12-27T14:30:00Z",
  },
  {
    id: "3",
    title: "MacBook Air M2 13 Inch 8/256GB Garansi Aktif",
    price: 13200000,
    location: "Bandung",
    imageUrl:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    category: "barang",
    badgeText: "Baru",
    badgeColor: "purple",
    hasAdminAI: true,
    sellerName: "GadgetBandung",
    sellerType: "Perorangan",
    collectionIds: ["col-gadget"],
    savedAt: "2026-12-26T09:15:00Z",
  },
];