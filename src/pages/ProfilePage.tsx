import React, { useState } from 'react';
import { Calendar, Mail, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  FACILITIES_DATA,
  HISTORY_TIMELINE,
  LIBRARIANS_DATA,
  LIBRARY_IMAGES,
  ORG_STRUCTURE,
} from '../data/libraryData';
import { SafeImage } from '../components/SafeImage';

interface ProfilePageProps {
  onConsultLibrarian: (librarianName: string) => void;
}

type ProfileSection = 'semua' | 'sejarah' | 'visi' | 'struktur' | 'pustakawan' | 'fasilitas';

export const ProfilePage: React.FC<ProfilePageProps> = ({ onConsultLibrarian }) => {
  const [activeTab, setActiveTab] = useState<ProfileSection>('semua');

  const showSection = (sec: ProfileSection) => activeTab === 'semua' || activeTab === sec;

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header */}
      <section className="bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
                Profil Institusi
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2">
                Tentang Perpustakaan Graha Pustaka
              </h1>
              <p className="text-base text-[#475569] leading-relaxed mt-3 max-w-2xl">
                Mengabdi sejak 1978 sebagai ruang temu pengetahuan yang inklusif, merawat warisan
                literasi cetak sekaligus membuka akses seluas-luasnya ke sumber ilmiah digital.
              </p>

              {/* Section Filter Tabs */}
              <div className="mt-7 flex flex-wrap gap-2">
                {(
                  [
                    { id: 'semua', label: 'Ringkasan Lengkap' },
                    { id: 'sejarah', label: 'Sejarah' },
                    { id: 'visi', label: 'Visi & Misi' },
                    { id: 'struktur', label: 'Struktur Organisasi' },
                    { id: 'pustakawan', label: 'Pustakawan' },
                    { id: 'fasilitas', label: 'Fasilitas' },
                  ] as { id: ProfileSection; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#14532D] text-white'
                        : 'bg-white text-[#334155] border border-[#CBD5E1] hover:border-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E8E4]">
                <SafeImage
                  src={LIBRARY_IMAGES.facilityHall}
                  alt="Paviliun Riset Tenang Lantai 2 Perpustakaan Graha Pustaka"
                  className="w-full h-full object-cover"
                  fallbackTitle="Paviliun Riset Tenang"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Sejarah Perpustakaan */}
        {showSection('sejarah') && (
          <section aria-labelledby="sejarah-heading">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Jejak Langkah
              </p>
              <h2 id="sejarah-heading" className="font-serif text-3xl font-semibold text-[#0F172A] mt-1">
                Sejarah Perpustakaan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {HISTORY_TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="p-6 border border-[#E2E8E4] rounded-lg bg-[#FAFBF9]"
                >
                  <p className="font-mono text-2xl font-semibold text-[#14532D] tabular-nums">
                    {item.year}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A] mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Visi dan Misi */}
        {showSection('visi') && (
          <section
            aria-labelledby="visi-heading"
            className="pt-12 border-t border-[#E2E8E4] grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Arah Institusi
              </p>
              <h2 id="visi-heading" className="font-serif text-3xl font-semibold text-[#0F172A] mt-1">
                Visi &amp; Misi
              </h2>
              <div className="mt-5 p-6 bg-[#F2F7F4] border border-[#14532D]/20 rounded-lg">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#14532D]">
                  Visi 2030
                </p>
                <p className="font-serif text-xl text-[#0F172A] leading-relaxed mt-2">
                  “Menjadi pusat literasi, riset publik, dan pelestarian pengetahuan Nusantara yang
                  terbuka, terpercaya, dan mudah diakses oleh setiap lapisan masyarakat.”
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#64748B] mb-4">
                Misi Strategis
              </p>
              <ol className="divide-y divide-[#E2E8E4] border-y border-[#E2E8E4]">
                {[
                  'Menyediakan koleksi cetak dan digital yang relevan, akurat, serta diperbarui secara berkala.',
                  'Menyelenggarakan layanan sirkulasi, referensi, dan penelusuran informasi berbasis standar kualitas tinggi.',
                  'Mengembangkan program literasi informasi untuk menumbuhkan budaya membaca dan berpikir kritis di masyarakat.',
                  'Menjamin aksesibilitas fisik maupun digital yang ramah bagi penyandang disabilitas dan seluruh kelompok usia.',
                ].map((misi, idx) => (
                  <li key={misi} className="py-4 flex items-start gap-4 text-sm sm:text-base text-[#334155]">
                    <span className="font-mono text-xs font-semibold text-[#14532D] mt-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{misi}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Struktur Organisasi */}
        {showSection('struktur') && (
          <section aria-labelledby="struktur-heading" className="pt-12 border-t border-[#E2E8E4]">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Tata Kelola
              </p>
              <h2
                id="struktur-heading"
                className="font-serif text-3xl font-semibold text-[#0F172A] mt-1"
              >
                Struktur Organisasi
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ORG_STRUCTURE.map((unit, idx) => (
                <div
                  key={unit.unit}
                  className={`p-6 rounded-lg border ${
                    idx === 0
                      ? 'bg-[#0F172A] text-white border-[#0F172A] md:col-span-2 lg:col-span-3'
                      : 'bg-white border-[#E2E8E4]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-medium opacity-80">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{idx === 0 ? 'Pimpinan Institusi' : `Bidang 0${idx}`}</span>
                  </div>
                  <h3
                    className={`font-serif text-xl font-semibold mt-2 ${
                      idx === 0 ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {unit.unit}
                  </h3>
                  <p
                    className={`text-sm font-medium mt-1 ${
                      idx === 0 ? 'text-[#CBE4D3]' : 'text-[#14532D]'
                    }`}
                  >
                    {unit.lead}
                  </p>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      idx === 0 ? 'text-[#CBD5E1]' : 'text-[#475569]'
                    }`}
                  >
                    {unit.scope}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Informasi Pustakawan */}
        {showSection('pustakawan') && (
          <section aria-labelledby="pustakawan-heading" className="pt-12 border-t border-[#E2E8E4]">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Tim Kurator &amp; Layanan
              </p>
              <h2
                id="pustakawan-heading"
                className="font-serif text-3xl font-semibold text-[#0F172A] mt-1"
              >
                Informasi Pustakawan
              </h2>
              <p className="text-sm text-[#475569] mt-2">
                Pustakawan kami siap mendampingi penelusuran sumber riset, rujukan bibliografi,
                hingga pelatihan literasi informasi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LIBRARIANS_DATA.map((lib) => (
                <article
                  key={lib.id}
                  className="p-6 border border-[#E2E8E4] rounded-lg bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#14532D] text-white font-serif font-semibold flex items-center justify-center shrink-0">
                        {lib.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-[#0F172A] leading-snug">
                          {lib.name}
                        </h3>
                        <p className="text-xs text-[#14532D] font-medium mt-0.5">{lib.role}</p>
                      </div>
                    </div>

                    <p className="text-xs text-[#64748B] mt-4">
                      Keahlian: <span className="text-[#334155]">{lib.expertise.join(' · ')}</span>
                    </p>

                    <div className="mt-3 space-y-1.5 text-xs text-[#475569]">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">{lib.schedule}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                        <span>{lib.email}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onConsultLibrarian(lib.name)}
                    className="mt-5 pt-4 border-t border-[#E2E8E4] inline-flex items-center justify-between w-full text-xs font-semibold text-[#14532D] hover:text-[#166534] cursor-pointer"
                  >
                    <span>Jadwalkan Konsultasi</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Fasilitas Perpustakaan */}
        {showSection('fasilitas') && (
          <section aria-labelledby="fasilitas-heading" className="pt-12 border-t border-[#E2E8E4]">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Sarana &amp; Ruang Baca
              </p>
              <h2
                id="fasilitas-heading"
                className="font-serif text-3xl font-semibold text-[#0F172A] mt-1"
              >
                Fasilitas Perpustakaan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACILITIES_DATA.map((fac) => (
                <article
                  key={fac.id}
                  className="border border-[#E2E8E4] rounded-lg overflow-hidden bg-white flex flex-col"
                >
                  {fac.image && (
                    <div className="aspect-[16/10] bg-[#F3F5F4] border-b border-[#E2E8E4]">
                      <SafeImage
                        src={fac.image}
                        alt={fac.name}
                        className="w-full h-full object-cover"
                        fallbackTitle={fac.name}
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono text-[#14532D] tabular-nums">
                        {fac.floor} · {fac.capacity}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#0F172A] mt-1.5">
                        {fac.name}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed mt-2">
                        {fac.description}
                      </p>
                    </div>
                    <ul className="mt-5 pt-4 border-t border-[#E2E8E4] space-y-1.5">
                      {fac.amenities.map((am) => (
                        <li key={am} className="flex items-center gap-2 text-xs text-[#334155]">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#14532D] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
