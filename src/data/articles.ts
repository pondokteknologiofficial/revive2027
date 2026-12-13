export type ArticleCategory =
  | 'REVIVE Updates'
  | 'Business Insights'
  | 'Islamic Business'
  | 'Speakers & Sessions'
  | 'Event Information'

export interface Article {
  id: number
  slug: string
  title: string
  category: ArticleCategory
  date: string
  readTime: string
  excerpt: string
  posterTag: string
  posterTheme: 'emerald' | 'cream' | 'courtyard' | 'botanical'
  image: string
  images?: string[]
  isPosterImage?: boolean
  supportingImage?: string
  ctaUrl?: string
  ctaLabel?: string
  paragraphs: string[]
  highlights?: {
    title: string
    items: string[]
  }
}

export const ARTICLE_CATEGORIES: ('All Posts' | ArticleCategory)[] = [
  'All Posts',
  'REVIVE Updates',
  'Business Insights',
  'Islamic Business',
  'Speakers & Sessions',
  'Event Information',
]

export const ARTICLES: Article[] = [
  {
    id: 17,
    slug: 'dari-visi-menuju-keberkahan',
    title: 'Dari Visi Menuju Keberkahan: Saatnya Bisnis Bertumbuh Tanpa Kehilangan Arah',
    category: 'REVIVE Updates',
    date: '13 Desember 2026',
    readTime: '3 Menit Baca',
    excerpt:
      'Omzet terus dikejar, tapi apakah arah dan akad usaha kita masih lurus? Hadiri REVIVE #3 pada Sabtu, 30 Januari 2027 di Hotel Royal Ambarrukmo Yogyakarta. Amankan Harga Early Bird s.d. 25 Desember 2026!',
    posterTag: 'DARI VISI MENUJU KEBERKAHAN',
    posterTheme: 'emerald',
    image: '/images/dari-visi-menuju-keberkahan.webp',
    isPosterImage: true,
    ctaUrl: 'https://berbagi.link/shafiyahpreneur/event/detail/revive',
    ctaLabel: 'Amankan Tiket Early Bird Sekarang',
    paragraphs: [
      'Visi bisnis yang besar sering kali membuat kita sibuk mengejar angka pertumbuhan—target omzet, ekspansi cabang, hingga padatnya jadwal operasional—sampai lupa berhenti sejenak dan melihat kembali: apakah arah langkahnya masih sama?',
      'Di tengah persaingan pasar yang semakin ketat, tidak sedikit pengusaha yang merasa lelah di tengah kesibukan. Usaha terlihat ramai, tetapi hati belum kunjung tenang karena masih ada keraguan dalam akad transaksi, arus kas yang bocor, atau arah pertumbuhan yang terasa kehilangan kompas.',
      'Dalam muamalah, keberkahan bukanlah sekadar seberapa cepat usaha membesar, melainkan seberapa bersih akad yang dijalankan, seberapa jujur amanah yang dijaga, dan seberapa kokoh fondasi usaha tetap bertahan saat badai datang menguji.',
      'Di REVIVE #3 — Scale with Soul, Anda tidak hanya mendengar teori motivasi. Anda akan duduk bersama para ulama muamalah, praktisi keuangan syariah, dan business coach berpengalaman untuk membenahi usaha dari hulu ke hilir—memastikan bisnis bertumbuh sehat secara angka sekaligus selamat dan penuh keberkahan.',
      'Kabar baiknya, penawaran Harga Early Bird masih terbuka hingga 25 Desember 2026 (Tiket Reguler Rp749.000 dari normal Rp950.000, serta VIP Rp899.000 dari normal Rp1.100.000). Jangan tunggu usaha menabrak masalah baru mencari kompasnya—amankan kursi Anda sekarang dan bertumbuh bersama ekosistem pengusaha Muslim di Yogyakarta.',
    ],
    highlights: {
      title: 'Yang Akan Kita Benahi Bersama di REVIVE #3',
      items: [
        '🧭 Menata ulang visi dan arah ekspansi agar selaras dengan prinsip muamalah',
        '🧭 Membedah dan memperbaiki akad transaksi usaha sehari-hari',
        '🧭 Menyusun 30-Day Action Plan konkret bersama mentor praktisi',
        '🤝 Bonus Eksklusif: Mentoring Bisnis 30 Hari, Evaluasi 90 Hari, Business Matchmaking & E-Book Bisnis Syariat',
        '📅 Sabtu, 30 Januari 2027 · 08.00–17.00 WIB',
        '📍 Hotel Royal Ambarrukmo Yogyakarta',
        '🎟️ Harga Early Bird (s.d. 25 Desember 2026): Reguler Rp749.000 | VIP Rp899.000',
      ],
    },
  },
  {
    id: 16,
    slug: 'perbedaan-tiket-reguler-dan-vip-revive-3',
    title: 'Lebih dari Sekadar Acara: Pilih Kategori Tiket Reguler atau VIP REVIVE #3',
    category: 'REVIVE Updates',
    date: '12 Desember 2026',
    readTime: 'Info Tiket & Benefit',
    excerpt:
      'Harga Early Bird terbatas berlaku hingga 25 Desember 2026! Kenali perbedaan lengkap fasilitas Tiket Reguler Early Bird (Rp749.000) dan VIP Early Bird (Rp899.000) untuk REVIVE #3 di Hotel Royal Ambarrukmo Yogyakarta.',
    posterTag: 'EARLY BIRD S.D. 25 DES',
    posterTheme: 'emerald',
    image: '/images/poster-revive-reguler-vip.webp',
    isPosterImage: true,
    ctaUrl: 'https://berbagi.link/shafiyahpreneur/event/detail/revive',
    ctaLabel: 'Amankan Harga Early Bird',
    paragraphs: [
      'REVIVE #3 hadir bukan sekadar sebagai seminar satu hari, melainkan langkah nyata menuju pertumbuhan bisnis yang berkelanjutan, kemitraan strategis, dan kewirausahaan yang selaras dengan prinsip syariat Islam.',
      'Diadakan pada Sabtu, 30 Januari 2027 pukul 08.00–17.00 WIB di Hotel Royal Ambarrukmo Yogyakarta, setiap peserta akan terhubung dalam Networking Bisnis Eksklusif, Business Matchmaking, E-Book Bisnis Syariat Gratis, Strategi Bisnis Praktis, Mentoring Bisnis 30 Hari, hingga Evaluasi Bisnis Setelah 90 Hari.',
      'Kabar terbaiknya: saat ini tersedia penawaran Harga Early Bird dengan kuota terbatas yang hanya berlaku hingga 25 Desember 2026 (hemat Rp201.000 dari harga normal Rp950.000 untuk Reguler dan Rp1.100.000 untuk VIP). Bandingkan fasilitas keduanya dan amankan kursi Anda sebelum periode Early Bird berakhir.',
    ],
    highlights: {
      title: 'Perbandingan Fasilitas Tiket Reguler vs VIP',
      items: [
        '🎟️ REGULER — Rp749.000 (Normal Rp950.000): Booklet Lengkap (Roadshow, Webinar, Sharing Session & Hari-H)',
        '🎟️ REGULER: Sesi Konsultasi Bisnis, Promo & Benefit dari Business Partner, serta Akses Seluruh Sesi Seminar & Workshop',
        '👑 VIP — Rp899.000 (Normal Rp1.100.000): Semua Benefit Tiket Reguler',
        '👑 VIP: Tempat Duduk Prioritas Barisan Depan (Front Row) & Notulensi Eksklusif Tanya Jawab & Studi Kasus Pemateri',
        '👑 VIP: Kuota Konsultasi Bisnis 2x Lipat + Extra Cashback & Fitur Eksklusif Kolaborator',
        '🎁 Benefit Umum Peserta: Networking Bisnis Eksklusif, Business Matchmaking, Mentoring 30 Hari, Evaluasi Bisnis 90 Hari, Komunitas Pengusaha Muslim & E-Book Bisnis Syariat Gratis',
      ],
    },
  },
  {
    id: 15,
    slug: 'open-call-association-community-partner',
    title: 'Connected to Grow: Open Call for Association & Community Partner',
    category: 'REVIVE Updates',
    date: '9 Desember 2026',
    readTime: 'Open Call Partner',
    excerpt:
      'REVIVE membuka pintu sinergi melalui Open Call for Association & Community Partner! Dapatkan harga khusus Reguler Rp749.000 & VIP Rp899.000 beserta benefit eksklusif untuk komunitas dan asosiasi Anda.',
    posterTag: 'COMMUNITY PARTNER',
    posterTheme: 'emerald',
    image: '/images/open-call-partner-1.webp',
    images: [
      '/images/open-call-partner-1.webp',
      '/images/open-call-partner-2.webp',
      '/images/open-call-partner-3.webp',
      '/images/open-call-partner-4.webp',
    ],
    isPosterImage: true,
    ctaUrl:
      'https://wa.me/6285725226455?text=Assalamu%27alaikum%20Admin%20REVIVE%2C%20kami%20dari%20asosiasi%2Fkomunitas%20tertarik%20menjadi%20Community%20Partner%20REVIVE%20%233%20(Connected%20to%20Grow).',
    ctaLabel: 'Daftar Community Partner',
    paragraphs: [
      'Connected to Grow: Saatnya Asosiasi dan Komunitasmu Melangkah Lebih Jauh!',
      'Dalam perjalanan Bertahan, Berbenah, dan Bertumbuh, kolaborasi adalah kepingan puzzle yang menyempurnakan langkah kita.',
      'REVIVE membuka pintu sinergi seluas-luasnya melalui Open Call for Association & Community Partner! Kami mengundang komunitas bisnis, asosiasi profesi, himpunan pengusaha, maupun komunitas muslimah untuk bertumbuh bersama dan memperluas kebermanfaatan ekosistem usaha.',
      'Mari jadikan komunitas Anda bagian dari gerakan kebangkitan dan pertumbuhan bisnis yang berkah bersama REVIVE #3 — Scale with Soul.',
    ],
    highlights: {
      title: 'Benefit & Harga Khusus Partner',
      items: [
        '1. Special Ticket Price — Reguler Rp749.000 (harga normal Rp950.000) & VIP Rp899.000 (harga normal Rp1.100.000)',
        '2. Exclusive Member Quota untuk anggota komunitas / asosiasi mitra',
        '3. Free Webinar Access (Road to REVIVE) untuk anggota terdaftar',
        '4. Notulensi Webinar sebagai rangkuman pembelajaran praktis',
        '5. Buku Panduan & Konsultasi Praktisi bisnis',
        '6. Community Exposure di kanal publikasi resmi REVIVE #3',
        '📱 Tertarik menjadi Community Partner? Hubungi Admin: 0857-2522-6455',
      ],
    },
  },
  {
    id: 14,
    slug: 'dauroh-barakah-in-business',
    title: 'DAUROH BARAKAH IN BUSINESS — Berkah Ilmu untuk Usaha yang Berkah',
    category: 'Event Information',
    date: '5 Desember 2026',
    readTime: 'Info Dauroh',
    excerpt:
      'Bisnis semakin berkembang, tetapi apakah keberkahan sudah menjadi bagian dari perjalanan usaha kita? Bersama Ustadz Dr. Muhammad Abduh Tuasikal, M.Sc — Sabtu, 12 Desember 2026 di Sekar Kedhaton Restaurant.',
    posterTag: 'DAUROH BARAKAH',
    posterTheme: 'emerald',
    image: '/images/dauroh-barakah-in-business.webp',
    isPosterImage: true,
    ctaUrl: 'https://bit.ly/barakahinbusiness',
    ctaLabel: 'Daftar Sekarang',
    paragraphs: [
      'Bisnis semakin berkembang, tetapi apakah keberkahan sudah menjadi bagian dari perjalanan usaha kita?',
      'Kesibukan mengejar target, meningkatkan omzet, dan memperluas usaha terkadang membuat kita lupa bahwa bisnis bukan hanya tentang seberapa besar keuntungan yang diperoleh, tetapi juga bagaimana ilmu dan nilai-nilai Islam menjadi landasan dalam menjalankannya.',
      'Saatnya belajar kembali, memperbaiki cara pandang, dan membangun usaha yang tidak hanya bertumbuh, tetapi juga bernilai ibadah.',
      'Jangan lewatkan kesempatan untuk menambah ilmu dan menata kembali perjalanan usaha agar semakin dekat dengan keberkahan. Karena usaha yang baik bukan hanya tentang hasil yang besar, tetapi juga keberkahan di dalamnya.',
    ],
    highlights: {
      title: 'Detail Pelaksanaan Dauroh',
      items: [
        '🎙️ Pemateri: Ustadz Dr. Muhammad Abduh Tuasikal, M.Sc',
        '📅 Hari / Tanggal: Sabtu, 12 Desember 2026',
        '⏰ Waktu: 08.00–13.00 WIB',
        '📍 Tempat: Sekar Kedhaton Restaurant',
        '🎁 Biaya: GRATIS',
        '👩 Peserta: Khusus Muslimah',
        '⚠️ Kuota terbatas, khusus peserta terdaftar.',
      ],
    },
  },
  {
    id: 13,
    slug: 'road-to-revive-webinar-series-1',
    title: 'ROAD TO REVIVE – WEBINAR SERIES #1',
    category: 'Event Information',
    date: '5 Desember 2026',
    readTime: 'Info Webinar',
    excerpt:
      'In this Economy, bisnis didatangkan oleh berbagai tantangan. Bagaimana kita harus bertahan? Bersama Coach Wulan — Minggu, 6 Desember 2026 pukul 19.00–20.30 WIB via Zoom Meeting.',
    posterTag: 'WEBINAR SERIES #1',
    posterTheme: 'emerald',
    image: '/images/road-to-revive-webinar-1.webp',
    isPosterImage: true,
    ctaUrl: 'https://bit.ly/DaftarWebinarRevive',
    ctaLabel: 'Daftar Sekarang',
    paragraphs: [
      'In this Economy, bisnis didatangkan oleh berbagai tantangan. Bagaimana kita harus bertahan?',
      'Kondisi ekonomi terus berubah. Pasar bergeser, persaingan semakin ketat, dan strategi bisnis terus berganti. Jika tidak memahami perubahan ini, bagaimana bisnis bisa terus bertahan?',
      'REVIVE hadir, memberikan wadah untuk memahami realitas ekonomi dan menemukan perspektif baru bersama praktisi bisnis.',
      'Jangan hanya bertahan karena keadaan. Pahami perubahan dan temukan cara untuk terus berkembang bersama Shafiyah Preneur.',
    ],
    highlights: {
      title: 'Detail Pelaksanaan Webinar',
      items: [
        '🎙️ Narasumber: Coach Wulan (CEO PT Pelatih Indonesia Berlimpah)',
        '📅 Hari / Tanggal: Minggu, 6 Desember 2026',
        '⏰ Waktu: 19.00–20.30 WIB',
        '💻 Tempat: Zoom Meeting (FREE)',
      ],
    },
  },
  {
    id: 1,
    slug: 'introducing-revive-3-scale-with-soul',
    title: 'Introducing REVIVE #3 – Scale with Soul',
    category: 'REVIVE Updates',
    date: '15 November 2026',
    readTime: '4 menit baca',
    excerpt:
      'REVIVE hadir sebagai ruang pembelajaran bagi pengusaha Muslim dan Muslimah untuk mengevaluasi kondisi usaha, memahami prinsip muamalah, dan menyusun rencana tindakan nyata.',
    posterTag: 'OFFICIAL LAUNCH',
    posterTheme: 'emerald',
    image: '/images/hero-bg.webp',
    supportingImage: '/images/editorial-courtyard.webp',
    paragraphs: [
      'Bertahan, Berbenah, Bertumbuh. Setiap pengusaha pasti menghadapi tantangan dalam perjalanan membangun bisnis. Perubahan pasar, penurunan penjualan, meningkatnya biaya operasional, hingga persoalan arus kas dapat menjadi ujian bagi keberlangsungan usaha.',
      'Dalam kondisi tersebut, pengusaha sering kali dihadapkan pada pertanyaan: Apa yang harus dilakukan agar usaha tetap berjalan dan dapat berkembang?',
      'Jawabannya tidak selalu dengan meningkatkan penjualan atau menambah modal. Terkadang, yang paling dibutuhkan adalah berhenti sejenak untuk membaca kondisi usaha, menemukan akar masalah, dan menentukan prioritas pembenahan.',
      'REVIVE hadir sebagai ruang pembelajaran bagi pengusaha Muslim dan Muslimah untuk mengevaluasi kondisi usaha, memahami prinsip muamalah, mengenali pilihan keuangan syariah, dan menyusun rencana tindakan yang dapat diterapkan.',
      'Melalui tema Scale with Soul, REVIVE mengajak pengusaha untuk tidak hanya mengejar pertumbuhan bisnis, tetapi juga menjaga nilai dan prinsip dalam setiap prosesnya.',
      'SAVE THE DATE: 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta. Diselenggarakan oleh Shafiyah Preneur, by Shafiyah Shalehah — Presented with Rumaysho.com & Bank Syariah Indonesia.',
    ],
    highlights: {
      title: 'Tiga Pilar Utama REVIVE',
      items: [
        'Bertahan (Survive): memahami kondisi dan menentukan prioritas.',
        'Berbenah (Rectify): memperbaiki pengelolaan dan aktivitas usaha.',
        'Bertumbuh (Thrive): mengembangkan usaha dengan keputusan yang lebih matang dan sesuai prinsip muamalah.',
      ],
    },
  },
  {
    id: 2,
    slug: 'ketika-bisnis-menghadapi-tekanan',
    title: 'Ketika Bisnis Menghadapi Tekanan, Apa yang Harus Dilakukan?',
    category: 'Business Insights',
    date: '18 November 2026',
    readTime: '4 menit baca',
    excerpt:
      'Ketika penjualan menurun dan arus kas mengetat, menaikkan omzet saja belum tentu menjadi jawaban. Pengusaha perlu membaca kondisi usaha secara objektif.',
    posterTag: 'BUSINESS STRATEGY',
    posterTheme: 'cream',
    image: '/images/editorial-business.webp',
    paragraphs: [
      'Dinamika dunia usaha terus berubah. Persaingan pasar, perubahan pola konsumsi, kenaikan biaya, hingga tantangan pengelolaan arus kas dapat membuat usaha mengalami stagnasi bahkan penurunan kinerja.',
      'Penjualan menurun, stok menumpuk, piutang sulit tertagih, dan pengusaha sering kali dihadapkan pada keputusan yang tidak mudah.',
      'Dalam kondisi seperti ini, meningkatkan penjualan saja belum tentu menjadi solusi. Jika struktur biaya bocor atau perputaran stok bermasalah, penambahan omzet justru dapat memperbesar beban operasional.',
      'Pengusaha perlu memahami kondisi bisnisnya secara objektif, membedakan gejala dari akar persoalan, dan menentukan langkah pembenahan yang paling mendesak.',
      'Bagi seorang pengusaha Muslim, pembenahan usaha juga harus memperhatikan prinsip muamalah. Pertumbuhan bukan hanya tentang omzet dan keuntungan, tetapi juga tentang bagaimana keuntungan diperoleh dan bagaimana transaksi dijalankan.',
    ],
  },
  {
    id: 3,
    slug: 'bertahan-berbenah-bertumbuh-tiga-pilar-revive',
    title: 'Bertahan, Berbenah, Bertumbuh: Tiga Pilar REVIVE',
    category: 'REVIVE Updates',
    date: '22 November 2026',
    readTime: '3 menit baca',
    excerpt:
      'Mengenal kerangka kerja Survive, Rectify, dan Thrive yang menjadi fondasi seluruh materi pembelajaran di REVIVE #3.',
    posterTag: 'OUR PHILOSOPHY',
    posterTheme: 'courtyard',
    image: '/images/editorial-courtyard.webp',
    paragraphs: [
      'Pertumbuhan bisnis yang sehat selalu melewati tahapan yang berurutan. Melompat langsung ke ekspansi tanpa fondasi yang beres ibarat membangun gedung bertingkat di atas tanah yang rapuh.',
      'Oleh karena itu, REVIVE #3 merumuskan kerangka perjalanan pengusaha dalam tiga pilar utama: Survive (Bertahan), Rectify (Berbenah), dan Thrive (Bertumbuh).',
      'Tahap pertama, Survive, mengajak pengusaha berani membaca kondisi usaha secara jujur, mengenali masalah paling mendesak, dan menstabilkan fondasi bisnis.',
      'Tahap kedua, Rectify, berfokus pada pembenahan terukur atas penjualan, biaya, stok, piutang, arus kas, dan tata kelola agar aktivitas bisnis berjalan selaras dengan prinsip muamalah.',
      'Tahap ketiga, Thrive, membantu pengusaha mengambil keputusan pertumbuhan yang lebih matang—termasuk memilih permodalan dan layanan keuangan syariah—sehingga skala usaha meningkat tanpa mengorbankan nilai dan keberkahan.',
    ],
  },
  {
    id: 4,
    slug: 'mengapa-pengusaha-perlu-melakukan-diagnosis-usaha',
    title: 'Mengapa Pengusaha Perlu Melakukan Diagnosis Usaha?',
    category: 'Business Insights',
    date: '26 November 2026',
    readTime: '4 menit baca',
    excerpt:
      'Diagnosis usaha membantu pemilik bisnis membedakan antara gejala di permukaan dan akar masalah yang sesungguhnya terjadi di operasional.',
    posterTag: 'S1 — SURVIVE',
    posterTheme: 'cream',
    image: '/images/editorial-business.webp',
    paragraphs: [
      'Banyak pelaku usaha merasa sibuk setiap hari namun tidak melihat kemajuan berarti pada kesehatan finansial bisnisnya. Salah satu penyebab paling umum adalah mengobati gejala, bukan akar persoalan.',
      'Misalnya, ketika kas menipis, reaksi spontan sering kali berupa diskon besar-besaran atau mencari pinjaman cepat. Padahal, bisa jadi masalah utamanya terletak pada piutang macet, stok lambat berputar, atau margin produk yang keliru dihitung.',
      'Melalui diagnosis usaha, pengusaha belajar membaca tujuh indikator vital: penjualan, pelanggan, biaya, stok, piutang, arus kas, dan operasional.',
      'Dalam Sesi 1 REVIVE #3, peserta akan dipandu menggunakan diagnostic worksheet untuk memetakan kondisi nyata usahanya dan memilih satu prioritas utama yang harus dibereskan terlebih dahulu.',
    ],
  },
  {
    id: 5,
    slug: 'kesalahan-pengusaha-dalam-mengambil-keputusan-bisnis',
    title: 'Kesalahan Pengusaha dalam Mengambil Keputusan Bisnis',
    category: 'Business Insights',
    date: '30 November 2026',
    readTime: '4 menit baca',
    excerpt:
      'Mengambil keputusan ekspansi atau pembiayaan berdasarkan asumsi tanpa data dan tanpa kesiapan tata kelola dapat memperberat tekanan bisnis.',
    posterTag: 'BUSINESS INSIGHT',
    posterTheme: 'botanical',
    image: '/images/landscape-strip.webp',
    paragraphs: [
      'Di tengah tekanan bisnis atau godaan tren pasar, pengusaha kerap mengambil keputusan strategis secara tergesa-gesa—mulai dari menambah cabang, menimbun stok berlebihan, hingga mengambil pembiayaan tanpa menghitung kapasitas pengembalian.',
      'Kesalahan lainnya adalah mencampurkan keuangan pribadi dengan keuangan usaha, sehingga pemilik bisnis tidak pernah benar-benar tahu apakah usahanya sedang untung atau sekadar ramai transaksi.',
      'Keputusan bisnis yang matang membutuhkan dua pegangan: data kondisi usaha yang objektif dan kompas nilai yang jelas.',
      'Dengan memadukan evaluasi angka operasional dan prinsip amanah serta kehati-hatian syariah, pengusaha dapat menghindari langkah reaktif dan mulai mengeksekusi prioritas yang berdampak nyata.',
    ],
  },
  {
    id: 6,
    slug: 'mengapa-pengusaha-muslim-perlu-memahami-muamalah',
    title: 'Mengapa Pengusaha Muslim Perlu Memahami Muamalah?',
    category: 'Islamic Business',
    date: '4 Desember 2026',
    readTime: '4 menit baca',
    excerpt:
      'Bisnis bukan sekadar mencari laba, melainkan bagian dari ibadah dan amanah yang menuntut kejelasan akad, keadilan, dan transparansi.',
    posterTag: 'ISLAMIC BUSINESS',
    posterTheme: 'emerald',
    image: '/images/hero-bg.webp',
    paragraphs: [
      'Bagi seorang Muslim, aktivitas jual beli dan pengelolaan usaha tidak terpisah dari nilai-nilai syariat. Cara memperoleh harta sama pentingnya dengan tujuan penggunaan harta tersebut.',
      'Pemahaman fiqih muamalah membantu pengusaha mengenali batas antara transaksi yang sah dan berkah dengan praktik yang berisiko mengandung unsur riba, gharar (ketidakjelasan), atau kezaliman antar pihak.',
      'Kejujuran dalam menyampaikan kondisi produk, amanah terhadap hak karyawan dan mitra, serta kejelasan akad kerja sama adalah fondasi kepercayaan jangka panjang.',
      'Di REVIVE #3, prinsip muamalah tidak dibahas sebatas teori, melainkan dihubungkan langsung dengan praktik keseharian pelaku usaha dan UMKM.',
    ],
  },
  {
    id: 7,
    slug: 'modal-dan-profit-dalam-perspektif-muamalah',
    title: 'Modal dan Profit dalam Perspektif Muamalah',
    category: 'Islamic Business',
    date: '8 Desember 2026',
    readTime: '5 menit baca',
    excerpt:
      'Memahami batasan syariat dalam pengelolaan modal, utang, kemitraan, dan perhitungan keuntungan usaha yang adil dan transparan.',
    posterTag: 'S2 — RECTIFY',
    posterTheme: 'courtyard',
    image: '/images/editorial-courtyard.webp',
    paragraphs: [
      'Ketika usaha membutuhkan tambahan modal, banyak pengusaha hanya melihat kecepatan pencairan dana tanpa mencermati bentuk akad dan konsekuensi syariat maupun finansialnya.',
      'Dalam perspektif muamalah, kerja sama permodalan memiliki aturan main yang jelas—seperti kejelasan pembagian nisbah keuntungan dan tanggung jawab risiko dalam skema syirkah atau mudharabah.',
      'Begitu pula dalam pengelolaan utang usaha: komitmen pelunasan, pencatatan yang rapi, serta transparansi kepada pihak terkait merupakan bagian dari sifat amanah yang dijaga oleh pengusaha Muslim.',
      'Sesi kedua REVIVE #3 bersama Ustadz Oni akan membedah kaidah muamalah dalam modal, transaksi, dan keuntungan secara terstruktur dan aplikatif.',
    ],
  },
  {
    id: 8,
    slug: 'memahami-layanan-keuangan-syariah-untuk-usaha',
    title: 'Memahami Layanan Keuangan Syariah untuk Usaha',
    category: 'Islamic Business',
    date: '12 Desember 2026',
    readTime: '4 menit baca',
    excerpt:
      'Mengenal ragam layanan, akad pembiayaan, struktur biaya, hak dan kewajiban nasabah, serta pertimbangan sebelum mengambil pembiayaan syariah.',
    posterTag: 'S3 — THRIVE',
    posterTheme: 'cream',
    image: '/images/editorial-business.webp',
    paragraphs: [
      'Memilih layanan keuangan untuk mendukung pertumbuhan usaha memerlukan literasi yang memadai. Pengusaha tidak cukup hanya mendengar label syariah, tetapi juga perlu memahami mekanisme akad di baliknya.',
      'Setiap jenis pembiayaan dan layanan perbankan syariah memiliki karakteristik risiko, struktur biaya, persyaratan umum, serta kewajiban nasabah yang berbeda-beda sesuai kebutuhan usaha.',
      'Pertimbangan terpenting sebelum mengambil pembiayaan adalah memastikan usaha sudah memiliki arus kas yang terbaca dan rencana penggunaan dana yang produktif.',
      'Bersama Bank Syariah Indonesia dalam Sesi 3 REVIVE #3, peserta akan membedah pilihan layanan keuangan syariah secara jernih agar dapat mengambil keputusan permodalan dengan tenang dan terukur.',
    ],
  },
  {
    id: 9,
    slug: 'mengenal-empat-sesi-pembelajaran-revive',
    title: 'Mengenal Empat Sesi Pembelajaran REVIVE',
    category: 'REVIVE Updates',
    date: '16 Desember 2026',
    readTime: '4 menit baca',
    excerpt:
      'Dari Diagnosis Usaha, Prinsip Muamalah, Bedah Layanan Keuangan Syariah, hingga penyusunan 30-Day Action Plan di Action Class.',
    posterTag: 'CURRICULUM',
    posterTheme: 'emerald',
    image: '/images/hero-bg.webp',
    paragraphs: [
      'Rangkaian materi REVIVE #3 disusun sebagai satu alur utuh selama satu hari penuh agar peserta tidak pulang dengan catatan yang tercecer, melainkan peta langkah yang tersambung.',
      'Sesi 1 (SURVIVE — Diagnosis Usaha): Membaca kondisi usaha dari tujuh indikator inti dan menemukan satu masalah paling mendesak.',
      'Sesi 2 (RECTIFY — Prinsip Muamalah, Modal & Profit): Membenahi fondasi syariah dalam modal, transaksi, dan profitabilitas.',
      'Sesi 3 (THRIVE — Bedah Layanan Keuangan Syariah): Mengenali pilihan layanan keuangan, akad, kewajiban, dan manajemen risiko pembiayaan.',
      'Sesi 4 (ACTION CLASS): Mengintegrasikan seluruh pembelajaran ke dalam Peta Usaha dan 30-Day Action Plan yang realistis sesuai kapasitas bisnis masing-masing.',
    ],
  },
  {
    id: 10,
    slug: 'kenali-para-narasumber-revive-3',
    title: 'Kenali Para Narasumber REVIVE #3',
    category: 'Speakers & Sessions',
    date: '20 Desember 2026',
    readTime: '3 menit baca',
    excerpt:
      'Kolaborasi praktisi strategi bisnis, asatidz ahli muamalah, dan praktisi keuangan syariah untuk mendampingi pembenahan usaha Anda.',
    posterTag: 'SPEAKERS & PARTNERS',
    posterTheme: 'courtyard',
    image: '/images/editorial-courtyard.webp',
    paragraphs: [
      'REVIVE #3 menghadirkan sinergi antara praktisi bisnis, pembimbing syar’i, dan mitra keuangan syariah agar pembahasan tidak berat sebelah—tetap tajam secara manajerial dan kokoh secara prinsip agama.',
      'S1 — SURVIVE: Praktisi strategi bisnis dan diagnosis usaha yang akan memandu pembedahan indikator bisnis.',
      'S2 — RECTIFY: Ustadz Oni, membahas prinsip muamalah dalam pengelolaan modal, transaksi, dan keuntungan usaha.',
      'S3 — THRIVE: Bank Syariah Indonesia, memaparkan bedah layanan keuangan syariah untuk pelaku usaha.',
      'S4 — ACTION CLASS: Ustadz Muhammad Abduh Tuasikal, menguatkan muamalah aplikatif sekaligus mendampingi penyusunan rencana aksi 30 hari.',
    ],
  },
  {
    id: 11,
    slug: 'apa-yang-akan-anda-bawa-pulang-dari-revive',
    title: 'Apa yang Akan Anda Bawa Pulang dari REVIVE?',
    category: 'REVIVE Updates',
    date: '24 Desember 2026',
    readTime: '3 menit baca',
    excerpt:
      'Lima luaran konkret yang dibawa pulang peserta: Diagnosis Kondisi Usaha, Prioritas Masalah, Pemahaman Muamalah, Literasi Keuangan Syariah, dan 30-Day Action Plan.',
    posterTag: 'TAKE HOME OUTPUT',
    posterTheme: 'cream',
    image: '/images/editorial-business.webp',
    paragraphs: [
      'Sering kali peserta seminar bisnis merasa bersemangat saat acara berlangsung, tetapi bingung harus memulai dari mana keesokan harinya.',
      'REVIVE #3 dirancang sebagai workshop aplikatif agar setiap peserta pulang membawa dokumen kerja yang siap dipakai langsung pada Senin pagi.',
      'Lima hasil utama yang dibawa pulang: (1) Diagnosis Kondisi Usaha, (2) Penetapan Prioritas Masalah paling mendesak, (3) Pemahaman Prinsip Muamalah dalam modal dan profit, (4) Literasi Layanan Keuangan Syariah, serta (5) Peta Usaha dan 30-Day Action Plan yang konkret.',
    ],
  },
  {
    id: 12,
    slug: 'save-the-date-30-januari-2027',
    title: 'Save the Date: 30 Januari 2027',
    category: 'Event Information',
    date: '28 Desember 2026',
    readTime: '2 menit baca',
    excerpt:
      'Catat tanggalnya: Sabtu, 30 Januari 2027 pukul 08.00–17.00 WIB di Royal Ambarrukmo Hotel, Yogyakarta. Target 300 pengusaha Muslim & Muslimah.',
    posterTag: 'EVENT INFORMATION',
    posterTheme: 'botanical',
    image: '/images/landscape-strip.webp',
    ctaUrl: 'https://berbagi.link/shafiyahpreneur/event/detail/revive',
    ctaLabel: 'Beli Tiket Sekarang',
    paragraphs: [
      'Catat agenda awal tahun Anda bersama ekosistem pengusaha Muslim dan Muslimah di Yogyakarta.',
      'Workshop REVIVE #3 — Scale with Soul akan dilaksanakan pada hari Sabtu, 30 Januari 2027, pukul 08.00–17.00 WIB bertempat di Hotel Royal Ambarrukmo, Yogyakarta dengan kapasitas terbatas 300 peserta.',
      'Pendaftaran dan penjualan tiket resmi REVIVE #3 kini telah dibuka untuk kategori Reguler maupun VIP. Amankan kursi Anda sekarang sebelum kuota terpenuhi.',
    ],
  },
]

export function getArticleBySlug(slug: string | undefined): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug)
}

export function getRelatedArticles(currentArticle: Article, limit = 3): Article[] {
  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== currentArticle.slug && a.category === currentArticle.category,
  )
  const others = ARTICLES.filter(
    (a) => a.slug !== currentArticle.slug && a.category !== currentArticle.category,
  )
  return [...sameCategory, ...others].slice(0, limit)
}

