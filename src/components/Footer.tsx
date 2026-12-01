import React from 'react';
import { PageId } from '../types/navigation';
import { CONTACT_INFO, OPERATIONAL_HOURS } from '../data/libraryData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F172A] text-white border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Kolom 1: Identitas */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="font-serif text-2xl font-semibold tracking-tight text-white hover:text-[#CBE4D3] transition-colors cursor-pointer text-left"
            >
              Graha Pustaka
            </button>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Pusat pengetahuan, pelestarian arsip, dan layanan literasi terbuka bagi masyarakat,
              pelajar, dan peneliti.
            </p>
            <p className="text-xs text-[#94A3B8]">
              {CONTACT_INFO.address}
            </p>
          </div>

          {/* Kolom 2: Navigasi Halaman */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#94A3B8] mb-4">
              Navigasi Portal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'beranda', label: 'Beranda' },
                  { id: 'katalog', label: 'Katalog Koleksi' },
                  { id: 'layanan', label: 'Layanan Perpustakaan' },
                  { id: 'e-resources', label: 'E-Resources' },
                  { id: 'profil', label: 'Profil Perpustakaan' },
                  { id: 'berita', label: 'Berita & Kegiatan' },
                  { id: 'kontak', label: 'Kontak & Lokasi' },
                ] as { id: PageId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Jam Operasional */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#94A3B8] mb-4">
              Jam Operasional
            </h3>
            <dl className="space-y-2.5 text-sm">
              {OPERATIONAL_HOURS.map((item) => (
                <div key={item.day} className="flex flex-col">
                  <dt className="text-[#94A3B8] text-xs">{item.day}</dt>
                  <dd className="text-[#F8FAFC] font-mono text-xs tabular-nums mt-0.5">
                    {item.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Kolom 4: Kontak Langsung */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#94A3B8] mb-4">
              Kontak Resmi
            </h3>
            <dl className="space-y-3 text-sm text-[#CBD5E1]">
              <div>
                <dt className="text-xs text-[#94A3B8]">Telepon Meja Layanan</dt>
                <dd className="font-mono text-xs tabular-nums text-white mt-0.5">
                  {CONTACT_INFO.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Surel Umum</dt>
                <dd className="text-white mt-0.5">{CONTACT_INFO.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Surel Referensi &amp; Riset</dt>
                <dd className="text-white mt-0.5">{CONTACT_INFO.referenceEmail}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="mt-5 inline-flex items-center px-4 py-2 text-xs font-medium bg-[#14532D] hover:bg-[#166534] text-white rounded-md transition-colors cursor-pointer"
            >
              Kirim Pertanyaan / Saran
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1E293B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>&copy; 2026 Perpustakaan Graha Pustaka. Seluruh hak cipta dilindungi.</p>
          <p>Terakreditasi A · Standar Layanan Perpustakaan Nasional</p>
        </div>
      </div>
    </footer>
  );
};
