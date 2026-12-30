import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  MessageSquare,
  Heart,
  ShieldAlert,
  Flag,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import ListingGallery from '@/components/listings/ListingGallery';
import ListingSpecsTable from '@/components/listings/ListingSpecsTable';
import SellerSummaryCard from '@/components/listings/SellerSummaryCard';
import AdminAiWidget from '@/components/listings/AdminAiWidget';
import CompactListingCard from '@/components/search/CompactListingCard';
import { CATEGORIES, LISTINGS, formatRupiah } from '@/data/mockData';

interface ListingDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ListingDetailPage({ params }: ListingDetailPageProps) {
  const { id } = await params;
  const listing = LISTINGS.find((item) => item.id === id) ?? LISTINGS[0];

  if (!listing) {
    notFound();
  }

  const isProperty = listing.type === 'property' && Boolean(listing.propertyDetails);
  const categoryObj = CATEGORIES.find((c) => c.slug === listing.category);
  const galleryImages = [listing.image, listing.image, listing.image, listing.image];
  const relatedListings = LISTINGS.filter((item) => item.id !== listing.id).slice(0, 4);

  const badgeText = isProperty
    ? `${listing.propertyDetails?.transaction} · ${listing.propertyDetails?.propertyType}`
    : listing.condition;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/search?category=${listing.category}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke {categoryObj?.name || 'Pencarian'}
          </Link>

          <p className="text-xs text-slate-400">
            <Link href="/" className="hover:text-blue-600">Beranda</Link>
            {' / '}
            <Link href={`/search?category=${listing.category}`} className="hover:text-blue-600">
              {categoryObj?.name || listing.category}
            </Link>
            {' / '}
            <span className="text-slate-700">{listing.title}</span>
          </p>
        </div>

        {/* Split Layout: Galeri Kiri + Detail & Aksi Kanan */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ListingGallery
              title={listing.title}
              images={galleryImages}
              badgeText={badgeText}
              aiActive={listing.aiActive}
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                {categoryObj?.name || listing.category}
              </p>
              <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {listing.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <p className="text-3xl font-extrabold text-slate-900">
                  {formatRupiah(listing.price)}
                </p>
                {isProperty && listing.propertyDetails?.transaction === 'Disewakan' && (
                  <span className="text-sm font-medium text-slate-500">
                    / {listing.propertyDetails.rentPeriod?.toLowerCase() || 'bulan'}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">
              {isProperty
                ? `Properti ${listing.propertyDetails?.propertyType?.toLowerCase()} untuk ${listing.propertyDetails?.transaction?.toLowerCase()} di ${listing.location}. Transaksi dilakukan langsung antara pembeli dan penjual tanpa KPR atau rekening bersama di versi pertama.`
                : `Iklan ${listing.condition?.toLowerCase() || 'pilihan'} di ${listing.location}. Transaksi dilakukan langsung antara pembeli dan penjual (COD atau kirim sendiri).`}
            </p>

            <ListingSpecsTable listing={listing} />

            {/* CTA Utama */}
            <div className="space-y-2.5 pt-2">
              <Link
                href={`/chat?listing=${listing.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                <MessageSquare className="h-4 w-4" />
                Chat Penjual {listing.aiActive ? '(Direspon Admin AI)' : ''}
              </Link>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-600"
                >
                  <Heart className="h-4 w-4" />
                  Simpan Favorit
                </button>

                <Link
                  href={`/chat?listing=${listing.id}&report=1`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:text-rose-600"
                >
                  <Flag className="h-4 w-4" />
                  Laporkan Iklan
                </Link>
              </div>
            </div>

            <SellerSummaryCard
              sellerId="seller-1"
              sellerName={listing.sellerName}
              sellerType={listing.sellerType}
              location={listing.location}
            />

            <AdminAiWidget
              listingTitle={listing.title}
              isProperty={isProperty}
              aiActive={listing.aiActive}
            />

            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                Barang palsu, bajakan, atau pelanggaran KI dilarang.{' '}
                {isProperty && 'Admin AI tidak menjamin keabsahan sertifikat; tanyakan langsung ke penjual.'}
              </p>
            </div>
          </div>
        </div>

        {/* Iklan Terkait */}
        <section className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="mb-5 text-lg font-extrabold text-slate-900">
            Iklan Terkait
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {relatedListings.map((item) => (
              <CompactListingCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}