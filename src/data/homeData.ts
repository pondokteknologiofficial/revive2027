export interface PhilosophyPillar {
  number: string
  english: string
  indonesian: string
  description: string
  featured?: boolean
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    number: '01',
    english: 'SURVIVE',
    indonesian: 'BERTAHAN',
    description:
      'Membaca kondisi usaha dengan jujur, mengenali masalah yang paling mendesak, dan menentukan prioritas agar usaha tetap memiliki fondasi yang sehat.',
  },
  {
    number: '02',
    english: 'RECTIFY',
    indonesian: 'BERBENAH',
    description:
      'Memperbaiki penjualan, biaya, stok, piutang, arus kas, dan tata kelola usaha secara terukur serta memastikan aktivitas bisnis berjalan sesuai prinsip muamalah.',
    featured: true,
  },
  {
    number: '03',
    english: 'THRIVE',
    indonesian: 'BERTUMBUH',
    description:
      'Mengembangkan usaha melalui keputusan yang lebih matang, termasuk dalam memilih sumber permodalan dan layanan keuangan syariah, sehingga pertumbuhan tidak hanya mengejar skala, tetapi juga menjaga nilai dan keberkahan usaha.',
  },
]

export interface LearningSession {
  code: string
  pillar: string
  title: string
  subtitle: string
  paragraphs: string[]
}

export const LEARNING_SESSIONS: LearningSession[] = [
  {
    code: 'S1',
    pillar: 'SURVIVE',
    title: 'Diagnosis Usaha',
    subtitle: 'Membaca kondisi usaha dan menemukan masalah utama.',
    paragraphs: [
      'Peserta akan belajar membaca kondisi bisnis berdasarkan penjualan, pelanggan, biaya, stok, piutang, arus kas, dan operasional.',
      'Melalui diagnostic worksheet, peserta diarahkan untuk membedakan gejala dan akar masalah, kemudian menentukan satu masalah paling mendesak yang perlu menjadi prioritas.',
    ],
  },
  {
    code: 'S2',
    pillar: 'RECTIFY',
    title: 'Prinsip Muamalah, Modal & Profit',
    subtitle: 'Membenahi usaha dengan prinsip muamalah.',
    paragraphs: [
      'Memahami fondasi syariah dalam aktivitas bisnis, khususnya kaidah muamalah dalam modal, transaksi, dan keuntungan.',
      'Pembahasan mencakup kejujuran, amanah, keadilan, transparansi, serta batasan syariat yang perlu diperhatikan dalam pengelolaan modal dan utang.',
    ],
  },
  {
    code: 'S3',
    pillar: 'THRIVE',
    title: 'Bedah Layanan Keuangan Syariah',
    subtitle: 'Memahami pilihan layanan keuangan syariah untuk usaha.',
    paragraphs: [
      'Mengenal pilihan layanan dan pembiayaan, akad, struktur biaya, kewajiban nasabah, karakteristik risiko, persyaratan umum, serta pertimbangan sebelum mengambil pembiayaan.',
    ],
  },
  {
    code: 'S4',
    pillar: 'ACTION CLASS',
    title: 'Peta Usaha & 30-Day Action Plan',
    subtitle: 'Menerjemahkan pembelajaran menjadi tindakan nyata.',
    paragraphs: [
      'Peserta mengintegrasikan hasil diagnosis, prinsip muamalah, dan pertimbangan bisnis ke dalam Peta Usaha dan 30-Day Action Plan.',
      'Rencana aksi disusun secara konkret, realistis, dan sesuai kapasitas usaha masing-masing.',
    ],
  },
]

export interface SpeakerCard {
  sessionCode: string
  pillar: string
  name: string
  role: string
  statusNote?: string
  logoSrc?: string
  photoSrc?: string
  credentials?: string[]
}

export const SPEAKERS: SpeakerCard[] = [
  {
    sessionCode: 'S4',
    pillar: 'ACTION CLASS',
    name: 'Dr. K.H. Muhammad Abduh Tuasikal, S.T., M.Sc.',
    role: 'Muamalah dan penyusunan rencana aksi 30 hari.',
    photoSrc: '/images/speaker-abduh-tuasikal.webp',
    credentials: [
      'Pimpinan Pondok Pesantren Darush Sholihin',
      'Pembina Yayasan Rumaysho Peduli Indonesia & Rumaysho Academy',
      'Pembina dan Penasihat Komunitas Pengusaha Muslim Indonesia (KPMI)',
      'Pendiri dan pengelola Rumaysho.Com',
      'Lulusan UGM & King Saud University, serta Doktor Manajemen Pendidikan UNY',
      'Penulis 100+ buku dan ribuan artikel dakwah edukatif',
    ],
  },
  {
    sessionCode: 'S2',
    pillar: 'RECTIFY',
    name: 'Dr. H. Oni Sahroni, MA',
    role: 'Prinsip muamalah, modal, dan profit.',
    photoSrc: '/images/speaker-oni-sahroni.webp',
    credentials: [
      'Anggota Dewan Pengawas Syariah Bank Syariah Indonesia',
      'Anggota Dewan Syariah Nasional–MUI',
      'Pakar fikih muamalah, ekonomi syariah, dan Islamic finance',
      'Lulusan S1, S2, dan S3 Universitas Al-Azhar, Kairo',
      'Berpengalaman sebagai Dewan Pengawas Syariah di berbagai lembaga keuangan',
    ],
  },
  {
    sessionCode: 'S3',
    pillar: 'THRIVE',
    name: 'Arief Adhi Sanjaya A.Md., S.E., M.H., M.P.A., M.Sc.',
    role: 'Bedah layanan keuangan syariah untuk pelaku usaha.',
    photoSrc: '/images/speaker-arief-adhi-sanjaya.webp',
    credentials: [
      'Direktur Compliance & Human Capital Bank Syariah Indonesia (BSI)',
      'Berpengalaman di bidang human capital, finance, risk management, dan governance',
      'Pernah menjabat Direktur Human Capital Citilink Indonesia',
      'Memiliki pengalaman kepemimpinan di berbagai institusi strategis nasional',
      'Lulusan London School of Economics and Political Science dan Universitas Indonesia',
    ],
  },
  {
    sessionCode: 'S1',
    pillar: 'SURVIVE',
    name: 'Coach Wulan — Rr. Sarwi Peni Wulandaru',
    role: 'Praktisi strategi bisnis dan diagnosis usaha.',
    photoSrc: '/images/speaker-coach-wulan.webp',
    credentials: [
      'Business Coach & praktisi kewirausahaan',
      'Owner Business Homestay PI',
      'Direktur PT Pelatih Indonesia Berlimpah Coaching Firm',
      'Aktif dalam KADIN Indonesia, ISMI, dan MES DIY',
      'Berpengalaman dalam pengembangan bisnis, entrepreneurship, dan business coaching',
    ],
  },
]

export const EVENT_MC: SpeakerCard = {
  sessionCode: 'MC',
  pillar: 'MASTER OF CEREMONY',
  name: 'A.M. Iqbal Fais, SH',
  role: 'Founder & Trainer, Redefine Public Speaking.',
  photoSrc: '/images/mc-iqbal-fais.webp',
  credentials: [
    '24+ tahun berkarier di dunia komunikasi, penyiaran, & public speaking',
    'Lulusan Sarjana Hukum, Universitas Sebelas Maret (2008)',
    'Penyiar Radio (2000–2011, terakhir Trijaya FM Jakarta)',
    'Produser MNC Business (2010–2011) & Presenter Seputar Indonesia RCTI (2010–2014)',
    'Host Cahaya Hati iNews (2014–2019)',
    'MC / Moderator & Voice Over Talent (2004–sekarang)',
    'Founder & Trainer, Redefine Public Speaking (2018–sekarang)',
    'Top 20 Winner Wonder Voice of Indonesia 2024 & Head Officer Voice People Jogja',
    'Founder Pelitakids — Film Animasi Anak Muslim (2025–sekarang)',
  ],
}

export const WHO_SHOULD_JOIN: string[] = [
  'Pemilik UMKM yang ingin mengembangkan usahanya.',
  'Pedagang dan pelaku usaha yang menghadapi tantangan penjualan.',
  'Penyedia jasa yang ingin memperbaiki pengelolaan bisnis.',
  'Pengusaha yang mengalami persoalan arus kas, stok, dan piutang.',
  'Pemilik usaha yang ingin memperbaiki tata kelola bisnis.',
  'Pengusaha yang ingin memahami prinsip muamalah dan layanan keuangan syariah.',
]

export interface TakeHomeItem {
  number: string
  title: string
  description: string
}

export const TAKE_HOME_ITEMS: TakeHomeItem[] = [
  {
    number: '1',
    title: 'Diagnosis Kondisi Usaha',
    description:
      'Gambaran kondisi bisnis berdasarkan penjualan, biaya, stok, piutang, dan arus kas.',
  },
  {
    number: '2',
    title: 'Prioritas Masalah',
    description: 'Satu masalah paling mendesak yang harus menjadi fokus pembenahan.',
  },
  {
    number: '3',
    title: 'Pemahaman Muamalah',
    description: 'Perspektif syariah dalam pengelolaan modal, transaksi, dan keuntungan.',
  },
  {
    number: '4',
    title: 'Literasi Keuangan Syariah',
    description:
      'Pemahaman mengenai pilihan layanan, akad, biaya, kewajiban, dan risiko.',
  },
  {
    number: '5',
    title: '30-Day Action Plan',
    description:
      'Rencana aksi 30 hari yang konkret dan realistis untuk diterapkan dalam usaha.',
  },
]

export const EVENT_BENEFITS: string[] = [
  'Networking Bisnis Eksklusif & Komunitas Pengusaha Muslim',
  'Business Matchmaking, Peluang Bisnis & Kolaborasi Strategis',
  'Strategi Bisnis Praktis & Rencana Aksi (Action Plan) 30 Hari',
  'Akses Mentoring Bisnis Eksklusif Selama 30 Hari',
  'Evaluasi Bisnis Setelah 90 Hari',
  'Buku Panduan, E-Book Bisnis Syariat Gratis & 3 Webinar Praktisi',
  'Materi Pembicara & Notulensi Lengkap (Pre, Event, Post)',
  'Seminar Kit Eksklusif & Goodie Bag Merchandise',
  'Promo, Diskon Khusus & Cashback dari Business Partners',
  'Coffee Break, Lunch di Hotel Bintang 5 & Sertifikat Kepesertaan',
]

export interface TicketTier {
  id: 'reguler' | 'vip'
  name: string
  badge: string
  normalPrice: string
  specialPrice: string
  savingsLabel: string
  purchaseUrl: string
  note: string
  features: string[]
  featured?: boolean
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'reguler',
    name: 'REGULER',
    badge: 'Early Bird · Terbatas',
    normalPrice: 'Rp950.000',
    specialPrice: 'Rp749.000',
    savingsLabel: 'Hemat Rp201.000',
    purchaseUrl:
      'https://berbagi.link/shafiyahpreneur/event/detail/revive?ticket_id=fb34bdfb-1036-4618-967c-e6828959b2f7',
    note: 'Harga Early Bird terbatas s.d. 25 Desember 2026 — pilihan ideal untuk mengikuti seluruh rangkaian seminar & workshop.',
    features: [
      'Booklet Lengkap (Roadshow, Webinar, Sharing Session & Hari-H)',
      'Sesi Konsultasi Bisnis',
      'Promo & Benefit dari Business Partner',
      'Akses Seluruh Sesi Seminar & Workshop',
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    badge: 'VIP Early Bird · Terbatas',
    normalPrice: 'Rp1.100.000',
    specialPrice: 'Rp899.000',
    savingsLabel: 'Hemat Rp201.000',
    purchaseUrl:
      'https://berbagi.link/shafiyahpreneur/event/detail/revive?ticket_id=4748baad-719f-48d0-9e97-6a181ecce67e',
    note: 'Harga Early Bird terbatas s.d. 25 Desember 2026 — kursi terdepan, konsultasi 2x lipat & fitur eksklusif kolaborator.',
    features: [
      'Semua Benefit Tiket Reguler',
      'Tempat Duduk Prioritas Barisan Depan (Front Row)',
      'Notulensi Eksklusif Tanya Jawab & Studi Kasus Pemateri',
      'Kuota Konsultasi Bisnis 2x Lipat',
      'Extra Cashback & Fitur Eksklusif Kolaborator',
    ],
    featured: true,
  },
]


