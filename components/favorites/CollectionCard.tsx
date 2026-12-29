"use client";

import { Plus } from "lucide-react";

interface CollectionCardProps {
  title: string;
  itemCount: number;
  thumbnails: string[];
  isActive: boolean;
  onClick: () => void;
}

export function CollectionCard({
  title,
  itemCount,
  thumbnails,
  isActive,
  onClick,
}: CollectionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3.5 rounded-xl border p-3 text-left transition-all ${
        isActive
          ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600"
          : "border-slate-200 bg-white hover:border-blue-300"
      }`}
    >
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
        {thumbnails.length >= 2 ? (
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5 bg-white">
            {thumbnails.slice(0, 4).map((src, idx) => (
              <img key={idx} src={src} alt="" className="h-full w-full object-cover" />
            ))}
          </div>
        ) : thumbnails.length === 1 ? (
          <img src={thumbnails[0]} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
            Kosong
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900">{title}</p>
        <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          {itemCount} item
        </span>
      </div>
    </button>
  );
}

export function AddCollectionCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-[82px] items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 text-sm font-medium text-slate-600 transition-colors hover:border-blue-500 hover:bg-blue-50/40 hover:text-blue-700"
    >
      <Plus className="h-4 w-4" />
      Buat Koleksi Baru
    </button>
  );
}