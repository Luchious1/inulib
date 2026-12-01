import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  ArrowLeft,
  SlidersHorizontal,
  Copy,
  Check,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import {
  BOOK_CATEGORIES,
  BookCategory,
  BookItem,
  COLLECTION_TYPES,
  CollectionType,
} from '../data/libraryData';
import { BookCover } from '../components/BookCover';

interface CatalogPageProps {
  books: BookItem[];
  selectedBookId?: string;
  initialQuery?: string;
  initialCategory?: string;
  onSelectBook: (bookId?: string) => void;
  onReserveBook: (bookId: string) => void;
  reservedBookIds: string[];
}

type SortOption = 'popular' | 'title-asc' | 'year-desc' | 'year-asc';

export const CatalogPage: React.FC<CatalogPageProps> = ({
  books,
  selectedBookId,
  initialQuery = '',
  initialCategory = 'Semua',
  onSelectBook,
  onReserveBook,
  reservedBookIds,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'Semua');
  const [selectedType, setSelectedType] = useState<string>('Semua');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [reserveName, setReserveName] = useState('');
  const [reserveCardNo, setReserveCardNo] = useState('');
  const [showReserveForm, setShowReserveForm] = useState(false);

  const selectedBook = useMemo(
    () => books.find((b) => b.id === selectedBookId),
    [books, selectedBookId]
  );

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = books.filter((book) => {
      if (selectedCategory !== 'Semua' && book.category !== selectedCategory) return false;
      if (selectedType !== 'Semua' && book.collectionType !== selectedType) return false;
      if (onlyAvailable && book.availableCopies <= 0) return false;

      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        (book.subtitle && book.subtitle.toLowerCase().includes(q)) ||
        book.author.toLowerCase().includes(q) ||
        book.publisher.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q) ||
        book.callNumber.toLowerCase().includes(q) ||
        book.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    if (sortBy === 'title-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title, 'id'));
    } else if (sortBy === 'year-desc') {
      sorted.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'year-asc') {
      sorted.sort((a, b) => a.year - b.year);
    } else {
      sorted.sort((a, b) => Number(b.isPopular) - Number(a.isPopular));
    }
    return sorted;
  }, [books, searchQuery, selectedCategory, selectedType, onlyAvailable, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedType('Semua');
    setOnlyAvailable(false);
    setSortBy('popular');
  };

  const handleCopyCitation = (book: BookItem) => {
    const citation = `${book.author} (${book.year}). ${book.title}. ${book.publisher}. ISBN ${book.isbn}.`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(citation).catch(() => {});
    }
    setCopiedId(book.id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  // Detail View for a Single Book
  if (selectedBook) {
    const isReserved = reservedBookIds.includes(selectedBook.id);
    const isAvailable = selectedBook.availableCopies > 0;
    const relatedBooks = books
      .filter((b) => b.id !== selectedBook.id && b.category === selectedBook.category)
      .slice(0, 3);

    const handleReserveSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!reserveName.trim() || !reserveCardNo.trim()) return;
      onReserveBook(selectedBook.id);
      setShowReserveForm(false);
      setReserveName('');
      setReserveCardNo('');
    };

    return (
      <div className="bg-white min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <button
              type="button"
              onClick={() => {
                setShowReserveForm(false);
                onSelectBook(undefined);
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:text-[#166534] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Kembali ke Katalog Koleksi
            </button>
          </nav>

          {/* Book Accession Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="bg-[#FAFBF9] border border-[#E2E8E4] rounded-lg p-6">
                <BookCover book={selectedBook} size="lg" className="rounded-sm mx-auto max-w-xs" />
                <div className="mt-5 pt-4 border-t border-[#E2E8E4] flex items-center justify-between text-xs text-[#475569]">
                  <span>Nomor Panggil</span>
                  <span className="font-mono font-medium text-[#0F172A]">
                    {selectedBook.callNumber}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                {selectedBook.category} · {selectedBook.collectionType}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2 leading-tight">
                {selectedBook.title}
              </h1>
              {selectedBook.subtitle && (
                <p className="text-lg text-[#475569] mt-2 leading-snug">{selectedBook.subtitle}</p>
              )}

              {/* Availability & Action Strip */}
              <div className="mt-6 p-5 bg-[#F7F8F7] border border-[#E2E8E4] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${
                      isAvailable ? 'text-[#14532D]' : 'text-[#9A3412]'
                    }`}
                  >
                    {isAvailable ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span className="tabular-nums">
                      {isAvailable
                        ? `Tersedia — ${selectedBook.availableCopies} dari ${selectedBook.totalCopies} eksemplar di rak`
                        : `Sedang Dipinjam (0 dari ${selectedBook.totalCopies} eksemplar tersedia)`}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-1">{selectedBook.shelfLocation}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {isReserved ? (
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F2F7F4] border border-[#14532D]/30 text-[#14532D] text-xs font-semibold rounded-md">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Reservasi Tercatat
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!isAvailable || selectedBook.collectionType === 'Koleksi Referensi'}
                      onClick={() => setShowReserveForm((prev) => !prev)}
                      className="px-4 py-2.5 bg-[#14532D] hover:bg-[#166534] disabled:bg-[#CBD5E1] disabled:text-[#475569] disabled:cursor-not-allowed text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {selectedBook.collectionType === 'Koleksi Referensi'
                        ? 'Baca di Ruang Referensi'
                        : isAvailable
                        ? 'Reservasi Peminjaman'
                        : 'Tidak Tersedia'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyCitation(selectedBook)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#F3F5F4] text-[#0F172A] border border-[#CBD5E1] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedId === selectedBook.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                        Sitasi Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Salin Sitasi (APA)
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Inline Reservation Form */}
              {showReserveForm && (
                <form
                  onSubmit={handleReserveSubmit}
                  className="mt-4 p-5 bg-white border border-[#14532D]/40 rounded-lg space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-[#0F172A]">
                      Formulir Reservasi Koleksi
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowReserveForm(false)}
                      className="text-xs text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                  <p className="text-xs text-[#475569]">
                    Buku yang direservasi akan disiapkan di Meja Sirkulasi Lantai 1 selama 2×24 jam.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="res-name" className="block text-xs font-medium text-[#334155] mb-1">
                        Nama Lengkap Pemustaka
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={reserveName}
                        onChange={(e) => setReserveName(e.target.value)}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-card" className="block text-xs font-medium text-[#334155] mb-1">
                        Nomor Kartu Anggota
                      </label>
                      <input
                        id="res-card"
                        type="text"
                        required
                        value={reserveCardNo}
                        onChange={(e) => setReserveCardNo(e.target.value)}
                        placeholder="Contoh: GP-2026-0419"
                        className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-md"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Konfirmasi Reservasi
                  </button>
                </form>
              )}

              {/* Synopsis */}
              <div className="mt-8">
                <h2 className="font-serif text-xl font-semibold text-[#0F172A]">Sinopsis Koleksi</h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed max-w-prose">
                  {selectedBook.synopsis}
                </p>
              </div>

              {/* Bibliographic Accession Metadata Grid */}
              <div className="mt-8 pt-8 border-t border-[#E2E8E4]">
                <h2 className="font-serif text-xl font-semibold text-[#0F172A] mb-4">
                  Detail Bibliografi
                </h2>
                <dl className="divide-y divide-[#E2E8E4] border-y border-[#E2E8E4] text-sm">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-[#64748B]">Pengarang / Penyunting</dt>
                    <dd className="sm:col-span-2 font-medium text-[#0F172A]">{selectedBook.author}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-[#64748B]">Penerbit &amp; Tahun Terbit</dt>
                    <dd className="sm:col-span-2 text-[#0F172A] tabular-nums">
                      {selectedBook.publisher}, {selectedBook.year}
                      {selectedBook.edition ? ` (${selectedBook.edition})` : ''}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-[#64748B]">ISBN</dt>
                    <dd className="sm:col-span-2 font-mono text-[#0F172A] tabular-nums">
                      {selectedBook.isbn}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-[#64748B]">Nomor Panggil (DDC)</dt>
                    <dd className="sm:col-span-2 font-mono text-[#0F172A]">
                      {selectedBook.callNumber}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-[#64748B]">Bahasa &amp; Kolasi</dt>
                    <dd className="sm:col-span-2 text-[#0F172A] tabular-nums">
                      {selectedBook.language} · {selectedBook.pages} halaman
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-[#64748B]">Subjek Terkait</dt>
                    <dd className="sm:col-span-2 flex flex-wrap gap-x-3 gap-y-1">
                      {selectedBook.subjects.map((subj) => (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => {
                            setSearchQuery(subj);
                            onSelectBook(undefined);
                          }}
                          className="text-[#14532D] hover:underline font-medium cursor-pointer"
                        >
                          {subj}
                        </button>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Related Books */}
          {relatedBooks.length > 0 && (
            <section className="mt-16 pt-12 border-t border-[#E2E8E4]">
              <h2 className="font-serif text-2xl font-semibold text-[#0F172A] mb-6">
                Koleksi Serupa di Subjek {selectedBook.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedBooks.map((rel) => (
                  <article
                    key={rel.id}
                    className="border border-[#E2E8E4] rounded-lg p-5 flex gap-4 items-start bg-[#FAFBF9]"
                  >
                    <div className="w-20 shrink-0">
                      <BookCover book={rel} size="sm" className="rounded-sm" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#64748B] tabular-nums">{rel.year}</p>
                      <h3 className="font-serif text-base font-semibold text-[#0F172A] mt-1 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectBook(rel.id)}
                          className="text-left hover:text-[#14532D] cursor-pointer"
                        >
                          {rel.title}
                        </button>
                      </h3>
                      <p className="text-xs text-[#475569] mt-1 truncate">{rel.author}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Catalog Listing View
  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header Banner */}
      <section className="bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
            OPAC · Penelusuran Terintegrasi
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2">
            Katalog Koleksi Perpustakaan
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-2xl">
            Cari berdasarkan judul, nama pengarang, subjek, penerbit, atau nomor panggil untuk
            memeriksa ketersediaan buku cetak, e-book, dan koleksi referensi.
          </p>

          {/* Search & Sort Controls */}
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-6 relative">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search-input" className="sr-only">
                Cari koleksi buku
              </label>
              <input
                id="catalog-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik judul, pengarang, subjek, atau ISBN..."
                className="w-full h-11 pl-10 pr-4 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#14532D]"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="catalog-type-select" className="sr-only">
                Jenis Koleksi
              </label>
              <select
                id="catalog-type-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
              >
                <option value="Semua">Semua Jenis Koleksi</option>
                {COLLECTION_TYPES.map((type: CollectionType) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="catalog-sort-select" className="sr-only">
                Urutkan hasil
              </label>
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full h-11 px-3 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
              >
                <option value="popular">Urutkan: Rekomendasi Populer</option>
                <option value="title-asc">Urutkan: Judul (A–Z)</option>
                <option value="year-desc">Urutkan: Tahun Terbit Terbaru</option>
                <option value="year-asc">Urutkan: Tahun Terbit Terlama</option>
              </select>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('Semua')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'Semua'
                  ? 'bg-[#14532D] text-white'
                  : 'bg-white text-[#334155] border border-[#CBD5E1] hover:border-[#0F172A]'
              }`}
            >
              Semua Kategori
            </button>
            {BOOK_CATEGORIES.map((cat: BookCategory) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#14532D] text-white'
                    : 'bg-white text-[#334155] border border-[#CBD5E1] hover:border-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Filter Meta Bar */}
          <div className="mt-5 pt-4 border-t border-[#E2E8E4] flex flex-wrap items-center justify-between gap-4 text-xs text-[#475569]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="tabular-nums font-medium text-[#0F172A]">
                Menampilkan {filteredBooks.length} dari {books.length} koleksi
              </span>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="w-4 h-4 accent-[#14532D] rounded"
                />
                <span>Hanya tampilkan yang tersedia sekarang</span>
              </label>
            </div>

            {(searchQuery ||
              selectedCategory !== 'Semua' ||
              selectedType !== 'Semua' ||
              onlyAvailable) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Grid or Empty Notification */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredBooks.length === 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="max-w-xl mx-auto text-center py-14 px-6 border border-[#E2E8E4] rounded-lg bg-[#FAFBF9]"
          >
            <div className="w-12 h-12 rounded-full bg-[#F2F7F4] text-[#14532D] flex items-center justify-center mx-auto mb-4">
              <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
              Koleksi Tidak Ditemukan
            </h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Pencarian{' '}
              {searchQuery ? (
                <span className="font-semibold text-[#0F172A]">"{searchQuery}"</span>
              ) : (
                'dengan kombinasi filter saat ini'
              )}{' '}
              tidak cocok dengan koleksi di katalog kami. Periksa ejaan kata kunci atau atur ulang
              filter kategori.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Tampilkan Semua Koleksi
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => {
              const isAvailable = book.availableCopies > 0;
              return (
                <article
                  key={book.id}
                  className="group border border-[#E2E8E4] hover:border-[#14532D]/40 rounded-lg p-5 bg-white flex flex-col justify-between transition-colors"
                >
                  <div className="flex gap-5 items-start">
                    <button
                      type="button"
                      onClick={() => onSelectBook(book.id)}
                      className="w-28 shrink-0 cursor-pointer"
                      aria-label={`Lihat detail ${book.title}`}
                    >
                      <BookCover book={book} size="sm" className="rounded-sm" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#64748B]">
                        {book.category} · {book.collectionType}
                      </p>
                      <h2 className="font-serif text-lg font-semibold text-[#0F172A] mt-1 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectBook(book.id)}
                          className="text-left hover:text-[#14532D] transition-colors cursor-pointer"
                        >
                          {book.title}
                        </button>
                      </h2>
                      <p className="text-sm text-[#334155] mt-1">{book.author}</p>
                      <p className="text-xs text-[#64748B] mt-1 tabular-nums">
                        {book.publisher} · {book.year}
                      </p>
                      <p className="text-[11px] font-mono text-[#64748B] mt-2">
                        {book.callNumber}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E2E8E4] flex items-center justify-between gap-3">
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
                          ? `Tersedia (${book.availableCopies}/${book.totalCopies} eks.)`
                          : 'Sedang Dipinjam'}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectBook(book.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#14532D] bg-[#F2F7F4] hover:bg-[#E4EFE8] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Detail Koleksi
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
