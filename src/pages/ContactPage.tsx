import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Check,
  TrainFront,
  Bus,
  Bike,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, OPERATIONAL_HOURS } from '../data/libraryData';

interface ContactPageProps {
  initialTopic?: string;
  initialLibrarian?: string;
}

type TransitMode = 'krl' | 'transjakarta' | 'pribadi';

const TRANSIT_DETAILS: Record<
  TransitMode,
  { title: string; route: string; walkTime: string }
> = {
  krl: {
    title: 'KRL Commuter Line — Stasiun Gondangdia',
    route:
      'Turun di Stasiun Gondangdia (Lin Bogor), keluar melalui pintu selatan Jl. Cut Meutia, lalu berjalan ke arah timur menuju Jl. Diponegoro.',
    walkTime: '8 menit berjalan kaki (650 m)',
  },
  transjakarta: {
    title: 'TransJakarta — Halte Diponegoro / Proklamasi',
    route:
      'Gunakan Koridor 4 (Pulogadung–Dukuh Atas 2) atau rute pengumpan 4C, turun di Halte Diponegoro tepat 120 meter di sebelah barat gerbang perpustakaan.',
    walkTime: '2 menit berjalan kaki (120 m)',
  },
  pribadi: {
    title: 'Sepeda, Motor & Mobil (Ramah Difabel)',
    route:
      'Tersedia rak parkir sepeda terlindung di serambi depan, serta area parkir kendaraan di halaman samping dengan jalur landai akses kursi roda langsung menuju lift lobi.',
    walkTime: 'Akses langsung Jl. Diponegoro No. 48',
  },
};

export const ContactPage: React.FC<ContactPageProps> = ({
  initialTopic = '',
  initialLibrarian = '',
}) => {
  const [transitMode, setTransitMode] = useState<TransitMode>('krl');
  const [selectedLandmark, setSelectedLandmark] = useState<string>('Graha Pustaka');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    initialTopic || (initialLibrarian ? 'Konsultasi Pustakawan' : 'Pertanyaan Umum')
  );
  const [message, setMessage] = useState(
    initialLibrarian
      ? `Yth. ${initialLibrarian}, saya ingin menjadwalkan sesi konsultasi referensi pada:`
      : ''
  );
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialLibrarian) {
      setCategory('Konsultasi Pustakawan');
      setMessage(
        `Yth. ${initialLibrarian}, saya ingin menjadwalkan sesi konsultasi referensi/penelusuran informasi pada jadwal yang tersedia.`
      );
      setSubmittedRef(null);
    }
  }, [initialLibrarian]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const refNo = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(refNo);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header */}
      <section className="bg-[#F7F8F7] border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
            Informasi Kunjungan &amp; Korespondensi
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-2">
            Kontak dan Lokasi Perpustakaan
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-2xl">
            Hubungi tim layanan kami untuk pertanyaan keanggotaan, usulan pengadaan buku,
            kunjungan rombongan, atau penjadwalan konsultasi riset.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Top Grid: Contact Details + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Address, Contacts, Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-[#E2E8E4] rounded-lg p-6 bg-[#FAFBF9] space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                Detail Kontak Resmi
              </h2>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#14532D] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Alamat Gedung</dt>
                    <dd className="text-[#0F172A] font-medium mt-0.5">{CONTACT_INFO.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#14532D] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Telepon &amp; WhatsApp Layanan</dt>
                    <dd className="text-[#0F172A] font-mono text-xs tabular-nums mt-0.5">
                      {CONTACT_INFO.phone} · {CONTACT_INFO.whatsapp}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#14532D] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Surat Elektronik</dt>
                    <dd className="text-[#0F172A] mt-0.5">{CONTACT_INFO.email}</dd>
                    <dd className="text-[#475569] text-xs mt-0.5">
                      Referensi: {CONTACT_INFO.referenceEmail}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="border border-[#E2E8E4] rounded-lg p-6 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-[#0F172A]">Jam Operasional</h2>
              </div>
              <dl className="divide-y divide-[#E2E8E4] text-sm">
                {OPERATIONAL_HOURS.map((row) => (
                  <div key={row.day} className="py-3 flex flex-col gap-0.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-medium text-[#0F172A]">{row.day}</dt>
                      <dd className="font-mono text-xs font-semibold text-[#14532D] tabular-nums whitespace-nowrap">
                        {row.hours}
                      </dd>
                    </div>
                    <dd className="text-xs text-[#64748B]">{row.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Question / Feedback Form */}
          <div className="lg:col-span-7 border border-[#E2E8E4] rounded-lg p-6 sm:p-8 bg-white">
            <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
              Formulir Pertanyaan &amp; Saran
            </h2>
            <p className="text-sm text-[#475569] mt-1.5">
              Pesan Anda akan diteruskan langsung ke pustakawan penanggung jawab sesuai kategori
              pertanyaan.
            </p>

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 p-6 bg-[#F2F7F4] border border-[#14532D]/30 rounded-lg space-y-3"
              >
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Pesan Berhasil Dikirim
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Terima kasih telah menghubungi Perpustakaan Graha Pustaka. Pesan Anda tercatat
                  dengan nomor rujukan{' '}
                  <span className="font-mono font-semibold text-[#0F172A]">{submittedRef}</span>.
                  Balasan akan dikirimkan ke surel Anda maksimal 1 hari kerja.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-4 py-2 bg-[#14532D] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  Kirim Pesan Lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Alamat Surel
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@contoh.id"
                      className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Kategori Pesan
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md"
                  >
                    <option value="Pertanyaan Umum">Pertanyaan Umum &amp; Keanggotaan</option>
                    <option value="Konsultasi Pustakawan">Konsultasi Pustakawan / Referensi</option>
                    <option value="Usulan Koleksi">Usulan Pengadaan Buku Baru</option>
                    <option value="Kunjungan Rombongan">Permohonan Kunjungan Sekolah/Instansi</option>
                    <option value="Saran & Masukan">Saran Perbaikan Layanan &amp; Fasilitas</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Isi Pertanyaan atau Saran
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan, usulan judul buku, atau saran Anda secara jelas..."
                    className="w-full p-3.5 text-sm border border-[#CBD5E1] rounded-md"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <p className="text-xs text-[#64748B]">
                    Data Anda hanya digunakan untuk menindaklanjuti korespondensi layanan.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Kirim Pesan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom: Interactive Map & Public Transit Guide */}
        <section
          aria-labelledby="lokasi-peta-heading"
          className="pt-12 border-t border-[#E2E8E4] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-7 border border-[#E2E8E4] rounded-lg overflow-hidden bg-[#FAFBF9] flex flex-col">
            <div className="px-5 py-3.5 border-b border-[#E2E8E4] bg-white flex flex-wrap items-center justify-between gap-2">
              <h2 id="lokasi-peta-heading" className="font-serif text-lg font-semibold text-[#0F172A]">
                Peta Lokasi Kawasan Menteng
              </h2>
              <span className="font-mono text-xs text-[#64748B] tabular-nums">
                6.2001° S, 106.8424° E
              </span>
            </div>

            {/* Interactive Architectural Street Map (Zero fragile external iframe) */}
            <div className="relative flex-1 min-h-[300px] p-4 flex flex-col justify-between bg-[#F3F5F4]">
              <svg
                viewBox="0 0 640 320"
                role="img"
                aria-label="Peta skematis lokasi Perpustakaan Graha Pustaka di Jalan Diponegoro 48 Menteng"
                className="w-full h-auto rounded border border-[#E2E8E4] bg-[#FAFBF9]"
              >
                {/* City Blocks */}
                <rect x="20" y="20" width="170" height="105" rx="4" fill="#ECEFEA" />
                <rect x="220" y="20" width="180" height="105" rx="4" fill="#ECEFEA" />
                <rect x="430" y="20" width="190" height="105" rx="4" fill="#E3ECE5" />
                <rect x="20" y="165" width="170" height="135" rx="4" fill="#ECEFEA" />
                <rect x="220" y="165" width="180" height="135" rx="4" fill="#ECEFEA" />
                <rect x="430" y="165" width="190" height="135" rx="4" fill="#ECEFEA" />

                {/* Taman Suropati green park */}
                <circle cx="525" cy="72" r="34" fill="#CBE4D3" />
                <text
                  x="525"
                  y="76"
                  textAnchor="middle"
                  className="fill-[#14532D] text-[10px] font-sans font-semibold"
                >
                  Taman Suropati
                </text>

                {/* Main Roads */}
                <rect x="0" y="132" width="640" height="24" fill="#FFFFFF" stroke="#CBD5E1" />
                <rect x="196" y="0" width="20" height="320" fill="#FFFFFF" stroke="#CBD5E1" />
                <rect x="404" y="0" width="20" height="320" fill="#FFFFFF" stroke="#CBD5E1" />

                {/* Street Labels */}
                <text
                  x="310"
                  y="147"
                  textAnchor="middle"
                  className="fill-[#475569] text-[10px] font-mono"
                >
                  Jl. Pangeran Diponegoro
                </text>
                <text
                  x="206"
                  y="245"
                  textAnchor="middle"
                  transform="rotate(-90 206 245)"
                  className="fill-[#475569] text-[9px] font-mono"
                >
                  Jl. Teuku Umar
                </text>

                {/* Interactive Landmarks */}
                <g
                  onClick={() => {
                    setSelectedLandmark('Stasiun Gondangdia (8 mnt jalan kaki)');
                    setTransitMode('krl');
                  }}
                  className="cursor-pointer"
                >
                  <circle cx="95" cy="80" r="10" fill="#1E3A8A" />
                  <text
                    x="95"
                    y="104"
                    textAnchor="middle"
                    className="fill-[#0F172A] text-[10px] font-sans font-semibold"
                  >
                    St. Gondangdia
                  </text>
                </g>

                <g
                  onClick={() => {
                    setSelectedLandmark('Halte TransJakarta Diponegoro (120 m)');
                    setTransitMode('transjakarta');
                  }}
                  className="cursor-pointer"
                >
                  <rect x="234" y="136" width="16" height="16" rx="3" fill="#0F172A" />
                  <text
                    x="242"
                    y="180"
                    textAnchor="middle"
                    className="fill-[#0F172A] text-[10px] font-sans font-medium"
                  >
                    Halte Diponegoro
                  </text>
                </g>

                <g
                  onClick={() => setSelectedLandmark('Perpustakaan Graha Pustaka (Jl. Diponegoro 48)')}
                  className="cursor-pointer"
                >
                  <rect
                    x="295"
                    y="175"
                    width="95"
                    height="56"
                    rx="4"
                    fill="#14532D"
                    stroke="#0F172A"
                    strokeWidth="1.5"
                  />
                  <text
                    x="342"
                    y="200"
                    textAnchor="middle"
                    className="fill-white text-[10px] font-serif font-semibold"
                  >
                    Graha Pustaka
                  </text>
                  <text
                    x="342"
                    y="214"
                    textAnchor="middle"
                    className="fill-[#CBE4D3] text-[8px] font-mono"
                  >
                    No. 48
                  </text>
                </g>
              </svg>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
                <span>
                  Titik terpilih: <strong className="text-[#0F172A]">{selectedLandmark}</strong>
                </span>
                <span className="text-[#64748B]">Klik penanda pada peta untuk melihat rute</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#E2E8E4] rounded-lg p-6 bg-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#64748B]">
                Panduan Transportasi
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0F172A] mt-1">
                Akses Menuju Lokasi
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTransitMode('krl')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    transitMode === 'krl'
                      ? 'bg-[#14532D] text-white'
                      : 'bg-[#F3F5F4] text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  <TrainFront className="w-3.5 h-3.5" aria-hidden="true" />
                  KRL Commuter
                </button>
                <button
                  type="button"
                  onClick={() => setTransitMode('transjakarta')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    transitMode === 'transjakarta'
                      ? 'bg-[#14532D] text-white'
                      : 'bg-[#F3F5F4] text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  <Bus className="w-3.5 h-3.5" aria-hidden="true" />
                  TransJakarta
                </button>
                <button
                  type="button"
                  onClick={() => setTransitMode('pribadi')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    transitMode === 'pribadi'
                      ? 'bg-[#14532D] text-white'
                      : 'bg-[#F3F5F4] text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" aria-hidden="true" />
                  Sepeda &amp; Parkir
                </button>
              </div>

              <div className="mt-5 p-5 bg-[#FAFBF9] border border-[#E2E8E4] rounded-lg space-y-2.5">
                <h4 className="font-serif text-lg font-semibold text-[#0F172A]">
                  {TRANSIT_DETAILS[transitMode].title}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {TRANSIT_DETAILS[transitMode].route}
                </p>
                <p className="text-xs font-mono font-medium text-[#14532D] pt-1">
                  Estimasi tempuh: {TRANSIT_DETAILS[transitMode].walkTime}
                </p>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#64748B] border-t border-[#E2E8E4] pt-4">
              Seluruh area lobi, toilet lantai dasar, dan ruang baca lantai 1–3 dilengkapi akses
              lift dan jalur pemandu disabilitas.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
