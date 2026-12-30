'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import SearchBar from '@/components/search/SearchBar';
import FilterSidebar from '@/components/search/FilterSidebar';
import CompactListingCard from '@/components/search/CompactListingCard';
import { CATEGORIES, LISTINGS, type Listing } from '@/data/mockData';

const SUB_CATEGORIES: Record<string, string[]> = {
  elektronik: [
    'Smartphone & HP',
    'Laptop & Komputer',
    'Audio & Sound',
    'Kamera & Aksesori',
    'Smartwatch & Wearables',
    'Aksesori Gadget',
  ],
  komputer: ['Laptop', 'PC Rakitan', 'Monitor', 'Keyboard & Mouse', 'Komponen PC'],
  kendaraan: ['Mobil', 'Motor', 'Suku Cadang', 'Aksesori Kendaraan'],
  'rumah-tangga': ['Sofa & Kursi', 'Meja & Lemari', 'Elektronik Rumah', 'Dekorasi'],
  properti: ['Rumah', 'Apartemen', 'Tanah', 'Ruko', 'Kos'],
};

const ALL_MOCK_ITEMS: Listing[] = [
  ...LISTINGS,
  ...LISTINGS.map((item, idx) => ({
    ...item,
    id: `${item.id}-extra-${idx}`,
    title: `${item.title} (${idx % 2 === 0 ? 'Siap Kirim' : 'Promo'})`,
  })),
  ...LISTINGS.map((item, idx) => ({
    ...item,
    id: `${item.id}-more-${idx}`,
  })),
];

function SearchCategoryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'elektronik');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || 'Semua Lokasi');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [conditions, setConditions] = useState<string[]>([]);
  const [selectedSubCats, setSelectedSubCats] = useState<string[]>([]);
  const [sellerTypes, setSellerTypes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [propertyTransaction, setPropertyTransaction] = useState('');
  const [certificate, setCertificate] = useState('');
  const [showMoreCount, setShowMoreCount] = useState(6);

  const isProperty = selectedCategory === 'properti';
  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);
  const subCategories = SUB_CATEGORIES[selectedCategory] || [];

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleReset = () => {
    setConditions([]);
    setSelectedSubCats([]);
    setSellerTypes([]);
    setMinPrice('');
    setMaxPrice('');
    setPropertyTransaction('');
    setCertificate('');
    setSelectedLocation('Semua Lokasi');
    setSearchQuery('');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedLocation !== 'Semua Lokasi') params.set('location', selectedLocation);
    if (searchQuery) params.set('q', searchQuery);
    router.push(`/search?${params.toString()}`);
  };

  const filteredListings = useMemo(() => {
    return ALL_MOCK_ITEMS.filter((item) => {
      if (selectedCategory && item.category !== selectedCategory) return false;
      if (selectedLocation !== 'Semua Lokasi' && !item.location.toLowerCase().includes(selectedLocation.toLowerCase())) return false;
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (!isProperty && conditions.length > 0 && item.condition && !conditions.includes(item.condition)) return false;
      if (sellerTypes.length > 0 && !sellerTypes.includes(item.sellerType)) return false;
      if (minPrice && item.price < Number(minPrice)) return false;
      if (maxPrice && item.price > Number(maxPrice)) return false;
      if (isProperty && propertyTransaction && item.propertyDetails?.transaction !== propertyTransaction) return false;
      if (isProperty && certificate && item.propertyDetails?.certificate !== certificate) return false;
      return true;
    });
  }, [selectedCategory, selectedLocation, searchQuery, conditions, sellerTypes, minPrice, maxPrice, isProperty, propertyTransaction, certificate]);

  const displayItems = filteredListings.length > 0 ? filteredListings : ALL_MOCK_ITEMS;
  const topGridItems = displayItems.slice(0, 15);
  const bottomGridItems = displayItems.slice(0, showMoreCount);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
        <nav className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="font-medium text-blue-600 hover:underline">Beranda</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Kategori</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-slate-800">{activeCategoryObj?.name || 'Semua Kategori'}</span>
        </nav>

        <SearchBar
          selectedCategory={selectedCategory}
          selectedLocation={selectedLocation}
          searchQuery={searchQuery}
          placeholder={`Cari di ${activeCategoryObj?.name || 'kategori ini'}...`}
          onCategoryChange={(val) => {
            setSelectedCategory(val);
            setSelectedSubCats([]);
            setConditions([]);
          }}
          onLocationChange={setSelectedLocation}
          onQueryChange={setSearchQuery}
          onSubmit={handleSearchSubmit}
        />

        <p className="mb-4 text-xs text-slate-500">
          Menampilkan <strong className="text-slate-800">{filteredListings.length}</strong> iklan di{' '}
          <strong className="text-slate-800">{activeCategoryObj?.name || 'Semua Kategori'}</strong>
        </p>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <FilterSidebar
            isProperty={isProperty}
            subCategories={subCategories}
            conditions={conditions}
            selectedSubCats={selectedSubCats}
            sellerTypes={sellerTypes}
            minPrice={minPrice}
            maxPrice={maxPrice}
            selectedLocation={selectedLocation}
            propertyTransaction={propertyTransaction}
            certificate={certificate}
            onToggleCondition={(val) => toggleItem(conditions, val, setConditions)}
            onToggleSubCat={(val) => toggleItem(selectedSubCats, val, setSelectedSubCats)}
            onToggleSellerType={(val) => toggleItem(sellerTypes, val, setSellerTypes)}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            onLocationChange={setSelectedLocation}
            onPropertyTransactionChange={setPropertyTransaction}
            onCertificateChange={setCertificate}
            onReset={handleReset}
          />

          <section className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {topGridItems.map((listing) => (
              <CompactListingCard key={listing.id} listing={listing} />
            ))}
          </section>
        </div>

        <section className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {bottomGridItems.map((listing, index) => (
            <CompactListingCard key={`${listing.id}-bottom-${index}`} listing={listing} />
          ))}
        </section>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowMoreCount((prev) => prev + 6)}
            className="rounded-xl border border-blue-200 bg-white px-8 py-2.5 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-600 hover:text-white"
          >
            Lihat Lebih Banyak
          </button>
        </div>
      </main>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Memuat hasil pencarian...</div>}>
      <SearchCategoryContent />
    </Suspense>
  );
}