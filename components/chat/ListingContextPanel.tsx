"use client";

import Link from "next/link";
import { ChatConversation } from "@/data/chatData";

interface ListingContextPanelProps {
  conversation: ChatConversation;
}

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ListingContextPanel({
  conversation,
}: ListingContextPanelProps) {
  return (
    <aside className="hidden h-full flex-col overflow-y-auto border-l border-slate-200 bg-white p-5 lg:flex">
      <h2 className="text-base font-bold text-gray-900">Detail Iklan</h2>

      <div className="mt-4 overflow-hidden rounded-xl bg-slate-100">
        <img
          src={conversation.listingImage}
          alt={conversation.listingTitle}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <h3 className="mt-4 text-sm font-bold leading-snug text-gray-900">
        {conversation.listingTitle}
      </h3>

      <p className="mt-2 text-lg font-bold text-blue-700">
        {formatRupiah(conversation.listingPrice)}
        {conversation.listingPricePeriod && (
          <span className="ml-1 text-xs font-normal text-slate-500">
            /{conversation.listingPricePeriod}
          </span>
        )}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {conversation.listingLocation}
        {conversation.listingSpecs ? ` · ${conversation.listingSpecs}` : ""}
      </p>

      <Link
        href={`/listings/${conversation.listingId}`}
        className="mt-4 block w-full rounded-xl border border-blue-600 py-2 text-center text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
      >
        Lihat Iklan
      </Link>

      <div className="my-5 border-t border-slate-200" />

      <div>
        <p className="text-sm font-semibold text-gray-900">
          {conversation.sellerName} · {conversation.sellerType}
        </p>
        <Link
          href={`/sellers/${conversation.sellerId}`}
          className="mt-1 inline-block text-xs font-medium text-blue-700 hover:underline"
        >
          Profil Penjual
        </Link>
      </div>

      <div className="mt-auto pt-6 text-center">
        <button
          type="button"
          className="text-xs font-medium text-rose-600 hover:underline"
        >
          Laporkan Iklan
        </button>
      </div>
    </aside>
  );
}