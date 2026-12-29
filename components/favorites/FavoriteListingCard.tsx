"use client";

import Link from "next/link";
import { ArrowRight, Bot, Heart, MapPin } from "lucide-react";
import { FavoriteListing } from "@/data/favoritesData";

interface FavoriteListingCardProps {
  listing: FavoriteListing;
  onRemoveFavorite: (id: string) => void;
}

const BADGE_STYLES: Record<FavoriteListing["badgeColor"], string> = {
  dark: "bg-slate-900/90 text-white",
  blue: "bg-blue-600 text-white",
  purple: "bg-violet-600 text-white",
};

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function FavoriteListingCard({
  listing,
  onRemoveFavorite,
}: FavoriteListingCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              BADGE_STYLES[listing.badgeColor]
            }`}
          >
            {listing.badgeText}
          </span>
          {listing.hasAdminAI && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
              <Bot className="h-3 w-3" />
              Admin AI
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onRemoveFavorite(listing.id);
          }}
          aria-label="Hapus dari favorit"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-transform hover:scale-110"
        >
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link href={`/listings/${listing.id}`} className="block">
          <h3 className="line-clamp-2 text-base font-semibold text-slate-900 group-hover:text-blue-700">
            {listing.title}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>{listing.location}</span>
        </div>

        {listing.propertySpecs && (
          <p className="mt-1.5 text-xs font-medium text-slate-500">
            {listing.propertySpecs}
          </p>
        )}

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-lg font-bold text-blue-700">
              {formatRupiah(listing.price)}
              {listing.pricePeriod && (
                <span className="ml-1 text-xs font-normal text-slate-500">
                  /{listing.pricePeriod}
                </span>
              )}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {listing.sellerName} · {listing.sellerType}
            </p>
          </div>

          <Link
            href={`/listings/${listing.id}`}
            aria-label={`Lihat detail ${listing.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700"
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}