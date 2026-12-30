'use client';

import Link from 'next/link';
import { MapPin, Heart, Bot } from 'lucide-react';
import { formatRupiah, type Listing } from '@/data/mockData';

export default function CompactListingCard({ listing }: { listing: Listing }) {
  const isProperty = listing.type === 'property' && listing.propertyDetails;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={listing.image}
          alt={listing.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <div className="absolute left-2 top-2">
          {isProperty ? (
            <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
              {listing.propertyDetails?.transaction}
            </span>
          ) : (
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm ${
                listing.condition === 'Baru' ? 'bg-blue-600' : 'bg-slate-700'
              }`}
            >
              {listing.condition}
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label="Simpan ke favorit"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:text-rose-500"
        >
          <Heart className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-2.5">
        <Link
          href={`/listings/${listing.id}`}
          className="line-clamp-1 text-xs font-bold text-slate-900 hover:text-blue-600"
        >
          {listing.title}
        </Link>

        <div className="mt-1 flex items-center justify-between gap-1">
          <p className="text-xs font-extrabold text-blue-600">
            {formatRupiah(listing.price)}
          </p>
          {listing.aiActive && (
            <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              <Bot className="h-2.5 w-2.5" />
              Admin AI
            </span>
          )}
        </div>

        <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
          <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
          <span className="truncate">{listing.location}</span>
        </p>
      </div>
    </article>
  );
}