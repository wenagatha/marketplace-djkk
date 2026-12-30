export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  location: string;
  category: string;
  type: 'item' | 'property';
  condition?: 'Baru' | 'Bekas';
  image: string;
  sellerName: string;
  sellerType: 'Perorangan' | 'Perusahaan';
  aiActive: boolean;
  // Khusus properti
  propertyDetails?: {
    transaction: 'Dijual' | 'Disewakan';
    propertyType: 'Rumah' | 'Apartemen' | 'Tanah' | 'Ruko' | 'Kos';
    landArea?: number;
    buildingArea?: number;
    bedrooms?: number;
    bathrooms?: number;
    certificate?: 'SHM' | 'HGB' | 'Lainnya';
    rentPeriod?: 'Bulanan' | 'Tahunan';
  };
}

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Elektronik & Gadget', slug: 'elektronik', icon: '📱' },
  { id: '2', name: 'Komputer & Aksesori', slug: 'komputer', icon: '💻' },
  { id: '3', name: 'Kendaraan & Onderdil', slug: 'kendaraan', icon: '🚗' },
  { id: '4', name: 'Rumah Tangga', slug: 'rumah-tangga', icon: '🛋️' },
  { id: '5', name: 'Fashion', slug: 'fashion', icon: '👕' },
  { id: '6', name: 'Hobi & Olahraga', slug: 'hobi', icon: '⚽' },
  { id: '7', name: 'Buku & Alat Tulis', slug: 'buku', icon: '📚' },
  { id: '8', name: 'Bayi & Anak', slug: 'bayi-anak', icon: '🧸' },
  { id: '9', name: 'Properti', slug: 'properti', icon: '🏠' },
  { id: '10', name: 'Lainnya', slug: 'lainnya', icon: '📦' },
];

export const LOCATIONS = [
  'Semua Lokasi',
  'Jakarta Pusat',
  'Jakarta Selatan',
  'Jakarta Barat',
  'Bandung',
  'Surabaya',
  'Yogyakarta',
  'Tangerang',
];

export const LISTINGS: Listing[] = [
  {
    id: 'lst-1',
    title: 'iPhone 15 Pro 256GB Natural Titanium Resmi iBox',
    price: 15800000,
    location: 'Jakarta Selatan',
    category: 'elektronik',
    type: 'item',
    condition: 'Bekas',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
    sellerName: 'TechStore JKT',
    sellerType: 'Perusahaan',
    aiActive: true,
  },
  {
    id: 'lst-2',
    title: 'Apartemen 2BR Full Furnished Dekat Sudirman',
    price: 9500000,
    location: 'Jakarta Pusat',
    category: 'properti',
    type: 'property',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Metro Properti',
    sellerType: 'Perusahaan',
    aiActive: true,
    propertyDetails: {
      transaction: 'Disewakan',
      propertyType: 'Apartemen',
      buildingArea: 54,
      bedrooms: 2,
      bathrooms: 1,
      certificate: 'SHM',
      rentPeriod: 'Bulanan',
    },
  },
  {
    id: 'lst-3',
    title: 'Rumah Minimalis 2 Lantai Siap Huni SHM',
    price: 1450000000,
    location: 'Tangerang',
    category: 'properti',
    type: 'property',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a3bc1c?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Budi Santoso',
    sellerType: 'Perorangan',
    aiActive: true,
    propertyDetails: {
      transaction: 'Dijual',
      propertyType: 'Rumah',
      landArea: 90,
      buildingArea: 110,
      bedrooms: 3,
      bathrooms: 2,
      certificate: 'SHM',
    },
  },
  {
    id: 'lst-4',
    title: 'MacBook Air M2 13 Inch 8/256GB Garansi Aktif',
    price: 13200000,
    location: 'Bandung',
    category: 'komputer',
    type: 'item',
    condition: 'Baru',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Raka Gadget',
    sellerType: 'Perorangan',
    aiActive: true,
  },
  {
    id: 'lst-5',
    title: 'Tanah Kavling Strategis Cocok Untuk Ruko',
    price: 850000000,
    location: 'Yogyakarta',
    category: 'properti',
    type: 'property',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Tanah Nusantara',
    sellerType: 'Perusahaan',
    aiActive: false,
    propertyDetails: {
      transaction: 'Dijual',
      propertyType: 'Tanah',
      landArea: 200,
      certificate: 'SHM',
    },
  },
  {
    id: 'lst-6',
    title: 'Sofa L Minimalis Kain Linen Abu-Abu',
    price: 3400000,
    location: 'Surabaya',
    category: 'rumah-tangga',
    type: 'item',
    condition: 'Bekas',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Rumah Nyaman ID',
    sellerType: 'Perorangan',
    aiActive: true,
  },
];

export const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);