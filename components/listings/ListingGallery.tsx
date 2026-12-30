'use client';

import { useState } from 'react';
import { Bot } from 'lucide-react';

interface ListingGalleryProps {
  title: string;
  images: string[];
  badgeText?: string;
  aiActive: boolean;
}

export default function ListingGallery({
  title,
  images,
  badgeText,
  aiActive,
}: ListingGalleryProps) {
  const safeImages = images.slice(0, 8);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
        <img
          src={safeImages[activeIndex] || safeImages[0]}
          alt={title}
          className="h-full w-full object-cover"
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {badgeText && (
            <span className="rounded-md bg-slate-900/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              {badgeText}
            </span>
          )}
          {aiActive && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
              <Bot className="h-3.5 w-3.5" />
              Admin AI Aktif
            </span>
          )}
        </div>
      </div>

      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {safeImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Lihat foto ${idx + 1}`}
              className={`aspect-square overflow-hidden rounded-lg border-2 transition ${
                activeIndex === idx
                  ? 'border-blue-600 ring-2 ring-blue-100'
                  : 'border-slate-200 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}