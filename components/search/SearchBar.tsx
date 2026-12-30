'use client';

import { Search, LayoutGrid, MapPin } from 'lucide-react';
import { CATEGORIES, LOCATIONS } from '@/data/mockData';

interface SearchBarProps {
  selectedCategory: string;
  selectedLocation: string;
  searchQuery: string;
  placeholder: string;
  onCategoryChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onQueryChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SearchBar({
  selectedCategory,
  selectedLocation,
  searchQuery,
  placeholder,
  onCategoryChange,
  onLocationChange,
  onQueryChange,
  onSubmit,
}: SearchBarProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-6 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm md:flex-row md:items-center"
    >
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:w-56">
        <LayoutGrid className="h-4 w-4 shrink-0 text-slate-400" />
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-slate-700 outline-none"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:w-48">
        <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
        <select
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-slate-700 outline-none"
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl bg-blue-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Cari
      </button>
    </form>
  );
}