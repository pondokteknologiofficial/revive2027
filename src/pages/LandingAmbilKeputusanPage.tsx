import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Check,
  Coffee,
  Compass,
  Flame,
  MapPin,
  ShoppingBag,
  Sparkles,
  Target,
  Ticket,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BloomingCornerFloral } from '../components/BloomingBotanicals'
import { SeoHead } from '../components/SeoHead'
import { buildEventSchema } from '../data/seoSchemas'
import { SITE_CONFIG } from '../data/siteConfig'

const REVEAL_VIEWPORT = { once: true, amount: 0.15 } as const
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const

const LP_BENEFITS = [
  {
    icon: ArrowUpRight,
    title: 'Ilmu & rencana aksi',
    desc: 'Seminar, action class, peta usaha dan 30-Day Action Plan.',
  },
  {
    icon: Target,
    title: '30 hari pendampingan',
    desc: 'Didampingi empat mentor untuk membantu menjalankan rencana aksi.',
  },
  {
    icon: Users,
    title: 'Relasi bisnis',
    desc: 'Networking dengan pengusaha Muslim, komunitas dan business matchmaking.',
  },
  {
    icon: Sparkles,
    title: 'Bekal bertumbuh',
    desc: '3 webinar praktisi, e-book bisnis syariat, materi, serta benefit partner.',
  },
] as const

const TAKE_HOME_LIST = [
  'Buku panduan & e-book bisnis syariat',
  'Seminar kit & goodie bag merchandise',
  'Materi pembelajaran',
  'Sertifikat peserta',
  'Rencana aksi 30 hari',
]

const KIT_HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: 'Buku Panduan & E-Book',
    desc: 'Materi pembelajaran & panduan bisnis syariat',
  },
  {
    icon: ShoppingBag,
    title: 'Seminar Kit & Goodie Bag',
    desc: 'Perlengkapan & merchandise resmi peserta',
  },
  {
    icon: Award,
    title: 'Sertifikat Peserta',
    desc: 'Penghargaan resmi keikutsertaan REVIVE #3',
  },
  {
    icon: Compass,
    title: '30-Day Action Plan',
    desc: 'Peta langkah strategis pasca seminar',
  },
] as const

const LP_SPEAKERS = [
  {
    topic: 'BUSINESS & PERSONAL DEVELOPMENT',
    name: 'Coach Wulan',
    photo: '/images/speaker-coach-wulan.webp',
    desc: 'Diagnosis usaha: memahami kondisi bisnis dan menentukan arah perbaikan.',
  },
  {
    topic: 'MUAMALAH',
    name: 'Dr. H. Oni Sahroni, MA',
    photo: '/images/speaker-oni-sahroni.webp',
    desc: 'Prinsip syariat dalam bisnis, permodalan dan pengelolaan keuntungan.',
  },
  {
    topic: 'LITERASI KEUANGAN SYARIAH',
    name: 'Arief Adhi Sanjaya',
    photo: '/images/speaker-arief-adhi-sanjaya.webp',
    desc: 'Memahami akad, biaya, kewajiban dan risiko layanan keuangan syariah.',
  },
] as const

const LP_MENTORS = [
  {
    num: '01',
    role: 'PONDASI KEUANGAN',
    name: 'Coach Arifin',
    desc: 'Ahli pondasi keuangan: membantu membenahi pengelolaan kas, pencatatan, dan keputusan finansial usaha.',
  },
  {
    num: '02',
    role: 'PERSONALITY & DIAGNOSA LIFE',
    name: 'Coach Wulan',
    desc: 'Ahli personality & diagnosa life: mendampingi penguatan karakter pengusaha dan memetakan prioritas hidup serta bisnis.',
  },
  {
    num: '03',
    role: 'DIGITAL & BRANDING',
    name: 'Mas Rizky',
    desc: 'Ahli digital & branding: mengoptimalkan positioning brand, pemasaran digital, dan daya saing bisnis di pasar.',
  },
  {
    num: '04',
    role: 'SURVIVOR DALAM BISNIS',
    name: 'Coach Ella',
    desc: 'Business survivor: mendampingi strategi bertahan melewati masa krisis hingga usaha kembali bangkit dan kokoh.',
  },
] as const

const REGULAR_FEATURES = [
  'Seluruh sesi seminar & action class',
  '30 hari pendampingan bersama mentor',
  'Buku panduan & fasilitas peserta',
  'Akses konsultasi & benefit partner',
  'Coffee break & lunch',
]

const VIP_FEATURES = [
  'Seluruh benefit Regular',
  'Tempat duduk baris depan',
  'Q&A eksklusif & notulensi studi kasus',
  'Kuota konsultasi 2×',
  'Extra cashback & akses kolaborasi eksklusif',
]

export function LandingAmbilKeputusanPage() {
  return (
    <div id="awal" className="min-h-screen bg-cream text-emerald-deep">
      <SeoHead
        title="REVIVE #3 — Belajar 1 Hari, Optimasi 30 Hari | Shafiyah Preneur"
        description="Belajar 1 hari, optimasi 30 hari di REVIVE #3 — Bertahan, Berbenah, Bertumbuh. Sabtu, 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta. Seminar pengusaha Muslim & program 30 hari pendampingan bersama 4 mentor."
        path="/landingpage"
        image="/images/hero-bg.jpg"
        structuredData={[buildEventSchema()]}
      />

      {/* Focused Standalone LP Header */}
      <header className="sticky top-0 z-50 bg-[#040d1b]/95 backdrop-blur-md border-b-2 border-gold/40 shadow-lg">
        <div className="container mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
          <a href="#awal" className="inline-flex flex-col leading-none group">
            <span className="font-display text-lg font-extrabold tracking-wide text-cream">
              REVIVE <span className="text-gold">#3</span>
            </span>
            <span className="font-body text-[9px] font-semibold tracking-[0.16em] uppercase text-gold mt-0.5">
              Bertahan · Berbenah · Bertumbuh
            </span>
          </a>

          <nav aria-label="Navigasi Landing Page" className="hidden sm:flex items-center gap-7">
            <a
              href="#benefit"
              className="font-body text-xs md:text-sm font-semibold text-cream/85 hover:text-gold transition-colors"
            >
              Benefit
            </a>
            <a
              href="#pembicara"
              className="font-body text-xs md:text-sm font-semibold text-cream/85 hover:text-gold transition-colors"
            >
              Pembicara
            </a>
            <a
              href="#mentor"
              className="font-body text-xs md:text-sm font-semibold text-cream/85 hover:text-gold transition-colors"
            >
              Mentor
            </a>
          </nav>

          <a
            href="#tiket"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f1ca63] via-[#ddb042] to-[#f4d47c] text-[#051121] font-body text-xs font-extrabold uppercase tracking-wider px-4 sm:px-5 py-2.5 hover:brightness-105 transition-all shadow-[0_6px_22px_rgba(221,176,66,0.38)]"
          >
            <span>Pilih Tiket</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#040d1b] text-cream py-16 md:py-24">
        <picture className="pointer-events-none absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-bg-mobile.webp" type="image/webp" />
          <img
            src="/images/hero-bg.webp"
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover opacity-35"
          />
        </picture>
        <div
          className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(221,176,66,0.45), transparent 70%)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040d1b]/70 via-[#071830]/60 to-[#030a15]/95" />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/55 px-4 py-1.5 mb-5">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="font-body text-[11px] uppercase tracking-[0.2em] text-gold font-bold">
                  REVIVE #3 · BERTAHAN, BERBENAH, BERTUMBUH
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[62px] font-extrabold text-cream leading-[1.03] tracking-tight mb-5">
                Belajar 1 hari.{' '}
                <span className="block sm:inline italic font-serif-accent bg-gradient-to-r from-[#f3d078] via-[#ddb042] to-[#fbe49b] bg-clip-text text-transparent font-bold">
                  Optimasi 30 hari.
                </span>
              </h1>

              <p className="font-body text-base md:text-lg text-cream/90 leading-relaxed max-w-xl mb-8">
                Saatnya berbenah bersama pengusaha Muslim lainnya. Bukan hanya pulang membawa ilmu,
                tetapi juga membawa rencana aksi dan pendampingan untuk menjalankannya.
              </p>

              <div className="mb-10">
                <a
                  href="#tiket"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#f1ca63] via-[#ddb042] to-[#f4d47c] text-[#051121] font-body text-sm font-extrabold uppercase tracking-wider px-8 py-4 hover:brightness-105 hover:-translate-y-0.5 transition-all shadow-[0_14px_40px_rgba(221,176,66,0.45)]"
                >
                  <span>Ambil keputusan sekarang</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="pt-6 border-t border-gold/35 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg">
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[0.22em] text-gold font-bold mb-1">
                    Waktu
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-cream">
                    Sabtu, 30 Januari 2027
                  </p>
                  <p className="font-body text-xs text-cream/80 mt-0.5 font-medium">08.00–17.00 WIB</p>
                </div>
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[0.22em] text-gold font-bold mb-1">
                    Lokasi
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-cream">
                    Royal Ambarrukmo Hotel
                  </p>
                  <p className="font-body text-xs text-cream/80 mt-0.5 font-medium">Yogyakarta</p>
                </div>
              </div>
            </motion.div>

            {/* Right Summary Card ("YOUR NEXT CHAPTER") */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-[#faf7ef] text-emerald-deep border-2 border-gold p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between gap-4 pb-5 border-b-2 border-emerald-deep/10 mb-6">
                  <img
                    src="/images/logo-shafiyah-preneur-gold.webp"
                    alt="Shafiyah Preneur"
                    className="h-10 w-auto object-contain"
                  />
                  <span className="px-3 py-1 rounded-full bg-emerald-deep text-gold font-body text-[10px] font-bold uppercase tracking-[0.2em]">
                    Your Next Chapter
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-white border-2 border-emerald-deep/15 p-5 flex items-start gap-4 shadow-sm">
                    <span className="font-display text-4xl font-extrabold text-emerald-deep leading-none shrink-0">
                      01
                    </span>
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-[0.2em] text-gold font-bold mb-1">
                        Hari Seminar
                      </p>
                      <h2 className="font-display text-xl font-bold text-emerald-deep mb-1">
                        Belajar &amp; merumuskan
                      </h2>
                      <p className="font-body text-xs sm:text-sm text-emerald-deep/80 leading-relaxed">
                        Perspektif bisnis, prinsip muamalah dan rencana aksi.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center text-gold">
                    <div className="w-8 h-8 rounded-full bg-emerald-deep text-gold flex items-center justify-center shadow-sm">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#061427] to-[#0e294b] text-cream border-2 border-gold p-5 flex items-start gap-4 shadow-lg">
                    <span className="font-display text-4xl font-extrabold text-gold leading-none shrink-0">
                      30
                    </span>
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-[0.2em] text-gold font-bold mb-1">
                        Hari Pendampingan
                      </p>
                      <h2 className="font-display text-xl font-bold text-cream mb-1">
                        Bergerak &amp; mengoptimalkan
                      </h2>
                      <p className="font-body text-xs sm:text-sm text-cream/85 leading-relaxed">
                        Bersama 4 mentor: pondasi keuangan, personality &amp; diagnosa life, digital
                        &amp; branding, serta survivor bisnis.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 pt-4 border-t border-emerald-deep/10 text-center font-display italic text-sm font-semibold text-emerald-deep">
                  Satu keputusan untuk memulai perubahan.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BENEFITS & TAKE-HOME KIT SECTION */}
      <section id="benefit" className="relative py-20 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: REVEAL_EASE }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-2">
              Apa yang Anda Dapatkan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-deep mb-3">
              Lebih dari sebuah seminar.
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-deep/80 font-medium">
              Satu hari belajar. Satu bulan berproses. Banyak bekal untuk dibawa pulang.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {LP_BENEFITS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: REVEAL_EASE }}
                  className="bg-white rounded-2xl p-6 border-2 border-emerald-deep/15 border-t-4 border-t-gold shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-deep text-gold flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-emerald-deep mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-emerald-deep/80 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Take-Home Kit Two-Column Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
            className="rounded-3xl bg-white border-2 border-emerald-deep/20 p-5 sm:p-8 shadow-lg grid lg:grid-cols-12 gap-7 items-center"
          >
            {/* Left Executive Kit Icon Showcase (~58%) */}
            <div
              className="lg:col-span-7 relative rounded-2xl overflow-hidden border-2 border-gold/60 p-5 sm:p-6 shadow-[0_18px_50px_rgba(4,13,27,0.35)] flex flex-col justify-between"
              style={{
                background:
                  'radial-gradient(ellipse at 40% 25%, #122d52 0%, #071529 70%, #040d1b 100%)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold text-[#051121] font-body text-[10px] uppercase tracking-[0.16em] font-extrabold shadow-sm">
                  Exclusive Participant Kit
                </span>
                <span className="font-body text-[11px] uppercase tracking-[0.16em] text-gold font-bold">
                  REVIVE #3
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {KIT_HIGHLIGHTS.map((kit) => {
                  const KitIcon = kit.icon
                  return (
                    <div
                      key={kit.title}
                      className="rounded-xl bg-white/[0.06] border border-gold/40 hover:border-gold hover:bg-white/[0.09] p-4 flex items-start gap-3.5 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f1ca63] to-[#ddb042] text-[#051121] flex items-center justify-center shrink-0 shadow-md">
                        <KitIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-cream leading-snug">
                          {kit.title}
                        </p>
                        <p className="font-body text-xs text-cream/80 mt-1 leading-relaxed">
                          {kit.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right Checklist (~42%) */}
            <div className="lg:col-span-5">
              <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-bold mb-1.5">
                Bekal Peserta
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-deep mb-5">
                Yang Anda bawa pulang.
              </h3>
              <ul className="space-y-3.5">
                {TAKE_HOME_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="font-body text-sm sm:text-base text-emerald-deep font-semibold">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. VENUE & FACILITIES SECTION */}
      <section className="relative py-20 bg-[#040d1b] text-cream overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <BloomingCornerFloral position="top-right" tone="gold" />
        <BloomingCornerFloral position="bottom-left" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl overflow-hidden border-2 border-gold/55 shadow-[0_24px_65px_rgba(0,0,0,0.65)] bg-[#051121] group">
                <img
                  src="/images/royal-ambarrukmo-ballroom.jpg"
                  alt="Ballroom Royal Ambarrukmo Hotel Yogyakarta"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[260px] sm:h-[323px] object-cover block group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="mt-2.5">
                <a
                  href="https://www.bridestory.com/royal-ambarrukmo-yogyakarta/projects/the-kasultanan-ballroom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-body text-[11px] text-cream/65 hover:text-gold transition-colors"
                >
                  <span>Foto ballroom Royal Ambarrukmo · penataan acara dapat berbeda</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.1, ease: REVEAL_EASE }}
              className="lg:col-span-6"
            >
              <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-2">
                Tempat &amp; Fasilitas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-cream mb-3">
                Royal Ambarrukmo Yogyakarta.
              </h2>
              <p className="font-body text-sm md:text-base text-cream/85 leading-relaxed mb-7">
                Ruang nyaman untuk belajar, berdiskusi, dan membangun relasi bisnis.
              </p>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-xl bg-white/[0.06] border border-gold/40 px-4 py-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gold text-[#051121] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-cream">Ballroom</p>
                    <p className="font-body text-xs text-cream/80">Venue hotel bintang lima</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl bg-white/[0.06] border border-gold/40 px-4 py-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gold text-[#051121] flex items-center justify-center shrink-0">
                    <Coffee className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-cream">
                      Coffee break &amp; lunch
                    </p>
                    <p className="font-body text-xs text-cream/80">Termasuk fasilitas acara</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl bg-white/[0.06] border border-gold/40 px-4 py-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gold text-[#051121] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-cream">30 Januari 2027</p>
                    <p className="font-body text-xs text-cream/80">08.00–17.00 WIB</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SPEAKERS SECTION */}
      <section id="pembicara" className="relative py-20 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: REVEAL_EASE }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-2">
              Pembicara Seminar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-deep">
              Belajar langsung dari para ahli.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LP_SPEAKERS.map((speaker, idx) => (
              <motion.div
                key={speaker.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: REVEAL_EASE }}
                className="rounded-2xl overflow-hidden border-2 border-emerald-deep/25 hover:border-gold bg-[#061427] text-cream shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden bg-cream border-b-2 border-gold/50">
                  <img
                    src={speaker.photo}
                    alt={speaker.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-gold mb-1.5">
                    {speaker.topic}
                  </p>
                  <h3 className="font-display text-xl font-bold text-cream mb-2">
                    {speaker.name}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-cream/85 leading-relaxed">
                    {speaker.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action Class Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.08, ease: REVEAL_EASE }}
            className="mt-8 rounded-2xl bg-[#061427] text-cream border-2 border-gold/55 border-l-8 border-l-gold p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl"
          >
            <div>
              <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-bold mb-1">
                Action Class
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-cream mb-1">
                Peta Usaha &amp; 30-Day Action Plan
              </h3>
              <p className="font-body text-sm text-cream/85">
                Susun rencana tindakan yang dapat mulai Anda jalankan setelah acara.
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gold text-[#051121] flex items-center justify-center shrink-0 shadow-md">
              <Compass className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. 30-DAY MENTORING SECTION */}
      <section id="mentor" className="relative py-20 bg-[#040d1b] text-cream overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(ellipse, rgba(221,176,66,0.35), transparent 70%)' }}
        />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: REVEAL_EASE }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-2">
              30 Hari Pendampingan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-cream mb-3">
              Setelah seminar, Anda tidak berproses sendiri.
            </h2>
            <p className="font-body text-sm md:text-base text-cream/85">
              Empat mentor. Empat pilar pendampingan untuk mengoptimalkan diri dan usaha Anda.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LP_MENTORS.map((mentor, idx) => (
              <motion.div
                key={mentor.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: REVEAL_EASE }}
                className="rounded-2xl bg-gradient-to-b from-[#0d2749] to-[#061427] border-2 border-gold/45 hover:border-gold p-6 flex flex-col shadow-[0_18px_50px_rgba(0,0,0,0.45)] hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-display text-4xl font-extrabold text-gold leading-none">
                    {mentor.num}
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-gold/15 border border-gold/40 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-gold" />
                  </span>
                </div>
                <span className="inline-block self-start px-2.5 py-1 rounded-md bg-gold/15 border border-gold/35 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-gold mb-2.5">
                  {mentor.role}
                </span>
                <h3 className="font-display text-xl font-bold text-cream mb-2">{mentor.name}</h3>
                <p className="font-body text-sm text-cream/85 leading-relaxed">{mentor.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TICKET & PRICING SECTION (SPECIAL PRICE AWAL TAHUN + NORMAL PRICE) */}
      <section id="tiket" className="relative py-20 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-right" tone="navy" />
        <BloomingCornerFloral position="bottom-left" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-5xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: REVEAL_EASE }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-2">
              Pilih Tiket Anda
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-deep mb-3">
              Investasi untuk berbenah.
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-deep/80 font-medium">
              Tersedia promo khusus Awal Tahun 2027 untuk kelas Regular, maupun pilihan VIP.
            </p>
          </motion.div>

          {/* Featured Ticket Promo: SPECIAL PRICE AWAL TAHUN 2027 (REGULAR ONLY) */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061427] via-[#0d2749] to-[#040d1b] text-cream border-2 border-gold p-6 sm:p-9 shadow-[0_28px_85px_rgba(10,27,51,0.4)] mb-10 max-w-4xl mx-auto"
          >
            <div
              className="pointer-events-none absolute -top-24 right-1/4 w-96 h-48 rounded-full opacity-35 blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(221,176,66,0.55), transparent 70%)' }}
            />
            <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold/25" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#f1ca63] to-[#ddb042] text-[#051121] font-body text-[10px] font-extrabold uppercase tracking-[0.18em] shadow-sm">
                    <Flame className="w-3.5 h-3.5" />
                    Khusus 25 Tiket Pertama
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-gold/45 text-gold font-body text-[10px] font-bold uppercase tracking-[0.16em]">
                    Special Price Regular
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-cream leading-tight mb-3">
                  <span className="text-gold">SPECIAL PRICE</span> AWAL TAHUN 2027!
                </h3>

                <p className="font-body text-sm text-cream/90 leading-relaxed mb-3">
                  Awali tahun dengan langkah baru untuk bisnis yang lebih baik. Nikmati harga spesial
                  untuk mengikuti seluruh rangkaian Seminar &amp; Workshop{' '}
                  <strong className="text-gold">REVIVE #3 – Bertahan, Berbenah, Bertumbuh</strong>.
                </p>

                <p className="font-body text-sm text-cream/85 leading-relaxed mb-4">
                  Dapatkan akses seluruh sesi, konsultasi bisnis, networking, mentoring 30 hari,
                  evaluasi 90 hari, seminar kit, sertifikat, hingga coffee break &amp; lunch di
                  hotel bintang 5.
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-body text-gold font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    30 Januari 2027 · Royal Ambarrukmo Hotel, Yogyakarta
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#faf7ef] text-emerald-deep border-2 border-gold p-5 sm:p-6 shadow-xl">
                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-gold font-extrabold mb-0.5">
                  Special Awal Tahun 2027
                </p>
                <p className="font-display text-xl font-extrabold text-emerald-deep mb-2">
                  Special Price Regular
                </p>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-body text-sm text-emerald-deep/45 line-through font-semibold">
                    Rp950.000
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-deep text-gold font-body text-[10px] font-bold uppercase tracking-wider">
                    Hemat Rp450rb
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5 pb-4 mb-4 border-b border-emerald-deep/15">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-emerald-deep">
                    Rp500.000
                  </span>
                  <span className="font-body text-xs font-bold text-emerald-deep/70">
                    / peserta
                  </span>
                </div>

                <p className="font-body text-xs font-bold text-emerald-deep mb-4 flex items-start gap-2">
                  <Flame className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Khusus 25 tiket pertama! Jangan lewatkan kesempatan spesial ini.</span>
                </p>

                <a
                  href={SITE_CONFIG.ticketSpecialPriceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-pixel-name="Tiket Regular Special Price Awal Tahun 2027 REVIVE #3"
                  data-pixel-value="500000"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f1ca63] via-[#ddb042] to-[#f4d47c] text-[#051121] font-body text-xs sm:text-sm font-extrabold uppercase tracking-wider px-5 py-4 hover:brightness-105 transition-all shadow-[0_10px_28px_rgba(221,176,66,0.45)]"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Ambil Special Price Regular</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto items-stretch">
            {/* Regular Ticket */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
              className="rounded-3xl bg-white border-2 border-emerald-deep/30 p-7 sm:p-8 shadow-lg hover:-translate-y-1 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-deep/10 font-body text-[10px] uppercase tracking-[0.2em] font-bold text-emerald-deep">
                    REVIVE #3
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-deep mb-1">
                  Regular
                </h3>
                <p className="font-body text-xs text-emerald-deep/65 font-medium mb-4">
                  Harga normal reguler
                </p>

                <div className="pb-5 mb-6 border-b-2 border-emerald-deep/10 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-emerald-deep">
                    Rp950.000
                  </span>
                  <span className="font-body text-xs font-semibold text-emerald-deep/70">
                    / peserta
                  </span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {REGULAR_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-deep/10 text-emerald-deep flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="font-body text-sm font-medium text-emerald-deep/90">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={SITE_CONFIG.ticketRegulerUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-pixel-name="Tiket Regular REVIVE #3"
                data-pixel-value="950000"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-deep text-cream font-body text-sm font-extrabold uppercase tracking-wider px-6 py-4 hover:bg-emerald-dark transition-all shadow-md"
              >
                <span>Pilih Regular</span>
                <ArrowUpRight className="w-4 h-4 text-gold" />
              </a>
            </motion.div>

            {/* VIP Ticket */}
            <motion.div
              initial={{ opacity: 0, y: 34, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.6, delay: 0.1, ease: REVEAL_EASE }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061427] via-[#0d2749] to-[#040d1b] text-cream border-2 border-gold p-7 sm:p-8 shadow-[0_28px_85px_rgba(10,27,51,0.45)] hover:-translate-y-1 transition-transform flex flex-col justify-between"
            >
              <div
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full opacity-40 blur-2xl"
                style={{ background: 'radial-gradient(circle, rgba(221,176,66,0.55), transparent 70%)' }}
              />
              <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold/25" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#f1ca63] to-[#ddb042] text-[#051121] font-body text-[10px] font-extrabold uppercase tracking-[0.18em] shadow-sm">
                    Extra Benefits
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-cream mb-1">
                  VIP
                </h3>
                <p className="font-body text-xs text-cream/75 font-medium mb-4">Harga normal</p>

                <div className="pb-5 mb-6 border-b border-gold/35 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-gold">
                    Rp1.100.000
                  </span>
                  <span className="font-body text-xs font-semibold text-cream/80">/ peserta</span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {VIP_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-gold/20 border border-gold/50 text-gold flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="font-body text-sm font-medium text-cream/95">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={SITE_CONFIG.ticketVipUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-pixel-name="Tiket VIP REVIVE #3"
                data-pixel-value="1100000"
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f1ca63] via-[#ddb042] to-[#f4d47c] text-[#051121] font-body text-sm font-extrabold uppercase tracking-wider px-6 py-4 hover:brightness-105 transition-all shadow-[0_12px_36px_rgba(221,176,66,0.45)]"
              >
                <span>Pilih VIP</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <p className="mt-8 text-center font-body text-xs sm:text-sm text-emerald-deep/75">
            Harga dan ketersediaan terkini mengikuti halaman pendaftaran resmi.{' '}
            <a
              href={SITE_CONFIG.contactWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-emerald-deep underline underline-offset-4 hover:text-gold transition-colors"
            >
              <span>Tanya admin</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>
      </section>

      {/* 7. CLOSING CTA SECTION */}
      <section className="relative py-24 bg-[#030a15] text-cream text-center overflow-hidden">
        <picture className="pointer-events-none absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-bg-mobile.webp" type="image/webp" />
          <img
            src="/images/hero-bg.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-25"
          />
        </picture>
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(ellipse, rgba(221,176,66,0.45), transparent 70%)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[#040d1b]/60" />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: REVEAL_EASE }}
          className="relative z-10 container mx-auto max-w-3xl px-5"
        >
          <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-bold mb-3">
            REVIVE #3 · BERTAHAN, BERBENAH, BERTUMBUH
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-cream mb-4 leading-tight">
            Kalau bukan sekarang,{' '}
            <span className="italic font-serif-accent bg-gradient-to-r from-[#f3d078] via-[#ddb042] to-[#fbe49b] bg-clip-text text-transparent font-bold">
              kapan lagi?
            </span>
          </h2>
          <p className="font-body text-sm sm:text-lg text-cream/85 mb-9">
            Mari berbenah bersama pengusaha Muslim lainnya.
          </p>
          <a
            href="#tiket"
            className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#f1ca63] via-[#ddb042] to-[#f4d47c] text-[#051121] font-body text-sm font-extrabold uppercase tracking-wider px-9 py-4 hover:brightness-105 hover:-translate-y-0.5 transition-all shadow-[0_14px_40px_rgba(221,176,66,0.45)]"
          >
            <span>Amankan tiket saya</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </section>

      {/* Standalone LP Footer */}
      <footer className="bg-[#030a15] border-t border-gold/25 text-cream pt-8 pb-24 sm:pb-8 px-5">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <img
            src="/images/logo-shafiyah-preneur-gold.webp"
            alt="Shafiyah Preneur"
            loading="lazy"
            decoding="async"
            className="h-9 w-auto object-contain"
          />
          <p className="font-body text-xs text-cream/75 font-medium">
            REVIVE #3 — 30 Januari 2027
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-body text-xs font-bold text-gold hover:text-gold/80 transition-colors"
          >
            <span>Website resmi</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>

      {/* Sticky Mobile Closing Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#040d1b]/95 backdrop-blur-md border-t-2 border-gold/50 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="min-w-0">
          <p className="font-display text-xs font-bold text-cream truncate">
            Special Awal Tahun · 25 Tiket
          </p>
          <p className="font-body text-[10px] text-gold font-semibold">
            Regular Rp500rb · Normal VIP Rp1,1jt
          </p>
        </div>
        <a
          href="#tiket"
          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#f1ca63] to-[#ddb042] text-[#051121] font-body text-xs font-extrabold uppercase tracking-wider px-4 py-2.5 shrink-0 shadow-md"
        >
          <span>Pilih Tiket</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
