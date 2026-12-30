import Link from 'next/link';
import { Store, BadgeCheck } from 'lucide-react';

interface SellerSummaryCardProps {
  sellerId: string;
  sellerName: string;
  sellerType: 'Perorangan' | 'Perusahaan';
  location: string;
}

export default function SellerSummaryCard({
  sellerId,
  sellerName,
  sellerType,
  location,
}: SellerSummaryCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <Store className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-slate-900">{sellerName}</p>
            {sellerType === 'Perusahaan' && (
              <BadgeCheck className="h-4 w-4 text-blue-600" />
            )}
          </div>
          <p className="text-xs text-slate-500">
            {sellerType} · {location}
          </p>
        </div>
      </div>

      <Link
        href={`/sellers/${sellerId}`}
        className="text-xs font-semibold text-blue-600 hover:underline"
      >
        Profil Penjual
      </Link>
    </div>
  );
}