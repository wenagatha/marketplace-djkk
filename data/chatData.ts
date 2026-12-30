export type MessageSender = "buyer" | "ai" | "seller" | "system";

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  time: string;
}

export interface ChatConversation {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  listingPricePeriod?: string;
  listingImage: string;
  listingLocation: string;
  listingSpecs?: string;
  sellerId: string;
  sellerName: string;
  sellerType: "Perorangan" | "Perusahaan";
  lastMessage: string;
  lastTime: string;
  unreadCount: number;
  aiActive: boolean;
  messages: ChatMessage[];
}

export const INITIAL_CONVERSATIONS: ChatConversation[] = [
  {
    id: "conv-1",
    listingId: "2",
    listingTitle: "Apartemen 2BR Full Furnished Dekat Sudirman",
    listingPrice: 9500000,
    listingPricePeriod: "bln",
    listingImage:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    listingLocation: "Jakarta Pusat",
    listingSpecs: "LB 54m² · 2 KT · 1 KM",
    sellerId: "seller-metro",
    sellerName: "Metro Properti",
    sellerType: "Perusahaan",
    lastMessage: "Halo! Berdasarkan data iklan...",
    lastTime: "10:42",
    unreadCount: 0,
    aiActive: true,
    messages: [
      {
        id: "m1",
        sender: "buyer",
        text: "Halo, apartemen ini sudah termasuk listrik dan air?",
        time: "10:40",
      },
      {
        id: "m2",
        sender: "ai",
        text: "Halo! Berdasarkan data iklan, harga sewa Rp 9.500.000/bulan belum termasuk listrik dan air. Unit full furnished dengan 2 KT dan 1 KM.",
        time: "10:41",
      },
      {
        id: "m3",
        sender: "buyer",
        text: "Bisa nego jadi 8,5 juta/bulan?",
        time: "10:42",
      },
      {
        id: "m4",
        sender: "system",
        text: "Admin AI meneruskan negosiasi ke penjual. Menunggu balasan Metro Properti.",
        time: "10:42",
      },
    ],
  },
  {
    id: "conv-2",
    listingId: "1",
    listingTitle: "iPhone 15 Pro 256GB Natural Titanium Resmi iBox",
    listingPrice: 15800000,
    listingImage:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    listingLocation: "Jakarta Selatan",
    sellerId: "seller-techstore",
    sellerName: "TechStore JKT",
    sellerType: "Perusahaan",
    lastMessage: "Barang ready kak, silakan diorder",
    lastTime: "Kemarin",
    unreadCount: 1,
    aiActive: false,
    messages: [
      {
        id: "m2-1",
        sender: "buyer",
        text: "Halo, baterai health berapa persen ya?",
        time: "Kemarin",
      },
      {
        id: "m2-2",
        sender: "seller",
        text: "Barang ready kak, battery health 94% mulus lengkap dus.",
        time: "Kemarin",
      },
    ],
  },
  {
    id: "conv-3",
    listingId: "3",
    listingTitle: "MacBook Air M2 13 Inch 8/256GB Garansi Aktif",
    listingPrice: 13200000,
    listingImage:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    listingLocation: "Bandung",
    sellerId: "seller-gadgetbdg",
    sellerName: "GadgetBandung",
    sellerType: "Perorangan",
    lastMessage: "Baik, terima kasih infonya",
    lastTime: "25 Des",
    unreadCount: 0,
    aiActive: true,
    messages: [
      {
        id: "m3-1",
        sender: "buyer",
        text: "Bisa COD area Dago?",
        time: "25 Des",
      },
      {
        id: "m3-2",
        sender: "ai",
        text: "Untuk COD area Bandung, saya teruskan ke penjual agar bisa disepakati titik temunya ya.",
        time: "25 Des",
      },
      {
        id: "m3-3",
        sender: "buyer",
        text: "Baik, terima kasih infonya",
        time: "25 Des",
      },
    ],
  },
];