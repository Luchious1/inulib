import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  CheckCircle2,
  Clock,
  BookOpen,
  Globe,
  Compass,
  Calendar,
} from 'lucide-react';
import {
  BOOK_CATEGORIES,
  BookCategory,
  BookItem,
  LIBRARY_IMAGES,
  NEWS_DATA,
  OPERATIONAL_HOURS,
  SERVICES_DATA,
} from '../data/libraryData';
import { PageId } from '../types/navigation';
import { SafeImage } from '../components/SafeImage';
import { BookCover } from '../components/BookCover';

interface HomePageProps {
  books: BookItem[];
  onNavigate: (page: PageId) => void;
  onSearchCatalog: (query: string) => void;
  onSelectCategory: (category: BookCategory) => void;
  onOpenBook: (bookId: string) => void;
  onOpenNews: (newsId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  books,
  onNavigate,
  onSearchCatalog,
  onSelectCategory,
  onOpenBook,
  onOpenNews,
}) => {
  const [heroQuery, setHeroQuery] = useState('');

  const popularBooks = books.filter((b) => b.isPopular).slice(0, 4);
  const featuredNews = NEWS_DATA.find((n) => n.isFeatured) ?? NEWS_DATA[0];
  const secondaryNews = NEWS_DATA.filter((n) => n.id !== featuredNews.id).slice(0, 3);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchCatalog(heroQuery.trim());
  };

  return (
    <div>
      {/* 1. Institutional Hero Split */}
      <section className="bg-white border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Editorial Welcome & Catalog Search */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-widest text-[#14532D] mb-4">
                Perpustakaan Umum &amp; Riset · Menteng, Jakarta
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F172A] leading-[1.12] max-w-xl">
                Ruang tenang untuk membaca, meneliti, dan bertukar gagasan.
              </h1>
              <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-xl">
                Selamat datang di Perpustakaan Graha Pustaka. Telusuri puluhan ribu koleksi cetak,
                naskah rujukan Nusantara, serta akses pangkalan data jurnal dan e-book ilmiah yang
                terbuka bagi seluruh masyarakat.
              </p>

              {/* Hero Catalog Search Form */}
              <form
                onSubmit={handleHeroSubmit}
                role="search"
                aria-label="Pencarian cepat katalog koleksi"
                className="mt-8 max-w-xl"
              >
                <label htmlFor="hero-catalog-search" className="sr-only">
                  Cari judul buku, pengarang, atau subjek
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-catalog-search"
                      type="search"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Cari judul buku, pengarang, atau subjek..."
                      className="w-full h-12 pl-10 pr-4 text-sm text-[#0F172A] bg-[#FAFBF9] border border-[#CBD5E1] rounded-md placeholder:text-[#64748B] focus:bg-white focus:border-[#14532D] transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-12 px-6 bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Cari Koleksi
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                  <span>Pencarian populer:</span>
                  {['Arsitektur Tropis', 'Jalur Rempah', 'Sastra Indonesia', 'Kebijakan Moneter'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => onSearchCatalog(term)}
                        className="text-[#14532D] hover:underline font-medium cursor-pointer"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </form>
            </div>

            {/* Right: Architectural Photography */}
            <div className="lg:col-span-6 flex">
              <figure className="w-full flex flex-col">
                <div className="flex-1 overflow-hidden rounded-lg border border-[#E2E8E4] bg-[#F3F5F4] min-h-[280px] lg:min-h-[420px]">
                  <SafeImage
                    src={LIBRARY_IMAGES.heroInterior}
                    alt="Ruang baca utama Perpustakaan Graha Pustaka dengan rak kayu ek dan pencahayaan alami"
                    className="w-full h-full object-cover"
                    fallbackTitle="Ruang Baca Utama Graha Pustaka"
                    fallbackSubtitle="Jl. Diponegoro No. 48, Menteng"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#64748B]">
                  Aula Baca Utama Lantai 1 — Kapasitas 140 kursi dengan akses koleksi terbuka.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Operational Utility Ribbon */}
        <div className="bg-[#F7F8F7] border-t border-[#E2E8E4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">Jam Operasional Hari Ini</p>
                <p className="font-mono text-xs font-medium text-[#0F172A] tabular-nums mt-0.5">
                  Senin–Jumat 08.00–20.00 WIB
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">Koleksi Terindeks</p>
                <p className="text-xs font-medium text-[#0F172A] tabular-nums mt-0.5">
                  48.200+ Eksemplar &amp; 85.000+ E-Book
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">Keanggotaan Publik</p>
                <p className="text-xs font-medium text-[#0F172A] mt-0.5">
                  Gratis untuk Umum &amp; Pelajar
                </p>
              </div>
            </div>
            <div className="flex items-center lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:text-[#166534] cursor-pointer"
              >
                Lihat Jadwal Lengkap &amp; Peta Lokasi
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kategori Koleksi */}
      <section className="py-16 bg-white border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Klasifikasi Subjek
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mt-1.5">
                Jelajahi Kategori Koleksi
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('katalog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Buka Katalog Lengkap
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BOOK_CATEGORIES.map((category, index) => {
              const count = books.filter((b) => b.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className="group text-left p-6 bg-[#FAFBF9] hover:bg-[#F2F7F4] border border-[#E2E8E4] hover:border-[#14532D]/40 rounded-lg transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      0{index + 1}.
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#0F172A] group-hover:text-[#14532D] mt-1 transition-colors">
                      {category}
                    </h3>
                    <p className="text-xs text-[#475569] mt-2 tabular-nums">
                      {count} judul terkurasi dalam katalog contoh
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#64748B] group-hover:text-[#14532D] group-hover:translate-x-0.5 transition-all mt-1 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Buku Populer & Rekomendasi */}
      <section className="py-16 bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Kurasi Pustakawan
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mt-1.5">
                Buku Populer &amp; Rekomendasi
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('katalog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Telusuri Semua Koleksi
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularBooks.map((book) => {
              const isAvailable = book.availableCopies > 0;
              return (
                <article
                  key={book.id}
                  className="group bg-white border border-[#E2E8E4] rounded-lg p-5 flex flex-col justify-between transition-colors hover:border-[#14532D]/40"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenBook(book.id)}
                      className="w-full text-left cursor-pointer"
                    >
                      <BookCover book={book} className="rounded-sm mb-4" />
                    </button>
                    <p className="text-xs text-[#64748B] truncate">
                      {book.category} · <span className="tabular-nums">{book.year}</span>
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-[#0F172A] mt-1.5 leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenBook(book.id)}
                        className="text-left hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {book.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#475569] mt-1">{book.author}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E2E8E4] flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isAvailable ? 'text-[#14532D]' : 'text-[#9A3412]'
                      }`}
                    >
                      {isAvailable ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span className="tabular-nums">
                        {isAvailable
                          ? `Tersedia (${book.availableCopies} eks.)`
                          : 'Sedang Dipinjam'}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenBook(book.id)}
                      className="text-xs font-semibold text-[#0F172A] hover:text-[#14532D] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Detail
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Layanan & E-Resources Highlight */}
      <section className="py-16 bg-white border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Pelayanan Pemustaka
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mt-1.5">
                Layanan Perpustakaan &amp; Akses Digital
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed mt-4">
                Selain ruang baca yang nyaman, Graha Pustaka menyediakan layanan pendampingan riset,
                pendaftaran keanggotaan daring, hingga akses jarak jauh ke jurnal terakreditasi.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('layanan')}
                  className="px-4 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Semua Layanan
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('e-resources')}
                  className="px-4 py-2.5 bg-white hover:bg-[#F3F5F4] text-[#0F172A] border border-[#CBD5E1] text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Buka E-Resources
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SERVICES_DATA.slice(0, 4).map((service) => (
                <div
                  key={service.id}
                  className="p-6 border border-[#E2E8E4] rounded-lg bg-white flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs text-[#14532D] font-medium">
                      {service.number}. {service.deskLocation}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#0F172A] mt-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mt-2">
                      {service.shortDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('layanan')}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:text-[#166534] cursor-pointer self-start"
                  >
                    Pelajari prosedur
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Berita & Kegiatan Terbaru + Ringkasan Jam Operasional */}
      <section className="py-16 bg-[#F7F8F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Warta &amp; Agenda
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mt-1.5">
                Berita dan Kegiatan Terbaru
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('berita')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Semua Berita &amp; Agenda
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lead Story */}
            <article className="lg:col-span-7 bg-white border border-[#E2E8E4] rounded-lg overflow-hidden">
              <div className="aspect-[16/10] bg-[#F3F5F4] border-b border-[#E2E8E4]">
                <SafeImage
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={featuredNews.title}
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs text-[#64748B]">
                  {featuredNews.category} · {featuredNews.date} · {featuredNews.readTime}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F172A] mt-2 leading-snug">
                  <button
                    type="button"
                    onClick={() => onOpenNews(featuredNews.id)}
                    className="text-left hover:text-[#14532D] transition-colors cursor-pointer"
                  >
                    {featuredNews.title}
                  </button>
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mt-3">
                  {featuredNews.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2E8E4]">
                  {featuredNews.eventDate && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D]">
                      <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {featuredNews.eventDate}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenNews(featuredNews.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#166534] cursor-pointer"
                  >
                    Baca Selengkapnya &amp; Daftar
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Secondary News & Operational Box */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E2E8E4] rounded-lg divide-y divide-[#E2E8E4]">
                {secondaryNews.map((item) => (
                  <article key={item.id} className="p-5">
                    <p className="text-xs text-[#64748B]">
                      {item.category} · {item.date}
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#0F172A] mt-1 leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenNews(item.id)}
                        className="text-left hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h4>
                    <p className="text-xs text-[#475569] mt-1.5 line-clamp-2">{item.summary}</p>
                  </article>
                ))}
              </div>

              {/* Operational Hours Summary */}
              <div className="bg-[#0F172A] text-white rounded-lg p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="font-serif text-lg font-semibold">Jam Layanan Gedung</h3>
                  <Compass className="w-4 h-4 text-[#CBE4D3]" aria-hidden="true" />
                </div>
                <dl className="space-y-2.5 text-xs">
                  {OPERATIONAL_HOURS.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#CBD5E1]">{row.day}</dt>
                      <dd className="font-mono text-white tabular-nums whitespace-nowrap">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
