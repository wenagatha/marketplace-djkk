'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Bot, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSearch from '@/components/HeroSearch';
import ListingCard from '@/components/ListingCard';
import { CATEGORIES, LISTINGS } from '@/data/mockData';

const POPULAR_CITIES = [
  {
    name: 'Jakarta',
    count: '1.240+ Iklan',
    img: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Bandung',
    count: '680+ Iklan',
    img: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Surabaya',
    count: '520+ Iklan',
    img: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Yogyakarta',
    count: '410+ Iklan',
    img: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=600&q=80',
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'semua' | 'properti' | 'elektronik' | 'komputer'>('semua');

  const filteredListings =
    activeTab === 'semua'
      ? LISTINGS
      : LISTINGS.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <HeroSearch />

      {/* Section: Kategori */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600">
              Jelajahi Kategori
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl">
              Pilih Kategori Favoritmu
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:underline sm:inline-flex"
          >
            Lihat semua
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="-mx-4 mt-5 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/search?category=${cat.slug}`}
              className="group flex h-28 w-32 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-center transition hover:border-blue-300 hover:shadow-md"
            >
              <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-2xl transition group-hover:scale-110 group-hover:bg-blue-50">
                {cat.icon}
              </span>
              <span className="line-clamp-2 text-xs font-semibold leading-tight text-slate-800 group-hover:text-blue-600">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section: Iklan Terbaru / Rekomendasi */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Terbaru
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Rekomendasi Untukmu
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Temukan barang fisik baru/bekas maupun properti dijual dan disewakan.
            </p>

            {/* Filter Tabs */}
            <div className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-xl bg-slate-100 p-1">
              {[
                { key: 'semua', label: 'Semua' },
                { key: 'properti', label: 'Properti' },
                { key: 'elektronik', label: 'Elektronik' },
                { key: 'komputer', label: 'Komputer' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${
                    activeTab === tab.key
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* Section: Lokasi Populer */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Kota Populer
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Cari Berdasarkan Lokasi
            </h2>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {POPULAR_CITIES.map((city) => (
            <Link
              key={city.name}
              href={`/search?location=${encodeURIComponent(city.name)}`}
              className="group relative overflow-hidden rounded-2xl bg-slate-900"
            >
              <img
                src={city.img}
                alt={city.name}
                className="h-56 w-full object-cover opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <h3 className="text-lg font-bold">{city.name}</h3>
                  <p className="text-xs text-slate-200">{city.count}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 opacity-80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner Admin AI & Perlindungan KI (mengganti banner mobile app di referensi) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl bg-blue-600 p-8 text-white shadow-xl md:grid-cols-2 md:p-12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Bot className="h-3.5 w-3.5" />
              Didukung Admin AI Otomatis
            </span>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Tanya Spesifikasi Kapan Saja, Jual Beli Bebas Barang Palsu
            </h2>
            <p className="mt-3 text-sm text-blue-100 sm:text-base">
              Admin AI menjawab pertanyaan pembeli berdasarkan data iklan toko dan langsung meneruskan ke penjual untuk negosiasi harga atau pertanyaan legalitas properti.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 shadow hover:bg-blue-50"
              >
                Daftar Sekarang
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-blue-700/50 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <ShieldCheck className="h-4 w-4" />
                Jelajahi Iklan
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Bot className="h-4 w-4" />
                </span>
                Admin AI · Metro Properti
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Online
              </span>
            </div>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 px-3.5 py-2 text-white">
                Kak, apartemen ini luasnya berapa dan sudah SHM?
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-slate-100 px-3.5 py-2 text-slate-700">
                Halo! Luas bangunannya <strong>54 m²</strong> (2 KT, 1 KM). Untuk verifikasi legalitas sertifikat, saya teruskan ke penjual ya agar dijawab langsung.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Sederhana */}
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          © 2026 Marketplace DJKI — Draf Versi 1. Transaksi dilakukan langsung antara pembeli dan penjual.
        </div>
      </footer>
    </div>
  );
}