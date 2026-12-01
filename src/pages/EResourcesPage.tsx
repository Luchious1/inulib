import React, { useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  Lock,
  Unlock,
  RotateCcw,
  X,
  Check,
  BookMarked,
} from 'lucide-react';
import {
  E_RESOURCES_DATA,
  EResourceItem,
  EResourceType,
} from '../data/libraryData';
import { PageId } from '../types/navigation';

interface EResourcesPageProps {
  onNavigate: (page: PageId) => void;
}

const RESOURCE_TYPES: ('Semua' | EResourceType)[] = [
  'Semua',
  'Jurnal Elektronik',
  'E-Book',
  'Repositori',
  'Database Ilmiah',
];

export const EResourcesPage: React.FC<EResourcesPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'Semua' | EResourceType>('Semua');
  const [accessFilter, setAccessFilter] = useState<'Semua' | 'Akses Terbuka' | 'Login Anggota'>(
    'Semua'
  );
  const [activeResource, setActiveResource] = useState<EResourceItem | null>(null);
  const [memberIdInput, setMemberIdInput] = useState('');
  const [memberVerified, setMemberVerified] = useState(false);

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return E_RESOURCES_DATA.filter((item) => {
      if (selectedType !== 'Semua' && item.type !== selectedType) return false;
      if (accessFilter !== 'Semua' && item.accessMode !== accessFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.provider.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, selectedType, accessFilter]);

  const resetFilters = () => {
    setQuery('');
    setSelectedType('Semua');
    setAccessFilter('Semua');
  };

  const handleOpenGateway = (item: EResourceItem) => {
    setMemberVerified(item.accessMode === 'Akses Terbuka');
    setMemberIdInput('');
    setActiveResource(item);
  };

  const handleVerifyMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberIdInput.trim()) return;
    setMemberVerified(true);
  };

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header */}
      <section className="bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
            Sumber Informasi Digital
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2">
            E-Resources &amp; Pangkalan Data Ilmiah
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-2xl">
            Akses terkurasi ke jurnal elektronik berpenelaahan sejawat, koleksi e-book akademik,
            repositori riset nasional, dan pangkalan data ilmiah.
          </p>

          {/* Search & Filters */}
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-8 relative">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="eresource-search" className="sr-only">
                Cari sumber e-resources
              </label>
              <input
                id="eresource-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama portal, penerbit, atau bidang ilmu..."
                className="w-full h-11 pl-10 pr-4 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#14532D]"
              />
            </div>

            <div className="lg:col-span-4">
              <label htmlFor="access-mode-select" className="sr-only">
                Filter mode akses
              </label>
              <select
                id="access-mode-select"
                value={accessFilter}
                onChange={(e) =>
                  setAccessFilter(e.target.value as 'Semua' | 'Akses Terbuka' | 'Login Anggota')
                }
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
              >
                <option value="Semua">Semua Mode Akses</option>
                <option value="Akses Terbuka">Akses Terbuka (Publik)</option>
                <option value="Login Anggota">Khusus Anggota Terdaftar</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {RESOURCE_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedType === type
                    ? 'bg-[#14532D] text-white'
                    : 'bg-white text-[#334155] border border-[#CBD5E1] hover:border-[#0F172A]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between gap-4 mb-6 text-xs text-[#475569]">
          <span className="tabular-nums font-medium text-[#0F172A]">
            Menampilkan {filteredResources.length} dari {E_RESOURCES_DATA.length} sumber digital
          </span>
          {(query || selectedType !== 'Semua' || accessFilter !== 'Semua') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Filter
            </button>
          )}
        </div>

        {filteredResources.length === 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="max-w-xl mx-auto text-center py-14 px-6 border border-[#E2E8E4] rounded-lg bg-[#FAFBF9]"
          >
            <BookMarked className="w-8 h-8 text-[#14532D] mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
              Sumber Digital Tidak Ditemukan
            </h2>
            <p className="text-sm text-[#475569] mt-2">
              Tidak ada pangkalan data atau jurnal yang cocok dengan kata kunci maupun filter yang
              Anda pilih.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-white text-sm font-medium rounded-md cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Tampilkan Semua E-Resources
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredResources.map((item) => {
              const isOpen = item.accessMode === 'Akses Terbuka';
              return (
                <article
                  key={item.id}
                  className="border border-[#E2E8E4] hover:border-[#14532D]/40 rounded-lg p-6 bg-white flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#475569]">
                        {item.type} · {item.provider}
                      </span>
                      <span className="font-mono text-[#0F172A] tabular-nums">
                        {item.titleCount}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-[#0F172A] mt-2">
                      {item.name}
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed mt-2.5">
                      {item.description}
                    </p>

                    <p className="mt-4 text-xs text-[#64748B]">
                      Cakupan: <span className="text-[#0F172A] font-medium">{item.coverage}</span> ·
                      Bidang: {item.subjects.join(' / ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8E4] flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isOpen ? 'text-[#14532D]' : 'text-[#1E3A8A]'
                      }`}
                    >
                      {isOpen ? (
                        <Unlock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      {item.accessMode}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenGateway(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Akses Sumber
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Interactive Access Gateway Modal */}
      {activeResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="eresource-modal-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/60 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E2E8E4] rounded-lg max-w-lg w-full p-6 sm:p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#64748B]">
                  {activeResource.type} · {activeResource.provider}
                </p>
                <h3
                  id="eresource-modal-title"
                  className="font-serif text-2xl font-semibold text-[#0F172A] mt-1"
                >
                  {activeResource.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                aria-label="Tutup gerbang akses"
                className="p-2 text-[#64748B] hover:text-[#0F172A] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 p-4 bg-[#F7F8F7] border border-[#E2E8E4] rounded-md text-xs text-[#334155] leading-relaxed">
              <p className="font-semibold text-[#0F172A] mb-1">Panduan Akses</p>
              <p>{activeResource.accessGuide}</p>
            </div>

            {!memberVerified ? (
              <form onSubmit={handleVerifyMember} className="mt-5 space-y-4">
                <p className="text-sm text-[#334155]">
                  Sumber ini memerlukan verifikasi nomor keanggotaan Graha Pustaka untuk akses
                  jarak jauh.
                </p>
                <div>
                  <label
                    htmlFor="member-proxy-id"
                    className="block text-xs font-medium text-[#334155] mb-1"
                  >
                    Nomor Kartu Anggota (Contoh: GP-2026-0419)
                  </label>
                  <input
                    id="member-proxy-id"
                    type="text"
                    required
                    value={memberIdInput}
                    onChange={(e) => setMemberIdInput(e.target.value)}
                    placeholder="GP-2026-XXXX"
                    className="w-full h-11 px-3.5 text-sm font-mono border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveResource(null);
                      onNavigate('layanan');
                    }}
                    className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                  >
                    Belum punya kartu anggota?
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Verifikasi &amp; Buka Akses
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="p-4 bg-[#F2F7F4] border border-[#14532D]/30 rounded-md flex items-center gap-2.5 text-xs font-semibold text-[#14532D]">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {activeResource.accessMode === 'Akses Terbuka'
                      ? 'Sumber akses terbuka siap ditelusuri.'
                      : 'Sesi anggota terverifikasi untuk akses jarak jauh.'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveResource(null)}
                    className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    Tutup
                  </button>
                  {activeResource.externalUrl.startsWith('http') ? (
                    <a
                      href={activeResource.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-md transition-colors"
                    >
                      Buka Portal {activeResource.provider}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveResource(null);
                        onNavigate('katalog');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-md cursor-pointer"
                    >
                      Telusuri di Katalog Digital
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
