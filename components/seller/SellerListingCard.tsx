"use client";

import Link from "next/link";
import { AlertTriangle, Trash2 } from "lucide-react";
import { SellerListing } from "@/data/sellerData";

interface SellerListingCardProps {
  listing: SellerListing;
  onToggleAI: (id: string) => void;
  onMarkSold: (id: string) => void;
  onDelete: (id: string) => void;
}

const STATUS_BADGE: Record<
  SellerListing["status"],
  { label: string; className: string; dotClass: string }
> = {
  active: {
    label: "Aktif",
    className: "bg-emerald-600 text-white",
    dotClass: "bg-emerald-200",
  },
  review: {
    label: "Menunggu Tinjauan",
    className: "bg-amber-400 text-amber-950",
    dotClass: "bg-amber-700",
  },
  sold: {
    label: "Terjual",
    className: "bg-slate-700 text-white",
    dotClass: "bg-slate-300",
  },
};

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SellerListingCard({
  listing,
  onToggleAI,
  onMarkSold,
  onDelete,
}: SellerListingCardProps) {
  const status = STATUS_BADGE[listing.status];
  const canToggleAI = listing.status === "active";

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Gambar & Badge Status */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className={`h-full w-full object-cover ${
            listing.status === "sold" ? "opacity-60 grayscale" : ""
          }`}
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${status.className}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`} />
          {status.label}
        </span>
      </div>

      {/* Strip Peringatan Moderasi KI */}
      {listing.warningKeyword && (
        <div className="flex items-center gap-1.5 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>Terdeteksi kata kunci &quot;{listing.warningKeyword}&quot;</span>
        </div>
      )}

      {/* Konten */}
      <div className="flex flex-1 flex-col p-4">
        {!listing.warningKeyword && (
          <p className="mb-1.5 text-xs text-slate-500">
            {listing.views} dilihat · {listing.chats} chat
          </p>
        )}

        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-gray-900">
          {listing.title}
        </h3>

        <p className="mt-2 text-base font-bold text-blue-700">
          {formatRupiah(listing.price)}
          {listing.pricePeriod && (
            <span className="ml-0.5 text-xs font-normal text-slate-500">
              /{listing.pricePeriod}
            </span>
          )}
        </p>

        {/* Toggle Admin AI */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs font-medium text-slate-600">Admin AI</span>
          <button
            type="button"
            role="switch"
            aria-checked={listing.aiEnabled}
            disabled={!canToggleAI}
            onClick={() => onToggleAI(listing.id)}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              listing.aiEnabled ? "bg-emerald-500" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                listing.aiEnabled ? "translate-x-4.5" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Tombol Aksi */}
        <div className="mt-3 flex items-center gap-2 pt-1">
          {listing.status !== "sold" && (
            <Link
              href={`/seller/listings/${listing.id}/edit`}
              className="flex-1 rounded-xl border border-slate-200 py-2 text-center text-xs font-semibold text-gray-800 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
            >
              Edit
            </Link>
          )}

          {listing.status === "active" && (
            <button
              type="button"
              onClick={() => onMarkSold(listing.id)}
              className="flex-1 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-gray-800 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Terjual
            </button>
          )}

          <button
            type="button"
            onClick={() => onDelete(listing.id)}
            aria-label={`Hapus ${listing.title}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}