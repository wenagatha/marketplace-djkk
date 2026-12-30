"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flag, Heart, MessageSquare } from "lucide-react";

const FAVORITES_STORAGE_KEY = "djki-favorite-listings";

interface ListingActionsProps {
  listingId: string;
  aiActive: boolean;
}

export default function ListingActions({
  listingId,
  aiActive,
}: ListingActionsProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]"
    ) as string[];
    setSaved(stored.includes(listingId));
  }, [listingId]);

  const toggleFavorite = () => {
    const stored = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]"
    ) as string[];
    const next = stored.includes(listingId)
      ? stored.filter((id) => id !== listingId)
      : [...stored, listingId];

    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
    setSaved(!stored.includes(listingId));
  };

  return (
    <div className="space-y-2.5 pt-2">
      <Link
        href={`/chat?listing=${listingId}`}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
      >
        <MessageSquare className="h-4 w-4" />
        Chat Penjual {aiActive ? "(Direspon Admin AI)" : ""}
      </Link>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={toggleFavorite}
          className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
            saved
              ? "border-rose-200 bg-rose-50 text-rose-600"
              : "border-slate-300 bg-white text-slate-800 hover:border-blue-300 hover:text-blue-600"
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          {saved ? "Tersimpan" : "Simpan Favorit"}
        </button>

        <Link
          href={`/chat?listing=${listingId}&report=1`}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:text-rose-600"
        >
          <Flag className="h-4 w-4" />
          Laporkan Iklan
        </Link>
      </div>
    </div>
  );
}
