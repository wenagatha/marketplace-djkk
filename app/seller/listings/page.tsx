"use client";

import { useMemo, useState } from "react";
import { PackageOpen, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import { SellerSidebar } from "@/components/seller/SellerSidebar";
import { SellerListingCard } from "@/components/seller/SellerListingCard";
import {
  INITIAL_SELLER_LISTINGS,
  SellerListing,
  SellerListingCategory,
  SellerListingStatus,
} from "@/data/sellerData";

type StatusFilter = "all" | SellerListingStatus;
type CategoryFilter = "all" | SellerListingCategory;
type SortOption = "newest" | "price_asc" | "price_desc";

export default function SellerListingsPage() {
  const [listings, setListings] = useState<SellerListing[]>(
    INITIAL_SELLER_LISTINGS
  );
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const counts = useMemo(
    () => ({
      all: listings.length,
      active: listings.filter((i) => i.status === "active").length,
      review: listings.filter((i) => i.status === "review").length,
      sold: listings.filter((i) => i.status === "sold").length,
    }),
    [listings]
  );

  const filteredListings = useMemo(() => {
    const result = listings.filter((item) => {
      const matchCategory =
        categoryFilter === "all" || item.category === categoryFilter;
      const matchStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchQuery = item.title
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return matchCategory && matchStatus && matchQuery;
    });

    return [...result].sort((a, b) => {
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [listings, categoryFilter, statusFilter, query, sortBy]);

  const handleToggleAI = (id: string) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, aiEnabled: !item.aiEnabled } : item
      )
    );
  };

  const handleMarkSold = (id: string) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "sold", aiEnabled: false }
          : item
      )
    );
  };

  const handleDelete = (id: string) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar Kiri */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <SellerSidebar
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              counts={counts}
            />
          </div>

          {/* Konten Utama */}
          <section>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                  Iklan Saya
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Kelola semua iklan barang dan properti Anda
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari iklan..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 outline-none focus:border-blue-600 sm:w-56"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-blue-600"
                >
                  <option value="newest">Terbaru</option>
                  <option value="price_asc">Harga Terendah</option>
                  <option value="price_desc">Harga Tertinggi</option>
                </select>
              </div>
            </div>

            {filteredListings.length === 0 ? (
              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <PackageOpen className="h-10 w-10 text-slate-300" />
                <p className="mt-3 text-base font-semibold text-gray-900">
                  Tidak ada iklan ditemukan
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Coba ubah filter kategori, status, atau kata kunci pencarian.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredListings.map((listing) => (
                  <SellerListingCard
                    key={listing.id}
                    listing={listing}
                    onToggleAI={handleToggleAI}
                    onMarkSold={handleMarkSold}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}