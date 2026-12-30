"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, Heart, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import {
  AddCollectionCard,
  CollectionCard,
} from "@/components/favorites/CollectionCard";
import { FavoriteListingCard } from "@/components/favorites/FavoriteListingCard";
import { CreateCollectionModal } from "@/components/favorites/CreateCollectionModal";
import {
  FavoriteCollection,
  FavoriteListing,
  INITIAL_COLLECTIONS,
  INITIAL_FAVORITES,
  ListingCategory,
} from "@/data/favoritesData";
import { LISTINGS } from "@/data/mockData";

type CategoryFilter = "all" | ListingCategory;
type SortOption = "newest" | "price_asc" | "price_desc";
const FAVORITES_STORAGE_KEY = "djki-favorite-listings";

export default function FavoritesPage() {
  const [collections, setCollections] =
    useState<FavoriteCollection[]>(INITIAL_COLLECTIONS);
  const [favorites, setFavorites] =
    useState<FavoriteListing[]>(INITIAL_FAVORITES);

  const [selectedCollectionId, setSelectedCollectionId] =
    useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const storedIds = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]"
    ) as string[];

    setFavorites((current) => {
      const savedListings: FavoriteListing[] = LISTINGS.filter(
        (item) => storedIds.includes(item.id)
      )
        .filter((item) => !current.some((favorite) => favorite.id === item.id))
        .map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          location: item.location,
          imageUrl: item.image,
          category: item.type === "property" ? "properti" : "barang",
          badgeText: item.propertyDetails
            ? `${item.propertyDetails.transaction} · ${item.propertyDetails.propertyType}`
            : item.condition ?? "Iklan",
          badgeColor: item.propertyDetails ? "blue" : "dark",
          hasAdminAI: item.aiActive,
          sellerName: item.sellerName,
          sellerType: item.sellerType,
          propertySpecs: item.propertyDetails
            ? [
                item.propertyDetails.buildingArea
                  ? `LB ${item.propertyDetails.buildingArea}m²`
                  : null,
                item.propertyDetails.bedrooms
                  ? `${item.propertyDetails.bedrooms} KT`
                  : null,
                item.propertyDetails.bathrooms
                  ? `${item.propertyDetails.bathrooms} KM`
                  : null,
              ]
                .filter(Boolean)
                .join(" · ")
            : undefined,
          collectionIds: [],
          savedAt: new Date().toISOString(),
        }));

      return [...current, ...savedListings];
    });
  }, []);

  const barangCount = favorites.filter((i) => i.category === "barang").length;
  const propertiCount = favorites.filter((i) => i.category === "properti").length;

  const filteredListings = useMemo(() => {
    const list = favorites.filter((item) => {
      const matchCollection =
        selectedCollectionId === "all" ||
        item.collectionIds.includes(selectedCollectionId);
      const matchCategory =
        categoryFilter === "all" || item.category === categoryFilter;
      return matchCollection && matchCategory;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime();
    });
  }, [favorites, selectedCollectionId, categoryFilter, sortBy]);

  const handleRemoveFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
    const storedIds = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]"
    ) as string[];
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(storedIds.filter((storedId) => storedId !== id))
    );
  };

  const handleCreateCollection = (name: string) => {
    const newCollection: FavoriteCollection = {
      id: `col-${Date.now()}`,
      name,
      createdAt: new Date().toISOString(),
    };
    setCollections((prev) => [...prev, newCollection]);
  };

  const activeCollectionName =
    selectedCollectionId === "all"
      ? "Semua Item Tersimpan"
      : collections.find((c) => c.id === selectedCollectionId)?.name ??
        "Item Tersimpan";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Beranda
          </Link>
          <span className="mx-1">/</span>
          <span className="font-medium text-slate-700">Favorit</span>
        </nav>

        {/* Header & Kontrol */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Favorit Saya
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {favorites.length} iklan tersimpan
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
              {(
                [
                  { key: "all", label: `Semua (${favorites.length})` },
                  { key: "barang", label: `Barang (${barangCount})` },
                  { key: "properti", label: `Properti (${propertiCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    categoryFilter === tab.key
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-600 bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50"
            >
              <Plus className="h-4 w-4" />
              Buat Koleksi
            </button>

            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs font-medium text-slate-700 outline-none focus:border-blue-600"
              >
                <option value="newest">Terbaru Disimpan</option>
                <option value="price_asc">Harga Terendah</option>
                <option value="price_desc">Harga Tertinggi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section Koleksi Saya */}
        <section className="mt-8">
          <h2 className="mb-3 text-sm font-semibold text-gray-900">
            Koleksi Saya
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <CollectionCard
              title="Semua Favorit"
              itemCount={favorites.length}
              thumbnails={favorites.map((i) => i.imageUrl)}
              isActive={selectedCollectionId === "all"}
              onClick={() => setSelectedCollectionId("all")}
            />

            {collections.map((col) => {
              const colItems = favorites.filter((i) =>
                i.collectionIds.includes(col.id)
              );
              return (
                <CollectionCard
                  key={col.id}
                  title={col.name}
                  itemCount={colItems.length}
                  thumbnails={colItems.map((i) => i.imageUrl)}
                  isActive={selectedCollectionId === col.id}
                  onClick={() => setSelectedCollectionId(col.id)}
                />
              );
            })}

            <AddCollectionCard onClick={() => setIsModalOpen(true)} />
          </div>
        </section>

        {/* Grid Iklan Tersimpan */}
        <section className="mt-8">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">
            {activeCollectionName} ({filteredListings.length})
          </h2>

          {filteredListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <Heart className="h-10 w-10 text-slate-300" />
              <p className="mt-3 text-base font-semibold text-gray-900">
                Belum ada iklan di sini
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Simpan barang atau properti favoritmu agar mudah ditemukan nanti.
              </p>
              <Link
                href="/search"
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Jelajahi Iklan
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <FavoriteListingCard
                  key={listing.id}
                  listing={listing}
                  onRemoveFavorite={handleRemoveFavorite}
                />
              ))}
            </div>
          )}
        </section>

        <CreateCollectionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateCollection}
        />
      </main>
    </div>
  );
}