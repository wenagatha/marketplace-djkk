'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, LayoutGrid, MapPin } from 'lucide-react';
import { CATEGORIES, LOCATIONS } from '@/data/mockData';

const QUICK_TABS = [
  { label: 'Semua', slug: '' },
  { label: 'Properti', slug: 'properti' },
  { label: 'Elektronik', slug: 'elektronik' },
  { label: 'Kendaraan', slug: 'kendaraan' },
  { label: 'Rumah Tangga', slug: 'rumah-tangga' },
];

export default function HeroSearch() {
  const router = useRouter();
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (category) params.set('category', category);
    if (location && location !== 'Semua Lokasi') params.set('location', location);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-slate-900">
      {/* Background Image + Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/60 to-slate-950/85" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold tracking-wide text-white shadow">
          Cari barang atau properti pilihanmu dengan mudah dan cepat
        </span>

        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Marketplace Aman untuk Barang &amp; Properti di Sekitarmu
        </h1>

        <p className="mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">
          Pasang iklan dalam hitungan detik, jual atau sewa properti, dan dapatkan jawaban instan dari Admin AI langsung di ruang chat.
        </p>

        {/* Quick Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {QUICK_TABS.map((tab) => {
            const active = category === tab.slug;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setCategory(tab.slug)}
                className={`rounded-t-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-white text-blue-600 shadow'
                    : 'bg-slate-800/80 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Floating Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="grid w-full max-w-4xl grid-cols-1 gap-2 rounded-2xl bg-white p-2 shadow-2xl md:grid-cols-12 md:items-center"
        >
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 md:col-span-3">
            <LayoutGrid className="h-4 w-4 shrink-0 text-slate-400" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-700 outline-none"
            >
              <option value="">Semua Kategori</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 md:col-span-3">
            <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-700 outline-none"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 md:col-span-4">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari barang atau properti..."
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 md:col-span-2"
          >
            Cari
          </button>
        </form>
      </div>
    </section>
  );
}