import type { Listing } from '@/data/mockData';

interface SpecRow {
  label: string;
  value: string;
}

export default function ListingSpecsTable({ listing }: { listing: Listing }) {
  const isProperty = listing.type === 'property' && listing.propertyDetails;

  const rows: SpecRow[] = isProperty
    ? [
        { label: 'Jenis Transaksi', value: listing.propertyDetails!.transaction },
        { label: 'Tipe Properti', value: listing.propertyDetails!.propertyType },
        ...(listing.propertyDetails!.landArea
          ? [{ label: 'Luas Tanah', value: `${listing.propertyDetails!.landArea} m²` }]
          : []),
        ...(listing.propertyDetails!.buildingArea
          ? [{ label: 'Luas Bangunan', value: `${listing.propertyDetails!.buildingArea} m²` }]
          : []),
        ...(listing.propertyDetails!.propertyType !== 'Tanah'
          ? [
              { label: 'Kamar Tidur', value: `${listing.propertyDetails!.bedrooms ?? 0}` },
              { label: 'Kamar Mandi', value: `${listing.propertyDetails!.bathrooms ?? 0}` },
            ]
          : []),
        { label: 'Sertifikat', value: listing.propertyDetails!.certificate || 'Lainnya' },
        ...(listing.propertyDetails!.transaction === 'Disewakan'
          ? [{ label: 'Periode Sewa', value: listing.propertyDetails!.rentPeriod || 'Bulanan' }]
          : []),
        { label: 'Lokasi', value: listing.location },
      ]
    : [
        { label: 'Kondisi', value: listing.condition || 'Bekas' },
        { label: 'Lokasi', value: listing.location },
        { label: 'Jenis Penjual', value: listing.sellerType },
        { label: 'Transaksi', value: 'Langsung (COD / Kirim Sendiri)' },
      ];

  return (
    <div className="border-t border-slate-200 pt-4">
      <dl className="divide-y divide-slate-100 text-xs sm:text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="font-semibold uppercase tracking-wider text-[11px] text-slate-400">
              {row.label}
            </dt>
            <dd className="text-right font-medium text-slate-800">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}