'use client';

import Link from 'next/link';
import { Heart, MessageSquare, Plus, Store, MapPin } from 'lucide-react';
import { LOCATIONS } from '@/data/mockData';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo & Lokasi */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm text-white">
              DJ
            </span>
            <span>
              DJKI<span className="text-blue-600">Market</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-600 md:flex">
            <MapPin className="h-4 w-4 text-blue-600" />
            <select
              aria-label="Pilih lokasi"
              className="bg-transparent font-medium text-slate-700 outline-none"
              defaultValue="Semua Lokasi"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Menu Aksi Utama */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
          <Link href="/seller/listings" className="flex items-center gap-1.5 hover:text-blue-600">
            <Store className="h-4 w-4" />
            Iklan Saya
          </Link>
          <Link href="/favorites" className="flex items-center gap-1.5 hover:text-blue-600">
            <Heart className="h-4 w-4" />
            Favorit
          </Link>
          <Link href="/chat" className="flex items-center gap-1.5 hover:text-blue-600">
            <MessageSquare className="h-4 w-4" />
            Chat
          </Link>
        </nav>

        {/* Auth & CTA Pasang Iklan */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 text-sm font-medium text-slate-700 sm:flex">
            <Link href="/login" className="hover:text-blue-600">
              Masuk
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/register" className="hover:text-blue-600">
              Daftar
            </Link>
          </div>
          <Link
            href="/seller/listings/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Pasang Iklan
          </Link>
        </div>
      </div>
    </header>
  );
}