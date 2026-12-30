'use client';

import Link from 'next/link';
import { Heart, MapPin, Bot, ArrowUpRight, BedDouble, Bath, Maximize2 } from 'lucide-react';
import { Listing, formatRupiah } from '@/data/mockData';

export default function ListingCard({ listing }: { listing: Listing }) {
  const isProperty = listing.type === 'property' && listing.propertyDetails;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={listing.image}
          alt={listing.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {/* Badge Kiri Atas */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {isProperty ? (
            <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
              {listing.propertyDetails?.transaction} · {listing.propertyDetails?.propertyType}
            </span>
          ) : (
            <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
              {listing.condition}
            </span>
          )}

          {listing.aiActive && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
              <Bot className="h-3 w-3" />
              Admin AI
            </span>
          )}
        </div>

        {/* Tombol Favorit */}
        <button
          type="button"
          aria-label="Simpan ke favorit"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow transition hover:text-rose-500"
        >
          <Heart className="h-4 w-4" />
        </button>
      </div>

      {/* Konten */}
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/listings/${listing.id}`} className="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-blue-600">
          {listing.title}
        </Link>

        <div className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          {listing.location}
        </div>

        {/* Info Khusus Properti */}
        {isProperty && (
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
            {listing.propertyDetails?.landArea && (
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="h-3.5 w-3.5 text-blue-600" />
                LT {listing.propertyDetails.landArea}m²
              </span>
            )}
            {listing.propertyDetails?.buildingArea && (
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="h-3.5 w-3.5 text-blue-600" />
                LB {listing.propertyDetails.buildingArea}m²
              </span>
            )}
            {listing.propertyDetails?.bedrooms && (
              <span className="inline-flex items-center gap-1">
                <BedDouble className="h-3.5 w-3.5 text-blue-600" />
                {listing.propertyDetails.bedrooms} KT
              </span>
            )}
            {listing.propertyDetails?.bathrooms && (
              <span className="inline-flex items-center gap-1">
                <Bath className="h-3.5 w-3.5 text-blue-600" />
                {listing.propertyDetails.bathrooms} KM
              </span>
            )}
          </div>
        )}

        {/* Harga & Arrow */}
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-base font-extrabold text-blue-600">
              {formatRupiah(listing.price)}
              {isProperty && listing.propertyDetails?.transaction === 'Disewakan' && (
                <span className="text-xs font-medium text-slate-500">
                  /{listing.propertyDetails.rentPeriod?.toLowerCase()}
                </span>
              )}
            </p>
            <p className="text-[11px] text-slate-400">
              {listing.sellerName} · {listing.sellerType}
            </p>
          </div>
          <Link
            href={`/listings/${listing.id}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition group-hover:bg-blue-600 group-hover:text-white"
            aria-label="Lihat detail iklan"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}