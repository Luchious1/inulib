import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  ArrowRight,
  X,
  Check,
} from 'lucide-react';
import { LibraryService, SERVICES_DATA } from '../data/libraryData';
import { PageId } from '../types/navigation';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_DATA[0].id);
  const [activeModalService, setActiveModalService] = useState<LibraryService | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<{
    serviceTitle: string;
    ticketCode: string;
    name: string;
  } | null>(null);

  const activeService =
    SERVICES_DATA.find((s) => s.id === selectedServiceId) ?? SERVICES_DATA[0];

  const handleOpenAction = (service: LibraryService) => {
    if (service.actionType === 'circulation') {
      onNavigate('katalog');
      return;
    }
    if (service.actionType === 'digital') {
      onNavigate('e-resources');
      return;
    }
    setSubmittedTicket(null);
    setActiveModalService(service);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalService || !applicantName.trim() || !applicantEmail.trim()) return;
    const ticket = `GP-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      serviceTitle: activeModalService.title,
      ticketCode: ticket,
      name: applicantName.trim(),
    });
    setApplicantName('');
    setApplicantEmail('');
    setApplicantNote('');
  };

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header */}
      <section className="bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
            Standar Pelayanan Pemustaka
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2">
            Layanan Perpustakaan
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-2xl">
            Enam layanan inti perpustakaan yang dirancang untuk memudahkan akses bacaan,
            penelitian akademik, pendaftaran anggota, dan peningkatan literasi informasi masyarakat.
          </p>
        </div>
      </section>

      {/* Main Split: Service Index + Detail Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation List */}
          <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Daftar layanan">
            {SERVICES_DATA.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`w-full text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F2F7F4] border-[#14532D]/50'
                      : 'bg-white border-[#E2E8E4] hover:bg-[#FAFBF9]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-medium ${
                        isSelected ? 'text-[#14532D]' : 'text-[#64748B]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span className="text-xs text-[#64748B] truncate">{service.deskLocation}</span>
                  </div>
                  <h2
                    className={`font-serif text-xl font-semibold mt-1.5 ${
                      isSelected ? 'text-[#14532D]' : 'text-[#0F172A]'
                    }`}
                  >
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7 bg-[#FAFBF9] border border-[#E2E8E4] rounded-lg p-6 sm:p-8 lg:sticky lg:top-24">
            <p className="font-mono text-xs font-medium text-[#14532D]">
              Layanan {activeService.number} · Panduan &amp; Ketentuan
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mt-2">
              {activeService.title}
            </h2>
            <p className="text-base text-[#334155] leading-relaxed mt-4">
              {activeService.fullDesc}
            </p>

            {/* Operational Specs */}
            <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E2E8E4]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#64748B]">Lokasi Meja Layanan</dt>
                  <dd className="text-sm font-medium text-[#0F172A] mt-0.5">
                    {activeService.deskLocation}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#64748B]">Waktu Pelayanan</dt>
                  <dd className="text-sm font-medium text-[#0F172A] mt-0.5 tabular-nums">
                    {activeService.serviceHours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Persyaratan &amp; Ketentuan
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeService.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E2E8E4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#64748B]">Estimasi Penyelesaian</p>
                <p className="text-sm font-medium text-[#0F172A]">{activeService.processingTime}</p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenAction(activeService)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {activeService.ctaLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Request Modal */}
      {activeModalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/60 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E2E8E4] rounded-lg max-w-lg w-full p-6 sm:p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#14532D]">{activeModalService.number}. Layanan</p>
                <h3
                  id="service-modal-title"
                  className="font-serif text-2xl font-semibold text-[#0F172A] mt-1"
                >
                  {activeModalService.ctaLabel}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                aria-label="Tutup formulir"
                className="p-2 text-[#64748B] hover:text-[#0F172A] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedTicket ? (
              <div className="mt-6 p-5 bg-[#F2F7F4] border border-[#14532D]/30 rounded-lg space-y-3">
                <div className="inline-flex items-center gap-2 text-[#14532D] font-semibold text-sm">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Permohonan Layanan Diterima
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Terima kasih, <span className="font-semibold">{submittedTicket.name}</span>.
                  Permohonan untuk <span className="font-semibold">{submittedTicket.serviceTitle}</span>{' '}
                  telah tercatat dengan nomor rujukan{' '}
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {submittedTicket.ticketCode}
                  </span>
                  . Pustakawan kami akan menghubungi Anda melalui surel dalam jam operasional.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  className="mt-2 px-4 py-2 bg-[#14532D] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitRequest} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="srv-name" className="block text-xs font-medium text-[#334155] mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    id="srv-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="srv-email" className="block text-xs font-medium text-[#334155] mb-1">
                    Alamat Surel Aktif
                  </label>
                  <input
                    id="srv-email"
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="nama@contoh.id"
                    className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="srv-note" className="block text-xs font-medium text-[#334155] mb-1">
                    Keterangan / Topik yang Dibutuhkan
                  </label>
                  <textarea
                    id="srv-note"
                    rows={3}
                    value={applicantNote}
                    onChange={(e) => setApplicantNote(e.target.value)}
                    placeholder={
                      activeModalService.actionType === 'membership'
                        ? 'Tuliskan instansi/pekerjaan atau jenis keanggotaan (Umum / Pelajar / Peneliti)'
                        : 'Tuliskan topik penelitian, jadwal konsultasi yang diinginkan, atau jumlah peserta...'
                    }
                    className="w-full p-3.5 text-sm border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModalService(null)}
                    className="px-4 py-2 text-sm text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium rounded-md cursor-pointer"
                  >
                    Kirim Permohonan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
