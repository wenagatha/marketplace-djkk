export type SellerListingStatus = "active" | "review" | "sold";
export type SellerListingCategory = "barang" | "properti";

export interface SellerListing {
  id: string;
  title: string;
  price: number;
  pricePeriod?: string;
  imageUrl: string;
  category: SellerListingCategory;
  status: SellerListingStatus;
  views: number;
  chats: number;
  aiEnabled: boolean;
  warningKeyword?: string;
  createdAt: string;
}

export const SELLER_PROFILE = {
  name: "Budi Santoso",
  type: "Perorangan" as const,
  avatarUrl: "",
};

export const INITIAL_SELLER_LISTINGS: SellerListing[] = [
  {
    id: "2",
    title: "Apartemen 2BR Full Furnished Dekat Sudirman",
    price: 9500000,
    pricePeriod: "bln",
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    category: "properti",
    status: "active",
    views: 142,
    chats: 5,
    aiEnabled: true,
    createdAt: "2026-12-28T10:00:00Z",
  },
  {
    id: "1",
    title: "iPhone 15 Pro 256GB Natural Titanium",
    price: 15800000,
    imageUrl:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    category: "barang",
    status: "active",
    views: 89,
    chats: 2,
    aiEnabled: true,
    createdAt: "2026-12-27T09:00:00Z",
  },
  {
    id: "4",
    title: "Jam Tangan Mewah Replika Grade A",
    price: 850000,
    imageUrl:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
    category: "barang",
    status: "review",
    views: 0,
    chats: 0,
    aiEnabled: false,
    warningKeyword: "Replika",
    createdAt: "2026-12-26T15:00:00Z",
  },
  {
    id: "3",
    title: "MacBook Air M2 13 Inch 8/256GB",
    price: 13200000,
    imageUrl:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    category: "barang",
    status: "sold",
    views: 210,
    chats: 8,
    aiEnabled: false,
    createdAt: "2026-12-20T11:30:00Z",
  },
];