export type BookCategory =
  | 'Sains & Teknologi'
  | 'Sastra & Humaniora'
  | 'Sejarah & Nusantara'
  | 'Ekonomi & Kebijakan'
  | 'Arsitektur & Desain'
  | 'Referensi & Ensiklopedia';

export type CollectionType = 'Buku Cetak' | 'E-Book' | 'Koleksi Referensi';

export interface BookItem {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  publisher: string;
  year: number;
  isbn: string;
  callNumber: string;
  category: BookCategory;
  collectionType: CollectionType;
  language: string;
  pages: number;
  shelfLocation: string;
  totalCopies: number;
  availableCopies: number;
  isPopular: boolean;
  synopsis: string;
  subjects: string[];
  coverImage?: string;
  plateTone: 'forest' | 'navy' | 'parchment' | 'slate' | 'bronze' | 'charcoal';
  edition?: string;
}

export interface LibraryService {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deskLocation: string;
  serviceHours: string;
  processingTime: string;
  requirements: string[];
  ctaLabel: string;
  actionType: 'membership' | 'reference' | 'circulation' | 'digital' | 'research' | 'literacy';
}

export type EResourceType =
  | 'Jurnal Elektronik'
  | 'E-Book'
  | 'Repositori'
  | 'Database Ilmiah';

export interface EResourceItem {
  id: string;
  name: string;
  provider: string;
  type: EResourceType;
  accessMode: 'Akses Terbuka' | 'Login Anggota';
  coverage: string;
  subjects: string[];
  description: string;
  accessGuide: string;
  externalUrl: string;
  titleCount: string;
}

export interface LibrarianProfile {
  id: string;
  name: string;
  role: string;
  division: string;
  expertise: string[];
  schedule: string;
  email: string;
  initials: string;
}

export interface LibraryFacility {
  id: string;
  name: string;
  floor: string;
  capacity: string;
  description: string;
  amenities: string[];
  image?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Kegiatan' | 'Artikel Literasi' | 'Pengumuman' | 'Dokumentasi';
  date: string;
  readTime: string;
  author: string;
  summary: string;
  content: string[];
  image?: string;
  imageCaption?: string;
  eventDate?: string;
  eventLocation?: string;
  eventSeatsRemaining?: number;
  isFeatured?: boolean;
}

export const LIBRARY_IMAGES = {
  heroInterior: '/src/assets/images/hero_library_interior_1796133304459.jpg',
  facilityHall: '/src/assets/images/library_facility_hall_1796133304212.jpg',
  coverNusantara: '/src/assets/images/book_cover_nusantara_1796133305594.jpg',
  coverScience: '/src/assets/images/book_cover_science_1796133305675.jpg',
  coverLiterature: '/src/assets/images/book_cover_literature_1796133306933.jpg',
  newsWorkshop: '/src/assets/images/news_literacy_workshop_1796133306376.jpg',
} as const;

export const BOOK_CATEGORIES: BookCategory[] = [
  'Sains & Teknologi',
  'Sastra & Humaniora',
  'Sejarah & Nusantara',
  'Ekonomi & Kebijakan',
  'Arsitektur & Desain',
  'Referensi & Ensiklopedia',
];

export const COLLECTION_TYPES: CollectionType[] = [
  'Buku Cetak',
  'E-Book',
  'Koleksi Referensi',
];

export const BOOKS_DATA: BookItem[] = [
  {
    id: 'bk-01',
    title: 'Arsitektur Tropis & Ruang Publik Nusantara',
    subtitle: 'Menelusuri Adaptasi Iklim dan Tata Kota dari Abad ke-19 hingga Kontemporer',
    author: 'Prof. Ir. Gunawan Tjahjono, Ph.D.',
    publisher: 'Penerbit Pustaka Cendekia',
    year: 2024,
    isbn: '978-623-418-092-3',
    callNumber: '720.9598 TJA a',
    category: 'Arsitektur & Desain',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 412,
    shelfLocation: 'Lantai 2 · Rak R-14B',
    totalCopies: 5,
    availableCopies: 3,
    isPopular: true,
    synopsis:
      'Monograf komprehensif ini mengkaji bagaimana tradisi bangunan kayu, ventilasi silang, dan alun-alun Nusantara berdialog dengan prinsip arsitektur modern berkelanjutan. Dilengkapi gambar terukur, studi kasus 28 bangunan publik di Jawa, Sumatra, dan Sulawesi, serta catatan konservasi cagar budaya.',
    subjects: ['Arsitektur Tropis', 'Tata Kota Indonesia', 'Konservasi Bangunan', 'Ruang Publik'],
    coverImage: LIBRARY_IMAGES.coverNusantara,
    plateTone: 'forest',
    edition: 'Edisi Revisi Kedua',
  },
  {
    id: 'bk-02',
    title: 'Geometries of Knowledge: Patterns of Thought in the Digital Age',
    subtitle: 'Information Architecture, Algorithmic Reasoning, and Epistemic Systems',
    author: 'Elizabeth J. Reed',
    publisher: 'Archipelago University Press',
    year: 2025,
    isbn: '978-0-98412-651-8',
    callNumber: '001.4 REE g',
    category: 'Sains & Teknologi',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Inggris',
    pages: 348,
    shelfLocation: 'Lantai 3 · Rak S-04A',
    totalCopies: 4,
    availableCopies: 2,
    isPopular: true,
    synopsis:
      'Karya ini menelaah pergeseran cara manusia mengklasifikasikan, memvalidasi, dan menemukan pengetahuan sejak era ensiklopedia cetak hingga sistem temu balik informasi modern dan kecerdasan komputasional.',
    subjects: ['Ilmu Informasi', 'Epistemologi Digital', 'Sistem Klasifikasi', 'Komputasi'],
    coverImage: LIBRARY_IMAGES.coverScience,
    plateTone: 'navy',
    edition: 'Cetakan Pertama',
  },
  {
    id: 'bk-03',
    title: 'Gema Kata: Antologi Esai & Sastra Modern Indonesia',
    subtitle: 'Kumpulan Pemikiran Kebudayaan 1950–2020',
    author: 'Siti Rukmini & Budi Darmawan (Ed.)',
    publisher: 'Balai Sastra Nusantara',
    year: 2023,
    isbn: '978-602-881-443-9',
    callNumber: '899.221 RUK g',
    category: 'Sastra & Humaniora',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 528,
    shelfLocation: 'Lantai 2 · Rak H-08C',
    totalCopies: 6,
    availableCopies: 4,
    isPopular: true,
    synopsis:
      'Antologi terkurasi yang menghimpun 42 esai kritik sastra, catatan harian sastrawan, dan naskah pidato kebudayaan yang membentuk percakapan intelektual Indonesia modern.',
    subjects: ['Sastra Indonesia', 'Kritik Sastra', 'Esai Kebudayaan', 'Humaniora'],
    coverImage: LIBRARY_IMAGES.coverLiterature,
    plateTone: 'parchment',
    edition: 'Edisi Kuratorial',
  },
  {
    id: 'bk-04',
    title: 'Jalur Rempah dan Jaringan Niaga Maritim Nusantara',
    subtitle: 'Pelabuhan Kosmopolitan Abad XV–XVII',
    author: 'Dr. Hendra Wijaya Kusuma',
    publisher: 'Penerbit Ombak & Graha Press',
    year: 2024,
    isbn: '978-623-254-710-2',
    callNumber: '959.801 KUS j',
    category: 'Sejarah & Nusantara',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 386,
    shelfLocation: 'Lantai 2 · Rak N-02A',
    totalCopies: 4,
    availableCopies: 1,
    isPopular: true,
    synopsis:
      'Berdasarkan arsip pelayaran, peta portolan, dan kronik lokal, buku ini merekonstruksi peran bandar-bandar seperti Malaka, Banten, Makassar, dan Ternate dalam perdagangan rempah global.',
    subjects: ['Sejarah Maritim', 'Jalur Rempah', 'Sejarah Nusantara', 'Perdagangan Kuno'],
    plateTone: 'bronze',
    edition: 'Cetakan Ketiga',
  },
  {
    id: 'bk-05',
    title: 'Ekonomi Politik Transisi Energi di Asia Tenggara',
    subtitle: 'Kebijakan Fiskal, Infrastruktur Jaringan, dan Keadilan Sosial',
    author: 'Dr. Ratna Sari Dewi, M.Sc.',
    publisher: 'Lembaga Kajian Kebijakan Publik',
    year: 2025,
    isbn: '978-623-710-334-1',
    callNumber: '333.79 DEW e',
    category: 'Ekonomi & Kebijakan',
    collectionType: 'E-Book',
    language: 'Bahasa Indonesia',
    pages: 294,
    shelfLocation: 'Koleksi Digital · Repositori EPUB/PDF',
    totalCopies: 10,
    availableCopies: 8,
    isPopular: false,
    synopsis:
      'Analisis mendalam mengenai tantangan pembiayaan dekarbonisasi, peran badan usaha milik negara, dan desain insentif energi terbarukan bagi negara berkembang di kawasan ASEAN.',
    subjects: ['Ekonomi Energi', 'Kebijakan Publik', 'Transisi Hijau', 'Asia Tenggara'],
    plateTone: 'forest',
  },
  {
    id: 'bk-06',
    title: 'Rekayasa Data & Sistem Terdistribusi Skala Besar',
    subtitle: 'Prinsip Konsistensi, Pemrosesan Aliran Data, dan Ketahanan Sistem',
    author: 'Andi Pratama Putra, M.Kom.',
    publisher: 'Informatika Akademika',
    year: 2024,
    isbn: '978-623-552-109-4',
    callNumber: '005.74 PUT r',
    category: 'Sains & Teknologi',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 460,
    shelfLocation: 'Lantai 3 · Rak S-11B',
    totalCopies: 3,
    availableCopies: 0,
    isPopular: false,
    synopsis:
      'Panduan teknis berbahasa Indonesia yang membahas arsitektur basis data modern, replikasi terdistribusi, partisi, dan pemrosesan data real-time untuk praktisi maupun mahasiswa teknik informatika.',
    subjects: ['Rekayasa Data', 'Sistem Terdistribusi', 'Basis Data', 'Ilmu Komputer'],
    plateTone: 'navy',
  },
  {
    id: 'bk-07',
    title: 'Ensiklopedia Manuskrip & Aksara Daerah Indonesia',
    subtitle: 'Katalog Deskriptif Naskah Kuno Jawa, Sunda, Bugis, dan Melayu',
    author: 'Tim Filologi Nasional',
    publisher: 'Pusat Dokumentasi & Arsip',
    year: 2022,
    isbn: '978-602-119-880-5',
    callNumber: 'R 091.09598 TIM e',
    category: 'Referensi & Ensiklopedia',
    collectionType: 'Koleksi Referensi',
    language: 'Bahasa Indonesia',
    pages: 680,
    shelfLocation: 'Lantai 1 · Ruang Referensi Khusus R-01',
    totalCopies: 2,
    availableCopies: 2,
    isPopular: false,
    synopsis:
      'Koleksi rujukan standar yang memuat transliterasi pilihan, sejarah aksara daerah, teknik pelestarian lontar dan daluang, serta indeks lokasi penyimpanan naskah di Indonesia.',
    subjects: ['Filologi', 'Manuskrip Nusantara', 'Aksara Tradisional', 'Ensiklopedia'],
    plateTone: 'charcoal',
    edition: 'Edisi Referensi (Baca di Tempat)',
  },
  {
    id: 'bk-08',
    title: 'Filsafat Ilmu & Metodologi Penelitian Kualitatif',
    subtitle: 'Pendekatan Fenomenologi, Etnografi, dan Studi Kasus',
    author: 'Prof. Dr. Bambang Suryadi',
    publisher: 'Kencana Wacana',
    year: 2023,
    isbn: '978-623-384-221-7',
    callNumber: '001.42 SUR f',
    category: 'Sastra & Humaniora',
    collectionType: 'E-Book',
    language: 'Bahasa Indonesia',
    pages: 318,
    shelfLocation: 'Koleksi Digital · Portal Anggota',
    totalCopies: 15,
    availableCopies: 14,
    isPopular: false,
    synopsis:
      'Buku pegangan peneliti dan mahasiswa pascasarjana dalam merancang penelitian kualitatif yang etis, tervalidasi, dan berakar kuat pada landasan filsafat ilmu.',
    subjects: ['Metodologi Penelitian', 'Filsafat Ilmu', 'Penelitian Kualitatif', 'Akademik'],
    plateTone: 'slate',
  },
  {
    id: 'bk-09',
    title: 'Tipografi Editorial & Tata Letak Publikasi Ilmiah',
    subtitle: 'Keterbacaan, Grid Modular, dan Standar Penerbitan',
    author: 'Clara Tanuwijaya, M.Ds.',
    publisher: 'Studio Grafika Bandung',
    year: 2024,
    isbn: '978-623-901-512-0',
    callNumber: '686.22 TAN t',
    category: 'Arsitektur & Desain',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 256,
    shelfLocation: 'Lantai 2 · Rak R-16A',
    totalCopies: 3,
    availableCopies: 2,
    isPopular: false,
    synopsis:
      'Membedah anatomi huruf, hierarki visual halaman buku, proporsi margin klasik, hingga penerapan tipografi responsif pada media baca layar elektronik.',
    subjects: ['Tipografi', 'Desain Editorial', 'Penerbitan', 'Komunikasi Visual'],
    plateTone: 'parchment',
  },
  {
    id: 'bk-10',
    title: 'Kamus Besar Istilah Hukum Tata Negara & Administrasi',
    subtitle: 'Edisi Pembaruan Regulasi dan Yurisprudensi',
    author: 'Dr. Bagus Santoso, S.H., M.H.',
    publisher: 'Balai Pustaka Hukum',
    year: 2025,
    isbn: '978-623-440-118-9',
    callNumber: 'R 342.03 SAN k',
    category: 'Referensi & Ensiklopedia',
    collectionType: 'Koleksi Referensi',
    language: 'Bahasa Indonesia',
    pages: 540,
    shelfLocation: 'Lantai 1 · Ruang Referensi R-04',
    totalCopies: 2,
    availableCopies: 2,
    isPopular: false,
    synopsis:
      'Kamus referensi yang memuat lebih dari 3.200 entri istilah hukum tata negara, otonomi daerah, dan peradilan administrasi beserta rujukan pasal peraturan terkait.',
    subjects: ['Hukum Tata Negara', 'Kamus Hukum', 'Administrasi Publik', 'Referensi'],
    plateTone: 'navy',
  },
  {
    id: 'bk-11',
    title: 'Sejarah Sosial Kota Jakarta: Dari Weltevreden ke Metropolitan',
    subtitle: 'Transformasi Permukiman, Transportasi, dan Warga Kota',
    author: 'Dr. Rahmawati Halim',
    publisher: 'Komunitas Sejarah Kota',
    year: 2021,
    isbn: '978-602-774-902-3',
    callNumber: '959.822 HAL s',
    category: 'Sejarah & Nusantara',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 374,
    shelfLocation: 'Lantai 2 · Rak N-05C',
    totalCopies: 4,
    availableCopies: 3,
    isPopular: false,
    synopsis:
      'Mengulas perubahan lanskap sosial kawasan Menteng, Gondangdia, Senen, dan Kota Tua dari masa kolonial akhir hingga era urbanisasi cepat pasca-kemerdekaan.',
    subjects: ['Sejarah Jakarta', 'Sejarah Perkotaan', 'Sosiologi Kota', 'Cagar Budaya'],
    plateTone: 'bronze',
  },
  {
    id: 'bk-12',
    title: 'Kebijakan Moneter dan Stabilitas Sistem Keuangan Modern',
    subtitle: 'Pelajaran dari Krisis Global hingga Era Aset Digital',
    author: 'Haryanto Wibowo, Ph.D.',
    publisher: 'Penerbit Ekonomi Nusantara',
    year: 2024,
    isbn: '978-623-612-088-6',
    callNumber: '332.46 WIB k',
    category: 'Ekonomi & Kebijakan',
    collectionType: 'Buku Cetak',
    language: 'Bahasa Indonesia',
    pages: 402,
    shelfLocation: 'Lantai 3 · Rak E-07B',
    totalCopies: 3,
    availableCopies: 1,
    isPopular: false,
    synopsis:
      'Membahas mekanisme transmisi suku bunga, pengawasan makroprudensial, inklusi keuangan, serta implikasi mata uang digital bank sentral bagi stabilitas moneter.',
    subjects: ['Ekonomi Moneter', 'Stabilitas Keuangan', 'Bank Sentral', 'Ekonomi Makro'],
    plateTone: 'charcoal',
  },
];

export const SERVICES_DATA: LibraryService[] = [
  {
    id: 'srv-sirkulasi',
    number: '01',
    title: 'Layanan Sirkulasi',
    shortDesc:
      'Peminjaman mandiri, pengembalian, perpanjangan masa pinjam, dan reservasi koleksi cetak.',
    fullDesc:
      'Layanan sirkulasi memfasilitasi pemustaka terdaftar untuk meminjam hingga 5 judul buku cetak selama 14 hari kalender, dengan opsi perpanjangan 1 kali selama 7 hari apabila buku tidak sedang direservasi anggota lain. Pengembalian dapat dilakukan melalui konter petugas maupun kotak pengembalian mandiri (book drop) 24 jam di serambi gedung.',
    deskLocation: 'Lantai 1 · Meja Sirkulasi Utama',
    serviceHours: 'Senin–Jumat 08.00–19.30 · Sabtu 09.00–15.30 WIB',
    processingTime: 'Langsung selesai (1–3 menit via mesin mandiri)',
    requirements: [
      'Kartu Anggota Graha Pustaka aktif (fisik atau QR di ponsel)',
      'Tidak memiliki tunggakan keterlambatan aktif',
      'Koleksi bertanda "Referensi" hanya dibaca di ruang baca',
    ],
    ctaLabel: 'Ajukan Reservasi Buku',
    actionType: 'circulation',
  },
  {
    id: 'srv-referensi',
    number: '02',
    title: 'Layanan Referensi',
    shortDesc:
      'Bimbingan penggunaan koleksi rujukan, ensiklopedia, peta, dan konsultasi sumber primer.',
    fullDesc:
      'Pustakawan referensi siap membantu mahasiswa, peneliti, dan masyarakat umum dalam menemukan sumber rujukan faktual, verifikasi bibliografi, serta pemanfaatan koleksi langka dan arsip khusus yang tersimpan di ruang referensi.',
    deskLocation: 'Lantai 1 · Ruang Referensi & Arsip',
    serviceHours: 'Senin–Jumat 08.30–17.00 WIB',
    processingTime: 'Konsultasi langsung atau janji temu 1×24 jam',
    requirements: [
      'Mengisi buku kunjungan Ruang Referensi',
      'Membawa topik atau pertanyaan penelitian yang spesifik',
      'Menitipkan tas di loker sebelum mengakses koleksi langka',
    ],
    ctaLabel: 'Jadwalkan Konsultasi Referensi',
    actionType: 'reference',
  },
  {
    id: 'srv-keanggotaan',
    number: '03',
    title: 'Layanan Keanggotaan',
    shortDesc:
      'Pendaftaran anggota baru secara gratis, pembaruan kartu digital, dan aktivasi akses jarak jauh.',
    fullDesc:
      'Keanggotaan Graha Pustaka terbuka gratis bagi seluruh warga negara Indonesia dan peneliti mancanegara yang berdomisili sementara. Kartu anggota terintegrasi dengan portal akses E-Resources jarak jauh (remote access) dan sistem peminjaman buku cetak.',
    deskLocation: 'Lantai 1 · Pusat Layanan Anggota & Online',
    serviceHours: 'Senin–Sabtu selama jam operasional',
    processingTime: 'Aktivasi akun 10 menit',
    requirements: [
      'Kartu Tanda Penduduk (KTP) / Kartu Pelajar / Paspor yang berlaku',
      'Alamat email aktif untuk verifikasi akun digital',
      'Mengisi formulir pendaftaran anggota',
    ],
    ctaLabel: 'Daftar Anggota Sekarang',
    actionType: 'membership',
  },
  {
    id: 'srv-digital',
    number: '04',
    title: 'Layanan Perpustakaan Digital',
    shortDesc:
      'Akses jarak jauh ke ribuan e-book, jurnal elektronik terkurasi, dan stasiun komputer baca.',
    fullDesc:
      'Menyediakan infrastruktur akses koleksi digital baik di dalam gedung melalui 24 stasiun kerja berkecepatan tinggi maupun dari rumah menggunakan kredensial anggota. Mendukung format baca EPUB, PDF ramah pembaca layar (screen-reader friendly), dan perangkat lunak manajemen sitasi.',
    deskLocation: 'Lantai 3 · Paviliun Digital & Portal Web',
    serviceHours: 'Portal Digital 24 Jam · Stasiun Kerja sesuai jam gedung',
    processingTime: 'Akses instan setelah login anggota',
    requirements: [
      'Akun anggota Graha Pustaka yang sudah terverifikasi',
      'Perangkat pribadi atau menggunakan komputer stasiun di Lantai 3',
      'Mematuhi ketentuan hak cipta dan penggunaan wajar akademik',
    ],
    ctaLabel: 'Aktifkan Akses Digital',
    actionType: 'digital',
  },
  {
    id: 'srv-penelusuran',
    number: '05',
    title: 'Layanan Penelusuran Informasi',
    shortDesc:
      'Bantuan pencarian literatur sistematis, paket informasi terseleksi (SDI), dan sitasi ilmiah.',
    fullDesc:
      'Ditujukan bagi peneliti, jurnalis, dan penyusun kebijakan yang membutuhkan kompilasi daftar pustaka terstruktur berdasarkan kata kunci spesifik dari berbagai pangkalan data ilmiah nasional maupun internasional yang dilanggan perpustakaan.',
    deskLocation: 'Lantai 2 · Meja Layanan Riset',
    serviceHours: 'Senin–Jumat 09.00–16.30 WIB',
    processingTime: 'Daftar literatur dikirim dalam 2–3 hari kerja',
    requirements: [
      'Menyertakan rumusan topik, rentang tahun terbit, dan bahasa sumber',
      'Maksimal 2 permohonan penelusuran aktif per bulan per anggota',
    ],
    ctaLabel: 'Minta Bantuan Penelusuran',
    actionType: 'research',
  },
  {
    id: 'srv-literasi',
    number: '06',
    title: 'Layanan Literasi Informasi',
    shortDesc:
      'Kelas pelatihan evaluasi sumber berita, penulisan akademik, dan penggunaan Zotero/Mendeley.',
    fullDesc:
      'Program pelatihan berkala bagi sekolah, perguruan tinggi, komunitas, maupun individu untuk meningkatkan kecakapan mengevaluasi kredibilitas informasi, menghindari plagiarisme, dan mengelola referensi riset secara efektif.',
    deskLocation: 'Lantai 2 · Auditorium Literasi & Ruang Kelas',
    serviceHours: 'Jadwal kelas rutin setiap Rabu & Sabtu',
    processingTime: 'Konfirmasi jadwal kelompok 3 hari kerja',
    requirements: [
      'Pendaftaran individu melalui halaman Berita & Kegiatan',
      'Untuk rombongan sekolah/instansi minimal 15 peserta dengan surat permohonan',
    ],
    ctaLabel: 'Ajukan Kelas Literasi',
    actionType: 'literacy',
  },
];

export const E_RESOURCES_DATA: EResourceItem[] = [
  {
    id: 'er-01',
    name: 'Garuda (Garba Rujukan Digital)',
    provider: 'Kemendikbudristek RI',
    type: 'Jurnal Elektronik',
    accessMode: 'Akses Terbuka',
    coverage: '2008 – Sekarang',
    subjects: ['Multidisiplin', 'Jurnal Indonesia', 'Terakreditasi SINTA'],
    description:
      'Portal pengindeksan publikasi ilmiah nasional yang menghimpun ribuan artikel jurnal terakreditasi dan prosiding konferensi dari perguruan tinggi seluruh Indonesia.',
    accessGuide:
      'Dapat diakses langsung tanpa login khusus. Gunakan filter tahun dan peringkat SINTA untuk memprioritaskan jurnal terakreditasi.',
    externalUrl: 'https://garuda.kemdikbud.go.id/',
    titleCount: '18.400+ Jurnal',
  },
  {
    id: 'er-02',
    name: 'Repositori Karya Ilmiah Graha Pustaka',
    provider: 'Divisi Repositori Graha Pustaka',
    type: 'Repositori',
    accessMode: 'Akses Terbuka',
    coverage: '1995 – Sekarang',
    subjects: ['Kajian Nusantara', 'Arsip Kebijakan', 'Monograf Lokal'],
    description:
      'Koleksi digital terkurasi yang menyimpan laporan penelitian hibah, naskah seminar, direktori arsip foto sejarah kota, dan monograf terbitan internal.',
    accessGuide:
      'Seluruh dokumen berformat PDF/A siap unduh dengan metadata standar Dublin Core dan lisensi Creative Commons.',
    externalUrl: '#repositori-lokal',
    titleCount: '12.650 Dokumen',
  },
  {
    id: 'er-03',
    name: 'DOAJ (Directory of Open Access Journals)',
    provider: 'DOAJ Foundation',
    type: 'Database Ilmiah',
    accessMode: 'Akses Terbuka',
    coverage: '2003 – Sekarang',
    subjects: ['Sains', 'Kedokteran', 'Sosial Humaniora', 'Teknologi'],
    description:
      'Direktori independen yang mengindeks lebih dari 20.000 jurnal ilmiah berpenelaahan sejawat (peer-reviewed) dengan akses penuh secara terbuka di seluruh dunia.',
    accessGuide:
      'Gunakan pencarian lanjutan berdasarkan ISSN, subjek, atau negara penerbit untuk mengunduh teks lengkap secara gratis.',
    externalUrl: 'https://doaj.org/',
    titleCount: '20.500+ Jurnal',
  },
  {
    id: 'er-04',
    name: 'Perpusnas E-Resources & iPusnas',
    provider: 'Perpustakaan Nasional RI',
    type: 'E-Book',
    accessMode: 'Login Anggota',
    coverage: 'Koleksi Aktif 2026',
    subjects: ['Sastra', 'Pendidikan', 'Sains Populer', 'Referensi Umum'],
    description:
      'Layanan terintegrasi yang menyediakan akses ke puluhan ribu judul e-book populer, terbitan akademik, serta langganan jurnal internasional seperti ProQuest dan Gale.',
    accessGuide:
      'Anggota Graha Pustaka dapat masuk menggunakan nomor keanggotaan terverifikasi atau akun Perpusnas yang tertaut.',
    externalUrl: 'https://e-resources.perpusnas.go.id/',
    titleCount: '85.000+ E-Book',
  },
  {
    id: 'er-05',
    name: 'JSTOR Open & Archival Collections',
    provider: 'ITHAKA / JSTOR',
    type: 'Database Ilmiah',
    accessMode: 'Login Anggota',
    coverage: '1880 – 2025',
    subjects: ['Sejarah', 'Antropologi', 'Seni & Arsitektur', 'Filsafat'],
    description:
      'Pangkalan data arsip jurnal akademik terkemuka dalam bidang humaniora, ilmu sosial, dan kajian Asia Tenggara dengan arsip terbitan historis beresolusi tinggi.',
    accessGuide:
      'Tersedia akses penuh dari jaringan Wi-Fi gedung Graha Pustaka maupun via gerbang proxy anggota jarak jauh.',
    externalUrl: 'https://www.jstor.org/',
    titleCount: '2.800+ Jurnal Arsip',
  },
  {
    id: 'er-06',
    name: 'Neliti — Repositori Kebijakan & Riset Indonesia',
    provider: 'Neliti Indonesia',
    type: 'Repositori',
    accessMode: 'Akses Terbuka',
    coverage: '2010 – Sekarang',
    subjects: ['Ekonomi', 'Kebijakan Publik', 'Kesehatan Masyarakat', 'Hukum'],
    description:
      'Pangkalan data riset yang mengumpulkan makalah kebijakan, laporan lembaga riset independen, serta dataset sosial ekonomi Indonesia.',
    accessGuide:
      'Klik tautan akses untuk mencari laporan kebijakan menurut kementerian, lembaga riset, atau topik spesifik.',
    externalUrl: 'https://www.neliti.com/id/',
    titleCount: '340.000+ Dokumen',
  },
  {
    id: 'er-07',
    name: 'OpenStax & MIT OpenCourseWare Textbooks',
    provider: 'Rice University & MIT',
    type: 'E-Book',
    accessMode: 'Akses Terbuka',
    coverage: 'Edisi Kurikulum 2022–2026',
    subjects: ['Matematika', 'Fisika', 'Ekonomi', 'Ilmu Komputer'],
    description:
      'Koleksi buku ajar perguruan tinggi berlisensi terbuka yang telah ditinjau secara ketat oleh akademisi untuk mahasiswa dan pembelajar mandiri.',
    accessGuide:
      'Seluruh buku ajar dapat dibaca secara daring maupun diunduh dalam format PDF tanpa batasan jumlah salinan.',
    externalUrl: 'https://openstax.org/',
    titleCount: '70+ Buku Ajar Utama',
  },
  {
    id: 'er-08',
    name: 'Brill Southeast Asian Studies Online',
    provider: 'Brill Academic Publishers',
    type: 'Jurnal Elektronik',
    accessMode: 'Login Anggota',
    coverage: '1990 – Sekarang',
    subjects: ['Studi Asia Tenggara', 'Linguistik', 'Filologi', 'Sejarah Kolonial'],
    description:
      'Koleksi jurnal dan monograf ilmiah khusus kajian Asia Tenggara, sejarah maritim Nusantara, dan kajian kebudayaan Austronesia.',
    accessGuide:
      'Diperlukan autentikasi keanggotaan Graha Pustaka untuk mengakses teks lengkap artikel dan bab buku.',
    externalUrl: 'https://brill.com/',
    titleCount: '420+ Judul Khusus',
  },
];

export const HISTORY_TIMELINE = [
  {
    year: '1978',
    title: 'Pendirian Balai Baca Masyarakat',
    description:
      'Berdiri sebagai ruang baca komunitas di kawasan Menteng dengan koleksi awal 3.500 buku sastra, sejarah, dan terbitan berkala nasional.',
  },
  {
    year: '1998',
    title: 'Otomasi Katalog & Sistem DDC',
    description:
      'Mengadopsi sistem klasifikasi Desimal Dewey (DDC) terkomputerisasi dan merintis katalog daring lokal pertama bagi peneliti perguruan tinggi.',
  },
  {
    year: '2014',
    title: 'Peresmian Gedung Hijau Graha Pustaka',
    description:
      'Renovasi arsitektural berkonsep pencahayaan alami dan efisiensi energi, menambah paviliun riset tenang serta auditorium literasi berkapasitas 120 kursi.',
  },
  {
    year: '2024',
    title: 'Ekosistem Perpustakaan Digital Terpadu',
    description:
      'Meluncurkan portal akses jarak jauh untuk 85.000+ e-book dan jurnal terakreditasi serta layanan peminjaman mandiri berbasis RFID.',
  },
];

export const ORG_STRUCTURE = [
  {
    unit: 'Kepala Perpustakaan',
    lead: 'Dr. Kartika Widyaningsih, M.Lib.',
    scope: 'Kebijakan strategis, tata kelola institusi, dan kemitraan nasional/internasional.',
  },
  {
    unit: 'Bidang Layanan & Sirkulasi',
    lead: 'Rama Pradipta, S.Hum.',
    scope: 'Pengelolaan meja sirkulasi, keanggotaan, ruang baca, dan sistem peminjaman mandiri.',
  },
  {
    unit: 'Bidang Pengembangan Koleksi & Pengolahan',
    lead: 'Nadia Kusumawardhani, M.I.Kom.',
    scope: 'Kurasi pengadaan buku cetak/digital, katalogisasi DDC, dan preservasi arsip.',
  },
  {
    unit: 'Bidang Teknologi Informasi & Repositori',
    lead: 'Dimas Arya Nugroho, M.T.',
    scope: 'Infrastruktur OPAC, gerbang E-Resources, repositori institusi, dan aksesibilitas web.',
  },
  {
    unit: 'Bidang Literasi & Program Publik',
    lead: 'Sekar Melati Putri, S.Sos.',
    scope: 'Workshop literasi informasi, klub baca, bedah buku, dan kunjungan edukasi.',
  },
];

export const LIBRARIANS_DATA: LibrarianProfile[] = [
  {
    id: 'lib-01',
    name: 'Dr. Kartika Widyaningsih, M.Lib.',
    role: 'Kepala Perpustakaan & Kurator Utama',
    division: 'Pimpinan Institusi',
    expertise: ['Manajemen Pengetahuan', 'Kebijakan Koleksi', 'Arsip Nusantara'],
    schedule: 'Selasa & Kamis · 10.00–13.00 WIB',
    email: 'kartika@grahapustaka.or.id',
    initials: 'KW',
  },
  {
    id: 'lib-02',
    name: 'Fajar Iman Santoso, S.IP., M.A.',
    role: 'Pustakawan Ahli Madya (Referensi & Riset)',
    division: 'Layanan Referensi',
    expertise: ['Penelusuran Sistematis', 'Sumber Sejarah Primer', 'Hukum & Kebijakan'],
    schedule: 'Senin, Rabu, Jumat · 09.00–15.00 WIB',
    email: 'fajar.referensi@grahapustaka.or.id',
    initials: 'FI',
  },
  {
    id: 'lib-03',
    name: 'Nadia Kusumawardhani, M.I.Kom.',
    role: 'Kepala Pengolahan & Katalogisasi',
    division: 'Pengembangan Koleksi',
    expertise: ['Klasifikasi DDC', 'Metadata Bibliografi', 'Kurasi E-Book'],
    schedule: 'Senin–Kamis · 13.00–16.30 WIB',
    email: 'nadia.katalog@grahapustaka.or.id',
    initials: 'NK',
  },
  {
    id: 'lib-04',
    name: 'Dimas Arya Nugroho, M.T.',
    role: 'Pustakawan Sistem Informasi & E-Resources',
    division: 'Teknologi Informasi',
    expertise: ['Jurnal Elektronik', 'Manajemen Sitasi Zotero', 'Repositori Terbuka'],
    schedule: 'Selasa–Jumat · 10.00–16.00 WIB',
    email: 'dimas.digital@grahapustaka.or.id',
    initials: 'DA',
  },
  {
    id: 'lib-05',
    name: 'Sekar Melati Putri, S.Sos.',
    role: 'Koordinator Literasi Informasi',
    division: 'Literasi & Kemitraan',
    expertise: ['Literasi Media', 'Program Sekolah', 'Klub Baca Publik'],
    schedule: 'Rabu & Sabtu · 09.30–15.00 WIB',
    email: 'sekar.literasi@grahapustaka.or.id',
    initials: 'SM',
  },
];

export const FACILITIES_DATA: LibraryFacility[] = [
  {
    id: 'fac-01',
    name: 'Ruang Baca Utama & Sirkulasi',
    floor: 'Lantai 1',
    capacity: '140 Kursi',
    description:
      'Ruang baca berlangit-langit tinggi dengan pencahayaan alami maksimal, meja kayu ek dengan stopkontak individu, dan akses langsung ke koleksi buku populer serta terbitan berkala.',
    amenities: ['Wi-Fi 1 Gbps', 'Lampu Baca Meja', 'Mesin Pinjam Mandiri RFID'],
    image: LIBRARY_IMAGES.heroInterior,
  },
  {
    id: 'fac-02',
    name: 'Paviliun Riset Tenang',
    floor: 'Lantai 2',
    capacity: '64 Kursi',
    description:
      'Zona hening khusus untuk penelitian mendalam, penulisan tugas akhir, dan studi mandiri yang dilengkapi panel akustik peredam suara dan bilik belajar privat.',
    amenities: ['Zona Hening Penuh', 'Panel Akustik', 'Bilik Studi Individu'],
    image: LIBRARY_IMAGES.facilityHall,
  },
  {
    id: 'fac-03',
    name: 'Stasiun Kerja Digital & OPAC',
    floor: 'Lantai 3',
    capacity: '24 Unit Komputer',
    description:
      'Terminal komputer berkecepatan tinggi dengan akses penuh ke basis data jurnal langganan (JSTOR, Brill, Perpusnas) serta perangkat lunak pengolah referensi dan pembaca layar.',
    amenities: ['Akses Basis Data Penuh', 'Perangkat Lunak Sitasi', 'Pembaca Layar Difabel'],
  },
  {
    id: 'fac-04',
    name: 'Ruang Diskusi Kolaboratif',
    floor: 'Lantai 2',
    capacity: '4 Ruang (6–10 Orang/Ruang)',
    description:
      'Ruang kedap suara yang dapat dipesan oleh anggota kelompok studi atau tim riset, dilengkapi papan tulis kaca dan layar presentasi nirkabel.',
    amenities: ['Layar Presentasi HDMI/Nirkabel', 'Papan Tulis', 'Reservasi 2 Jam'],
  },
  {
    id: 'fac-05',
    name: 'Ruang Koleksi Langka & Arsip',
    floor: 'Lantai 1',
    capacity: '16 Kursi Pengawas',
    description:
      'Ruangan berkelembapan terkontrol untuk menjaga naskah kuno, peta sejarah, dan terbitan langka pra-1960 agar tetap lestari saat dipelajari peneliti.',
    amenities: ['Pengatur Suhu & Kelembapan', 'Pemindai Naskah Tanpa Sentuh', 'Pendampingan Pustakawan'],
  },
  {
    id: 'fac-06',
    name: 'Auditorium Literasi & Pameran',
    floor: 'Lantai 2',
    capacity: '120 Kursi',
    description:
      'Ruang serbaguna untuk bedah buku, seminar nasional, lokakarya literasi informasi, serta pameran tematik koleksi perpustakaan sepanjang tahun.',
    amenities: ['Tata Suara Akustik', 'Proyektor Laser 4K', 'Akses Kursi Roda'],
  },
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'nws-01',
    title: 'Lokakarya Literasi Informasi: Evaluasi Sumber Kredibel & Manajemen Sitasi Ilmiah',
    category: 'Kegiatan',
    date: '12 Desember 2026',
    readTime: '3 menit baca',
    author: 'Sekar Melati Putri',
    summary:
      'Pelatihan intensif gratis bagi mahasiswa, peneliti muda, dan masyarakat umum untuk memverifikasi keabsahan sumber digital serta mengelola daftar pustaka menggunakan Zotero.',
    image: LIBRARY_IMAGES.newsWorkshop,
    imageCaption:
      'Fig. 1 — Sesi diskusi lokakarya literasi informasi di Aula Baca Lantai 2 Graha Pustaka.',
    eventDate: 'Sabtu, 12 Desember 2026 · 09.30–12.30 WIB',
    eventLocation: 'Auditorium Literasi, Lantai 2 Graha Pustaka',
    eventSeatsRemaining: 14,
    isFeatured: true,
    content: [
      'Di tengah derasnya arus publikasi daring dan laporan berbasis kecerdasan buatan, kemampuan memverifikasi keabsahan informasi menjadi keterampilan dasar yang tidak dapat ditawar. Graha Pustaka kembali menyelenggarakan lokakarya bulanan bertajuk "Evaluasi Sumber Kredibel & Manajemen Sitasi Ilmiah" yang terbuka gratis bagi pemustaka.',
      'Peserta akan dibimbing langsung oleh dua pustakawan referensi dan teknologi informasi untuk mempraktikkan metode lateral reading, memeriksa status indeksasi jurnal ilmiah melalui Garuda dan DOAJ, serta menyusun basis data sitasi otomatis menggunakan Zotero.',
      'Setiap peserta disarankan membawa laptop pribadi dan menyiapkan satu topik penelitian atau artikel yang sedang dikerjakan agar sesi praktik dapat langsung diterapkan pada kebutuhan masing-masing.',
    ],
  },
  {
    id: 'nws-02',
    title: 'Penambahan 420 Judul Koleksi Baru Bidang Arsitektur Tropis dan Kajian Kota',
    category: 'Pengumuman',
    date: '28 November 2026',
    readTime: '2 menit baca',
    author: 'Divisi Pengembangan Koleksi',
    summary:
      'Mulai awal Desember 2026, seluruh koleksi baru pengadaan kuartal keempat sudah dapat ditelusuri melalui katalog OPAC dan dipinjam di Rak R-14 hingga R-17.',
    content: [
      'Sebagai bagian dari program pemutakhiran koleksi tahunan, Bidang Pengembangan Koleksi & Pengolahan telah menyelesaikan proses katalogisasi dan pelabelan 420 judul buku baru yang terdiri atas 310 judul buku cetak dan 110 judul e-book.',
      'Pengadaan kali ini berfokus pada literatur arsitektur berkelanjutan, tata kota di Asia Tenggara, serta terjemahan karya sastra kontemporer yang paling banyak diusulkan oleh anggota melalui formulir usulan buku sepanjang tahun 2026.',
      'Pemustaka dapat langsung memeriksa ketersediaan masing-masing judul pada halaman Katalog Koleksi dan melakukan reservasi peminjaman secara daring.',
    ],
  },
  {
    id: 'nws-03',
    title: 'Membaca Arsip Kota: Mengapa Sumber Primer Tetap Relevan di Era Ringkasan Instan',
    category: 'Artikel Literasi',
    date: '19 November 2026',
    readTime: '5 menit baca',
    author: 'Fajar Iman Santoso, M.A.',
    summary:
      'Refleksi pustakawan mengenai pentingnya merujuk langsung ke dokumen asli, peta historis, dan catatan kaki lengkap guna menjaga ketajaman analisis peneliti.',
    content: [
      'Kemudahan merangkum dokumen panjang dalam hitungan detik sering kali menggoda pembaca untuk melewatkan konteks penyusunan sebuah gagasan. Padahal, dalam kerja ilmiah maupun jurnalisme mendalam, makna suatu pernyataan sangat bergantung pada kapan, oleh siapa, dan dalam situasi apa catatan tersebut ditulis.',
      'Di ruang koleksi langka Graha Pustaka, kami kerap mendapati perbedaan signifikan antara kutipan populer yang beredar di internet dengan teks asli pada surat kabar atau monograf tahun 1950-an. Ketelitian memeriksa sumber primer bukan sekadar urusan teknis akademik, melainkan bentuk tanggung jawab intelektual.',
      'Perpustakaan modern hadir bukan untuk memperlambat kerja Anda, melainkan untuk memastikan setiap langkah penelusuran berdiri di atas bukti yang dapat dipertanggungjawabkan.',
    ],
  },
  {
    id: 'nws-04',
    title: 'Bedah Buku & Diskusi Publik: "Jalur Rempah dan Jaringan Niaga Maritim Nusantara"',
    category: 'Kegiatan',
    date: '18 Desember 2026',
    readTime: '2 menit baca',
    author: 'Bidang Program Publik',
    summary:
      'Dialog bersama penulis Dr. Hendra Wijaya Kusuma membahas peran pelabuhan-pelabuhan Nusantara dalam sejarah perdagangan global abad ke-15 hingga ke-17.',
    eventDate: 'Jumat, 18 Desember 2026 · 15.00–17.00 WIB',
    eventLocation: 'Ruang Baca Utama, Lantai 1',
    eventSeatsRemaining: 22,
    content: [
      'Melanjutkan seri diskusi sejarah Nusantara akhir tahun, Graha Pustaka mengundang sejarawan maritim Dr. Hendra Wijaya Kusuma untuk membedah temuan riset terbarunya mengenai jaringan niaga pelabuhan di Nusantara.',
      'Acara ini juga menampilkan pameran mini reproduksi peta pelayaran kuno abad ke-16 dari koleksi ruang referensi perpustakaan. Pendaftaran dibuka gratis untuk umum dengan kuota terbatas.',
    ],
  },
  {
    id: 'nws-05',
    title: 'Dokumentasi Pameran Arsip Foto Menteng 1920–1970 & Kunjungan Pelajar',
    category: 'Dokumentasi',
    date: '08 November 2026',
    readTime: '3 menit baca',
    author: 'Tim Dokumentasi Graha Pustaka',
    summary:
      'Lebih dari 1.100 pengunjung dari 18 sekolah dan komunitas sejarah mengunjungi pameran fotografi arsip kota yang berlangsung selama dua pekan di serambi utama.',
    content: [
      'Pameran Arsip Foto Menteng 1920–1970 resmi ditutup dengan catatan partisipasi publik yang sangat menggembirakan. Sebanyak 45 cetakan foto restorasi resolusi tinggi beserta catatan peta perkembangan jalan dan ruang hijau dipamerkan secara terbuka.',
      'Seluruh katalog digital pameran beserta deskripsi lokasi historis kini telah diunggah ke dalam Repositori Karya Ilmiah Graha Pustaka sehingga tetap dapat diakses oleh guru, pelajar, dan peneliti kapan saja.',
    ],
  },
  {
    id: 'nws-06',
    title: 'Penyesuaian Jam Layanan Akhir Tahun & Masa Peminjaman Libur Panjang',
    category: 'Pengumuman',
    date: '25 November 2026',
    readTime: '2 menit baca',
    author: 'Manajemen Layanan Pemustaka',
    summary:
      'Informasi jadwal operasional khusus periode 24 Desember 2026 – 1 Januari 2027 serta perpanjangan otomatis jatuh tempo pengembalian buku.',
    content: [
      'Untuk memberikan kenyamanan bagi pemustaka menjelang akhir tahun, buku cetak yang jatuh tempo antara tanggal 24 Desember 2026 hingga 2 Januari 2027 akan diperpanjang secara otomatis hingga tanggal 4 Januari 2027 tanpa denda keterlambatan.',
      'Gedung perpustakaan tetap beroperasi normal pada 26–30 Desember 2026, dan hanya tutup pada hari libur nasional 25 Desember serta 1 Januari. Kotak pengembalian mandiri (book drop) dan portal E-Resources tetap aktif 24 jam setiap hari.',
    ],
  },
];

export const OPERATIONAL_HOURS = [
  { day: 'Senin – Kamis', hours: '08.00 – 20.00 WIB', note: 'Seluruh layanan aktif' },
  { day: 'Jumat', hours: '08.00 – 20.00 WIB', note: 'Jeda istirahat layanan konter 11.45 – 13.00 WIB' },
  { day: 'Sabtu', hours: '09.00 – 16.00 WIB', note: 'Sirkulasi, Ruang Baca & Kelas Literasi' },
  { day: 'Minggu & Hari Libur Nasional', hours: 'Tutup', note: 'Portal E-Resources & Book Drop tetap 24 jam' },
];

export const CONTACT_INFO = {
  institutionName: 'Perpustakaan Graha Pustaka',
  address: 'Jl. Diponegoro No. 48, Menteng, Jakarta Pusat 10310',
  phone: '(021) 3190-4820',
  whatsapp: '+62 811-9480-4820',
  email: 'layanan@grahapustaka.or.id',
  referenceEmail: 'referensi@grahapustaka.or.id',
};
