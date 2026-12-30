'use client';

import { RotateCcw } from 'lucide-react';
import { LOCATIONS } from '@/data/mockData';

interface FilterSidebarProps {
  isProperty: boolean;
  subCategories: string[];
  conditions: string[];
  selectedSubCats: string[];
  sellerTypes: string[];
  minPrice: string;
  maxPrice: string;
  selectedLocation: string;
  propertyTransaction: string;
  certificate: string;
  onToggleCondition: (val: string) => void;
  onToggleSubCat: (val: string) => void;
  onToggleSellerType: (val: string) => void;
  onMinPriceChange: (val: string) => void;
  onMaxPriceChange: (val: string) => void;
  onLocationChange: (val: string) => void;
  onPropertyTransactionChange: (val: string) => void;
  onCertificateChange: (val: string) => void;
  onReset: () => void;
}

export default function FilterSidebar({
  isProperty,
  subCategories,
  conditions,
  selectedSubCats,
  sellerTypes,
  minPrice,
  maxPrice,
  selectedLocation,
  propertyTransaction,
  certificate,
  onToggleCondition,
  onToggleSubCat,
  onToggleSellerType,
  onMinPriceChange,
  onMaxPriceChange,
  onLocationChange,
  onPropertyTransactionChange,
  onCertificateChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-full shrink-0 rounded-2xl border border-blue-100 bg-blue-50/75 p-5 lg:w-64">
      <div className="mb-4 flex items-center justify-between border-b border-blue-100 pb-3">
        <h2 className="text-sm font-bold text-slate-900">Filter Pencarian</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Kondisi atau Khusus Properti */}
      {!isProperty ? (
        <div className="mb-5">
          <h3 className="mb-2 text-xs font-bold text-slate-800">Kondisi</h3>
          <div className="space-y-2 text-xs text-slate-700">
            {['Baru', 'Bekas'].map((item) => (
              <label key={item} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={conditions.includes(item)}
                  onChange={() => onToggleCondition(item)}
                  className="h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-5 space-y-4">
          <div>
            <h3 className="mb-2 text-xs font-bold text-slate-800">Jenis Transaksi</h3>
            <div className="space-y-2 text-xs text-slate-700">
              {['Dijual', 'Disewakan'].map((trx) => (
                <label key={trx} className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="propertyTransaction"
                    checked={propertyTransaction === trx}
                    onChange={() => onPropertyTransactionChange(trx)}
                    className="h-4 w-4 border-blue-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>{trx}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-bold text-slate-800">Sertifikat</h3>
            <select
              value={certificate}
              onChange={(e) => onCertificateChange(e.target.value)}
              className="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-2 text-xs text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="">Semua Sertifikat</option>
              <option value="SHM">SHM</option>
              <option value="HGB">HGB</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
        </div>
      )}

      {/* Sub-Kategori */}
      {subCategories.length > 0 && (
        <div className="mb-5">
          <h3 className="mb-2 text-xs font-bold text-slate-800">
            {isProperty ? 'Tipe Properti' : 'Sub-Kategori'}
          </h3>
          <div className="space-y-2 text-xs text-slate-700">
            {subCategories.map((sub) => (
              <label key={sub} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedSubCats.includes(sub)}
                  onChange={() => onToggleSubCat(sub)}
                  className="h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                />
                <span>{sub}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Rentang Harga */}
      <div className="mb-5">
        <h3 className="mb-2 text-xs font-bold text-slate-800">Rentang Harga (Rp)</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            className="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-blue-500"
          />
          <span className="text-slate-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            className="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Lokasi (Dropdown) */}
      <div className="mb-5">
        <h3 className="mb-2 text-xs font-bold text-slate-800">Lokasi</h3>
        <select
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500"
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Tipe Penjual */}
      <div>
        <h3 className="mb-2 text-xs font-bold text-slate-800">Tipe Penjual</h3>
        <div className="space-y-2 text-xs text-slate-700">
          {['Perorangan', 'Perusahaan'].map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={sellerTypes.includes(type)}
                onChange={() => onToggleSellerType(type)}
                className="h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}