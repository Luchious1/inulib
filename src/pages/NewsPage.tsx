import React, { useMemo, useState } from 'react';
import {
  Search,
  Calendar,
  MapPin,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Check,
  Newspaper,
} from 'lucide-react';
import { NEWS_DATA, NewsItem } from '../data/libraryData';
import { SafeImage } from '../components/SafeImage';

interface NewsPageProps {
  selectedNewsId?: string;
  onSelectNews: (newsId?: string) => void;
}

type NewsCategoryFilter = 'Semua' | NewsItem['category'];

const NEWS_CATEGORIES: NewsCategoryFilter[] = [
  'Semua',
  'Kegiatan',
  'Artikel Literasi',
  'Pengumuman',
  'Dokumentasi',
];

export const NewsPage: React.FC<NewsPageProps> = ({ selectedNewsId, onSelectNews }) => {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategoryFilter>('Semua');
  const [query, setQuery] = useState('');
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [participantName, setParticipantName] = useState('');
  const [participantEmail, setParticipantEmail] = useState('');

  const activeArticle = useMemo(
    () => NEWS_DATA.find((n) => n.id === selectedNewsId),
    [selectedNewsId]
  );

  const filteredNews = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_DATA.filter((item) => {
      if (selectedCategory !== 'Semua' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const handleRegisterEvent = (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    if (!participantName.trim() || !participantEmail.trim()) return;
    setRegisteredEventIds((prev) => (prev.includes(eventId) ? prev : [...prev, eventId]));
    setParticipantName('');
    setParticipantEmail('');
  };

  // Article / Event Reader View
  if (activeArticle) {
    const isEvent = activeArticle.category === 'Kegiatan';
    const isRegistered = registeredEventIds.includes(activeArticle.id);

    return (
      <div className="bg-white min-h-[75vh]">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            type="button"
            onClick={() => onSelectNews(undefined)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:text-[#166534] mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Kembali ke Berita &amp; Kegiatan
          </button>

          <header className="pb-8 border-b border-[#E2E8E4]">
            <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-3 leading-tight">
              {activeArticle.title}
            </h1>
            <p className="text-sm text-[#475569] mt-3">Oleh {activeArticle.author}</p>
          </header>

          {activeArticle.image && (
            <figure className="my-8">
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#E2E8E4] bg-[#F3F5F4]">
                <SafeImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeArticle.title}
                />
              </div>
              {activeArticle.imageCaption && (
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#64748B]">
                  {activeArticle.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Editorial Body with optimal reading measure */}
          <div className="mt-8 max-w-2xl space-y-5 text-base sm:text-[17px] text-[#1E293B] leading-[1.8]">
            {activeArticle.content.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#14532D] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Event Registration Box if Kegiatan */}
          {isEvent && activeArticle.eventDate && (
            <section
              aria-labelledby="event-reg-heading"
              className="mt-12 p-6 sm:p-8 bg-[#F7F8F7] border border-[#E2E8E4] rounded-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-6 space-y-3">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
                    Informasi Pelaksanaan
                  </p>
                  <h2
                    id="event-reg-heading"
                    className="font-serif text-2xl font-semibold text-[#0F172A]"
                  >
                    Pendaftaran Peserta Kegiatan
                  </h2>
                  <div className="space-y-2 text-sm text-[#334155] pt-2">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#14532D] shrink-0" aria-hidden="true" />
                      <span>{activeArticle.eventDate}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#14532D] shrink-0" aria-hidden="true" />
                      <span>{activeArticle.eventLocation}</span>
                    </p>
                    {typeof activeArticle.eventSeatsRemaining === 'number' && (
                      <p className="text-xs text-[#475569] tabular-nums pt-1">
                        Sisa kuota tersedia:{' '}
                        <span className="font-semibold text-[#0F172A]">
                          {isRegistered
                            ? activeArticle.eventSeatsRemaining - 1
                            : activeArticle.eventSeatsRemaining}{' '}
                          kursi
                        </span>{' '}
                        (Gratis untuk umum)
                      </p>
                    )}
                  </div>
                </div>

                <div className="md:col-span-6">
                  {isRegistered ? (
                    <div className="p-5 bg-[#F2F7F4] border border-[#14532D]/30 rounded-md space-y-2">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D]">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Kursi Berhasil Dipesan
                      </div>
                      <p className="text-xs text-[#334155] leading-relaxed">
                        Konfirmasi kehadiran dan pengingat jadwal telah dikirim ke surel Anda.
                        Silakan hadir 15 menit sebelum acara dimulai.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => handleRegisterEvent(e, activeArticle.id)}
                      className="space-y-3"
                    >
                      <div>
                        <label
                          htmlFor="event-name"
                          className="block text-xs font-medium text-[#334155] mb-1"
                        >
                          Nama Peserta
                        </label>
                        <input
                          id="event-name"
                          type="text"
                          required
                          value={participantName}
                          onChange={(e) => setParticipantName(e.target.value)}
                          placeholder="Nama lengkap Anda"
                          className="w-full h-10 px-3 text-sm bg-white border border-[#CBD5E1] rounded-md"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="event-email"
                          className="block text-xs font-medium text-[#334155] mb-1"
                        >
                          Alamat Surel
                        </label>
                        <input
                          id="event-email"
                          type="email"
                          required
                          value={participantEmail}
                          onChange={(e) => setParticipantEmail(e.target.value)}
                          placeholder="peserta@contoh.id"
                          className="w-full h-10 px-3 text-sm bg-white border border-[#CBD5E1] rounded-md"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full h-10 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        Daftar Kegiatan Ini
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </section>
          )}
        </article>
      </div>
    );
  }

  // News & Events Listing
  return (
    <div className="bg-white min-h-[75vh]">
      <section className="bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
            Warta, Agenda &amp; Publikasi
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2">
            Berita dan Kegiatan Perpustakaan
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-2xl">
            Ikuti agenda lokakarya literasi, bedah buku, pengumuman layanan terbaru, artikel
            literasi informasi, serta dokumentasi kegiatan publik.
          </p>

          <div className="mt-7 flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {NEWS_CATEGORIES.map((cat) => (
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

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="news-search" className="sr-only">
                Cari berita dan kegiatan
              </label>
              <input
                id="news-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari berita atau agenda..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#CBD5E1] rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredNews.length === 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="max-w-xl mx-auto text-center py-14 px-6 border border-[#E2E8E4] rounded-lg bg-[#FAFBF9]"
          >
            <Newspaper className="w-8 h-8 text-[#14532D] mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
              Berita atau Kegiatan Tidak Ditemukan
            </h2>
            <p className="text-sm text-[#475569] mt-2">
              Tidak ada warta yang sesuai dengan kata kunci atau kategori pilihan Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('Semua');
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-white text-sm font-medium rounded-md cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <article
                key={item.id}
                className="border border-[#E2E8E4] hover:border-[#14532D]/40 rounded-lg overflow-hidden bg-white flex flex-col justify-between transition-colors"
              >
                <div>
                  {item.image && (
                    <div className="aspect-[16/10] bg-[#F3F5F4] border-b border-[#E2E8E4]">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        fallbackTitle={item.title}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs text-[#64748B]">
                      {item.category} · {item.date} · {item.readTime}
                    </p>
                    <h2 className="font-serif text-xl font-semibold text-[#0F172A] mt-2 leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectNews(item.id)}
                        className="text-left hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed mt-2.5">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#E2E8E4] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B] truncate">{item.author}</span>
                  <button
                    type="button"
                    onClick={() => onSelectNews(item.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {item.category === 'Kegiatan' ? 'Detail & Daftar' : 'Baca Artikel'}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
