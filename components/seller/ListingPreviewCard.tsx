"use client";

import { Bot, MapPin } from "lucide-react";

interface ListingPreviewCardProps {
  imageUrl: string | null;
  title: string;
  price: number;
  location: string;
  isProperty: boolean;
  condition: "Baru" | "Bekas";
  transactionType: "Dijual" | "Disewakan";
  propertyType: string;
  rentPeriod: "Bulanan" | "Tahunan";
  landArea: string;
  buildingArea: string;
  bedrooms: string;
  bathrooms: string;
  sellerName: string;
  sellerType: string;
  onSaveDraft: () => void;
}

function formatRupiah(amount: number) {
  if (!amount) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ListingPreviewCard({
  imageUrl,
  title,
  price,
  location,
  isProperty,
  condition,
  transactionType,
  propertyType,
  rentPeriod,
  landArea,
  buildingArea,
  bedrooms,
  bathrooms,
  sellerName,
  sellerType,
  onSaveDraft,
}: ListingPreviewCardProps) {
  const badgeText = isProperty
    ? `${transactionType} · ${propertyType}`
    : condition;

  const badgeClass = isProperty
    ? "bg-blue-600 text-white"
    : condition === "Baru"
      ? "bg-violet-600 text-white"
      : "bg-slate-900/90 text-white";

  const showRooms = isProperty && propertyType !== "Tanah";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-bold text-gray-900">Pratinjau Iklan</h2>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex gap-3">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Pratinjau"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[11px] text-slate-400">
                Foto Utama
              </div>
            )}
            <span
              className={`absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeClass}`}
            >
              {badgeText}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-sm font-bold leading-snug text-gray-900">
              {title.trim() || "Judul iklan Anda akan tampil di sini"}
            </h3>

            <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{location || "Pilih lokasi"}</span>
            </div>

            {isProperty && (landArea || buildingArea || showRooms) && (
              <p className="mt-1 truncate text-[11px] text-slate-500">
                {landArea ? `LT ${landArea}m²` : ""}
                {landArea && buildingArea ? " · " : ""}
                {buildingArea ? `LB ${buildingArea}m²` : ""}
                {showRooms && bedrooms ? ` · ${bedrooms} KT` : ""}
                {showRooms && bathrooms ? ` · ${bathrooms} KM` : ""}
              </p>
            )}

            <p className="mt-1.5 text-sm font-bold text-blue-700">
              {formatRupiah(price)}
              {isProperty && transactionType === "Disewakan" && (
                <span className="ml-1 text-[11px] font-normal text-slate-500">
                  /{rentPeriod.toLowerCase()}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
            <Bot className="h-3 w-3" />
            Admin AI
          </span>
          <span className="truncate text-slate-500">
            {sellerName} · {sellerType}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        <button
          type="submit"
          className="w-full rounded-xl bg-blue-700 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
        >
          Publikasikan Iklan
        </button>

        <button
          type="button"
          onClick={onSaveDraft}
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Simpan Draf
        </button>
      </div>
    </div>
  );
}