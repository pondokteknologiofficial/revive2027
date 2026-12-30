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
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BloomingCornerFloral } from '../components/BloomingBotanicals'
import { SeoHead } from '../components/SeoHead'
import { buildEventSchema } from '../data/seoSchemas'
import { SITE_CONFIG } from '../data/siteConfig'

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
        description="Belajar 1 hari, optimasi 30 hari di REVIVE #3 — Scale with Soul. Sabtu, 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta. Seminar pengusaha Muslim & program 30 hari pendampingan bersama 4 mentor."
        path="/landingpage"
        image="/images/hero-bg.jpg"
        structuredData={[buildEventSchema()]}
      />

      {/* Focused Standalone LP Header */}
      <header className="sticky top-0 z-50 bg-[#061426]/95 backdrop-blur-md border-b border-gold/25">
        <div className="container mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
          <a href="#awal" className="inline-flex flex-col leading-none group">
            <span className="font-display text-lg font-bold tracking-wide text-cream">
              REVIVE <span className="text-gold">#3</span>
            </span>
            <span className="font-body text-[9px] tracking-[0.26em] uppercase text-gold/85 mt-0.5">
              Scale with Soul
            </span>
          </a>

          <nav aria-label="Navigasi Landing Page" className="hidden sm:flex items-center gap-7">
            <a
              href="#benefit"
              className="font-body text-xs md:text-sm font-medium text-cream/80 hover:text-gold transition-colors"
            >
              Benefit
            </a>
            <a
              href="#pembicara"
              className="font-body text-xs md:text-sm font-medium text-cream/80 hover:text-gold transition-colors"
            >
              Pembicara
            </a>
            <a
              href="#mentor"
              className="font-body text-xs md:text-sm font-medium text-cream/80 hover:text-gold transition-colors"
            >
              Mentor
            </a>
          </nav>

          <a
            href="#tiket"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gold text-emerald-deep font-body text-xs font-bold uppercase tracking-wider px-4 sm:px-5 py-2.5 hover:bg-gold/90 transition-colors shadow-sm"
          >
            <span>Pilih Tiket</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-emerald-deep text-cream py-16 md:py-24">
        <picture className="pointer-events-none absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-bg-mobile.webp" type="image/webp" />
          <img
            src="/images/hero-bg.webp"
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover opacity-30"
          />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#051121]/75 via-[#081a33]/65 to-[#051121]/90" />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <p className="font-body text-xs uppercase tracking-[0.26em] text-gold font-semibold mb-4">
                REVIVE #3 · SCALE WITH SOUL
              </p>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-cream leading-[1.08] tracking-tight mb-5">
                Belajar 1 hari.{' '}
                <span className="block sm:inline italic font-serif-accent text-gold font-semibold">
                  Optimasi 30 hari.
                </span>
              </h1>

              <p className="font-body text-base md:text-lg text-cream/85 leading-relaxed max-w-xl mb-8">
                Saatnya berbenah bersama pengusaha Muslim lainnya. Bukan hanya pulang membawa ilmu,
                tetapi juga membawa rencana aksi dan pendampingan untuk menjalankannya.
              </p>

              <div className="mb-10">
                <a
                  href="#tiket"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gold text-emerald-deep font-body text-sm font-bold uppercase tracking-wider px-7 py-4 hover:bg-gold/90 transition-all shadow-lg"
                >
                  <span>Ambil keputusan sekarang</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="pt-6 border-t border-gold/25 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg">
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-1">
                    Waktu
                  </p>
                  <p className="font-display text-base font-bold text-cream">
                    Sabtu, 30 Januari 2027
                  </p>
                  <p className="font-body text-xs text-cream/75 mt-0.5">08.00–17.00 WIB</p>
                </div>
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-1">
                    Lokasi
                  </p>
                  <p className="font-display text-base font-bold text-cream">
                    Royal Ambarrukmo Hotel
                  </p>
                  <p className="font-body text-xs text-cream/75 mt-0.5">Yogyakarta</p>
                </div>
              </div>
            </motion.div>

            {/* Right Summary Card ("YOUR NEXT CHAPTER") */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-card text-emerald-deep border-2 border-[#ded7ba] p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-border mb-6">
                  <img
                    src="/images/logo-shafiyah-preneur-gold.webp"
                    alt="Shafiyah Preneur"
                    className="h-10 w-auto object-contain"
                  />
                  <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-deep/60">
                    Your Next Chapter
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-cream/80 border border-border p-5 flex items-start gap-4">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-gold leading-none shrink-0">
                      01
                    </span>
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-[0.2em] text-emerald-deep/60 font-bold mb-1">
                        Hari Seminar
                      </p>
                      <h2 className="font-display text-xl font-bold text-emerald-deep mb-1">
                        Belajar &amp; merumuskan
                      </h2>
                      <p className="font-body text-xs sm:text-sm text-emerald-deep/75 leading-relaxed">
                        Perspektif bisnis, prinsip muamalah dan rencana aksi.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center text-gold">
                    <ArrowDown className="w-5 h-5" />
                  </div>

                  <div className="rounded-2xl bg-emerald-deep text-cream border border-gold/45 p-5 flex items-start gap-4 shadow-md">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-gold leading-none shrink-0">
                      30
                    </span>
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-[0.2em] text-gold font-bold mb-1">
                        Hari Pendampingan
                      </p>
                      <h2 className="font-display text-xl font-bold text-cream mb-1">
                        Bergerak &amp; mengoptimalkan
                      </h2>
                      <p className="font-body text-xs sm:text-sm text-cream/80 leading-relaxed">
                        Bersama 4 mentor: pondasi keuangan, personality &amp; diagnosa life, digital
                        &amp; branding, serta survivor bisnis.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 pt-4 border-t border-border text-center font-display italic text-sm text-emerald-deep/75">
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
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
              Apa yang Anda Dapatkan
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep mb-3">
              Lebih dari sebuah seminar.
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-deep/75">
              Satu hari belajar. Satu bulan berproses. Banyak bekal untuk dibawa pulang.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {LP_BENEFITS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="bg-card rounded-2xl p-6 border-2 border-[#ded7ba] shadow-sm flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-deep text-gold flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-emerald-deep mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-emerald-deep/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Take-Home Kit Two-Column Card */}
          <div className="rounded-3xl bg-card border-2 border-[#ded7ba] p-5 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-7 items-center">
            {/* Left HTML/CSS Visual Mockup (~58%) */}
            <div
              role="img"
              aria-label="Ilustrasi booklet, goodie bag, seminar kit dan sertifikat REVIVE"
              className="lg:col-span-7 relative rounded-2xl overflow-hidden min-h-[300px] p-5 sm:p-6 flex flex-col justify-between border border-gold/30"
              style={{
                background: 'radial-gradient(ellipse at 48% 40%, #efe2c8 0%, #d8c19d 100%)',
              }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
                <div className="rounded-xl bg-emerald-deep text-cream p-3.5 shadow-md border border-gold/40 flex flex-col justify-between min-h-[145px]">
                  <span className="font-body text-[9px] uppercase tracking-[0.18em] text-gold font-bold">
                    REVIVE #3
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold leading-snug">Business Guide</p>
                    <p className="font-body text-[10px] italic text-gold/90 mt-1">
                      Scale with soul
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#f8f4ea] text-emerald-deep p-3.5 shadow-md border border-emerald-deep/15 flex flex-col justify-between min-h-[145px]">
                  <div className="w-8 h-3 border-2 border-b-0 border-gold rounded-t-full mx-auto -mt-1" />
                  <div className="text-center">
                    <p className="font-display text-sm font-bold tracking-wide">REVIVE</p>
                    <p className="font-body text-[9px] uppercase tracking-[0.16em] text-gold font-bold mt-1">
                      Goodie Bag
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#0e2747] text-cream p-3.5 shadow-md border border-gold/35 flex flex-col justify-between min-h-[145px]">
                  <BookOpen className="w-4 h-4 text-gold" />
                  <div>
                    <p className="font-display text-sm font-bold">REVIVE</p>
                    <p className="font-body text-[9px] uppercase tracking-[0.16em] text-gold/90 mt-1">
                      Seminar Kit
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white text-emerald-deep p-3.5 shadow-md border-2 border-gold/60 flex flex-col justify-between min-h-[145px]">
                  <Award className="w-4 h-4 text-gold ml-auto" />
                  <div>
                    <p className="font-body text-[9px] uppercase tracking-[0.16em] text-gold font-bold">
                      REVIVE #3
                    </p>
                    <p className="font-display text-sm font-bold mt-0.5">Sertifikat</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center font-body text-[11px] text-emerald-deep/70 italic">
                Ilustrasi fasilitas · desain aktual mengikuti panitia
              </p>
            </div>

            {/* Right Checklist (~42%) */}
            <div className="lg:col-span-5">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-1.5">
                Bekal Peserta
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-emerald-deep mb-5">
                Yang Anda bawa pulang.
              </h3>
              <ul className="space-y-3">
                {TAKE_HOME_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-deep text-gold flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="font-body text-sm sm:text-base text-emerald-deep/85 font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VENUE & FACILITIES SECTION */}
      <section className="relative py-20 bg-emerald-deep text-cream overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <BloomingCornerFloral position="top-right" tone="gold" />
        <BloomingCornerFloral position="bottom-left" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-2xl bg-[#051121]">
                <img
                  src="/images/royal-ambarrukmo-ballroom.jpg"
                  alt="Ballroom Royal Ambarrukmo Hotel Yogyakarta"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[260px] sm:h-[323px] object-cover block"
                />
              </div>
              <div className="mt-2.5">
                <a
                  href="https://www.bridestory.com/royal-ambarrukmo-yogyakarta/projects/the-kasultanan-ballroom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-body text-[11px] text-cream/60 hover:text-gold transition-colors"
                >
                  <span>Foto ballroom Royal Ambarrukmo · penataan acara dapat berbeda</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
                Tempat &amp; Fasilitas
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-3">
                Royal Ambarrukmo Yogyakarta.
              </h2>
              <p className="font-body text-sm md:text-base text-cream/80 leading-relaxed mb-7">
                Ruang nyaman untuk belajar, berdiskusi, dan membangun relasi bisnis.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl bg-cream/[0.06] border border-gold/25 px-4 py-3.5">
                  <Building2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-base font-bold text-cream">Ballroom</p>
                    <p className="font-body text-xs text-cream/75">Venue hotel bintang lima</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl bg-cream/[0.06] border border-gold/25 px-4 py-3.5">
                  <Coffee className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-base font-bold text-cream">
                      Coffee break &amp; lunch
                    </p>
                    <p className="font-body text-xs text-cream/75">Termasuk fasilitas acara</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl bg-cream/[0.06] border border-gold/25 px-4 py-3.5">
                  <Calendar className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-base font-bold text-cream">30 Januari 2027</p>
                    <p className="font-body text-xs text-cream/75">08.00–17.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SPEAKERS SECTION */}
      <section id="pembicara" className="relative py-20 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
              Pembicara Seminar
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep">
              Belajar langsung dari para ahli.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LP_SPEAKERS.map((speaker) => (
              <div
                key={speaker.name}
                className="rounded-2xl overflow-hidden border-2 border-[#ded7ba] bg-emerald-deep text-cream shadow-sm flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden bg-cream">
                  <img
                    src={speaker.photo}
                    alt={speaker.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-gold mb-1.5">
                    {speaker.topic}
                  </p>
                  <h3 className="font-display text-lg font-bold text-cream mb-2">
                    {speaker.name}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-cream/80 leading-relaxed">
                    {speaker.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Class Highlight */}
          <div className="mt-8 rounded-2xl bg-card border-2 border-[#ded7ba] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-gold font-bold mb-1">
                Action Class
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-deep mb-1">
                Peta Usaha &amp; 30-Day Action Plan
              </h3>
              <p className="font-body text-sm text-emerald-deep/75">
                Susun rencana tindakan yang dapat mulai Anda jalankan setelah acara.
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-deep text-gold flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 30-DAY MENTORING SECTION */}
      <section id="mentor" className="relative py-20 bg-emerald-deep text-cream overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#051121]/55" />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-6xl px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
              30 Hari Pendampingan
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-3">
              Setelah seminar, Anda tidak berproses sendiri.
            </h2>
            <p className="font-body text-sm md:text-base text-cream/80">
              Empat mentor. Empat pilar pendampingan untuk mengoptimalkan diri dan usaha Anda.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LP_MENTORS.map((mentor) => (
              <div
                key={mentor.num}
                className="rounded-2xl bg-cream/[0.06] backdrop-blur-sm border border-gold/30 p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-display text-3xl font-bold text-gold leading-none">
                    {mentor.num}
                  </span>
                  <Sparkles className="w-4 h-4 text-gold/75" />
                </div>
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-gold mb-2">
                  {mentor.role}
                </p>
                <h3 className="font-display text-xl font-bold text-cream mb-2.5">{mentor.name}</h3>
                <p className="font-body text-sm text-cream/80 leading-relaxed">{mentor.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TICKET & PRICING SECTION (NORMAL PRICE) */}
      <section id="tiket" className="relative py-20 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-right" tone="navy" />
        <BloomingCornerFloral position="bottom-left" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-5xl px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
              Pilih Tiket Anda
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep mb-3">
              Investasi untuk berbenah.
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-deep/75">
              Kedua kategori mencakup agenda seminar dan program 30 hari pendampingan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto items-stretch">
            {/* Regular Ticket */}
            <div className="rounded-3xl bg-card border-2 border-[#ded7ba] p-7 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-body text-xs uppercase tracking-[0.2em] font-bold text-emerald-deep/65">
                    REVIVE #3
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-emerald-deep mb-1">Regular</h3>
                <p className="font-body text-xs text-emerald-deep/60 mb-4">Harga normal</p>

                <div className="pb-5 mb-5 border-b border-border flex items-baseline gap-1.5">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-emerald-deep">
                    Rp950.000
                  </span>
                  <span className="font-body text-xs text-emerald-deep/65">/ peserta</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {REGULAR_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-deep shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-emerald-deep/85">{feat}</span>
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
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-deep text-cream font-body text-sm font-bold uppercase tracking-wider px-6 py-4 hover:bg-emerald-dark transition-colors shadow-sm"
              >
                <span>Pilih Regular</span>
                <ArrowUpRight className="w-4 h-4 text-gold" />
              </a>
            </div>

            {/* VIP Ticket */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07162b] via-[#0c2342] to-[#051121] text-cream border-2 border-gold/65 p-7 sm:p-8 shadow-xl flex flex-col justify-between">
              <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold/20" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold/20 border border-gold/50 text-gold font-body text-[10px] font-bold uppercase tracking-[0.18em]">
                    Extra Benefits
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-cream mb-1">VIP</h3>
                <p className="font-body text-xs text-cream/70 mb-4">Harga normal</p>

                <div className="pb-5 mb-5 border-b border-gold/25 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-gold">
                    Rp1.100.000
                  </span>
                  <span className="font-body text-xs text-cream/75">/ peserta</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {VIP_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-cream/90">{feat}</span>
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
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-sm font-bold uppercase tracking-wider px-6 py-4 hover:bg-gold/90 transition-colors shadow-lg"
              >
                <span>Pilih VIP</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <p className="mt-8 text-center font-body text-xs sm:text-sm text-emerald-deep/70">
            Harga dan ketersediaan terkini mengikuti halaman pendaftaran resmi.{' '}
            <a
              href={SITE_CONFIG.contactWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-deep underline underline-offset-4 hover:text-gold transition-colors"
            >
              <span>Tanya admin</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>
      </section>

      {/* 7. CLOSING CTA SECTION */}
      <section className="relative py-20 bg-emerald-deep text-cream text-center overflow-hidden">
        <picture className="pointer-events-none absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-bg-mobile.webp" type="image/webp" />
          <img
            src="/images/hero-bg.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-20"
          />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-[#051121]/70" />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-3xl px-5">
          <p className="font-body text-xs uppercase tracking-[0.26em] text-gold font-semibold mb-3">
            REVIVE #3 · SCALE WITH SOUL
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-cream mb-4 leading-tight">
            Kalau bukan sekarang,{' '}
            <span className="italic font-serif-accent text-gold font-semibold">kapan lagi?</span>
          </h2>
          <p className="font-body text-sm sm:text-base text-cream/80 mb-8">
            Mari berbenah bersama pengusaha Muslim lainnya.
          </p>
          <a
            href="#tiket"
            className="inline-flex items-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-sm font-bold uppercase tracking-wider px-8 py-4 hover:bg-gold/90 transition-colors shadow-lg"
          >
            <span>Amankan tiket saya</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Standalone LP Footer */}
      <footer className="bg-[#051121] border-t border-gold/20 text-cream py-8 px-5">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <img
            src="/images/logo-shafiyah-preneur-gold.webp"
            alt="Shafiyah Preneur"
            loading="lazy"
            decoding="async"
            className="h-9 w-auto object-contain"
          />
          <p className="font-body text-xs text-cream/70">REVIVE #3 — 30 Januari 2027</p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-gold hover:text-gold/80 transition-colors"
          >
            <span>Website resmi</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>
    </div>
  )
}
