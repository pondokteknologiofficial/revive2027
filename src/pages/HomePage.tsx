import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Crown,
  Flame,
  HelpCircle,
  Landmark,
  MapPin,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArticlePosterCard } from '../components/ArticlePosterCard'
import { BloomingCornerFloral } from '../components/BloomingBotanicals'
import { ShafiyahPreneurLogo } from '../components/BrandMarks'
import { CountdownCard } from '../components/CountdownCard'
import { OrnamentalDivider } from '../components/OrnamentalDivider'
import { SeoHead } from '../components/SeoHead'
import { SpeakerProfileCard } from '../components/SpeakerProfileCard'
import { ARTICLES } from '../data/articles'
import { FAQ_ITEMS } from '../data/faq'
import {
  EVENT_BENEFITS,
  EVENT_MC,
  LEARNING_SESSIONS,
  PHILOSOPHY_PILLARS,
  SPEAKERS,
  TAKE_HOME_ITEMS,
  TICKET_TIERS,
  WHO_SHOULD_JOIN,
} from '../data/homeData'
import {
  buildEventSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from '../data/seoSchemas'
import { SITE_CONFIG } from '../data/siteConfig'

const MARQUEE_SEGMENT =
  "BERTAHAN, BERBENAH, BERTUMBUH — REVIVE #3: SCALE WITH SOUL ✦ 30 JANUARI 2027 · ROYAL AMBARRUKMO HOTEL YOGYAKARTA ✦ "

export function HomePage() {
  const [expandedSpeakers, setExpandedSpeakers] = useState<Record<string, boolean>>({})
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const marqueeText = Array(8).fill(MARQUEE_SEGMENT).join('')
  const featuredArticles = ARTICLES.slice(0, 3)

  const toggleSpeaker = (sessionCode: string) => {
    setExpandedSpeakers((prev) => ({
      ...prev,
      [sessionCode]: !prev[sessionCode],
    }))
  }

  return (
    <div className="min-h-screen bg-cream">
      <SeoHead
        title="REVIVE #3 — Scale with Soul | Shafiyah Preneur"
        description="REVIVE #3 — Scale with Soul: Bertahan, Berbenah, Bertumbuh. Workshop Pengusaha Muslim & Muslimah pada 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta. Diselenggarakan oleh Shafiyah Preneur, presented with Rumaysho.com & Bank Syariah Indonesia."
        path="/"
        image="/images/hero-bg.jpg"
        structuredData={[
          buildOrganizationSchema(),
          buildWebsiteSchema(),
          buildEventSchema(),
          buildFaqSchema(),
        ]}
      />
      {/* SECTION 1 — HERO / MAIN INTRODUCTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <picture className="block w-full h-full">
            <source media="(max-width: 767px)" srcSet="/images/hero-bg-mobile.webp" type="image/webp" />
            <motion.img
              src="/images/hero-bg.webp"
              alt="REVIVE #3 — Scale with Soul"
              fetchPriority="high"
              decoding="sync"
              initial={{ scale: 1.04, opacity: 1 }}
              animate={{ scale: [1.02, 1.07, 1.02], opacity: 1 }}
              transition={{
                scale: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="w-full h-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#051121]/65 via-[#081a33]/50 to-[#051121]/80" />
        </div>
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto px-6 pt-28 pb-20 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-cream/10 backdrop-blur-sm border border-gold/40 text-cream px-4 py-1.5 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="font-body text-xs uppercase tracking-[0.2em] font-semibold">
                {SITE_CONFIG.subtitle}
              </span>
            </div>

            <p className="font-body text-sm md:text-base tracking-[0.35em] uppercase text-gold font-semibold mb-2">
              {SITE_CONFIG.eventName}
            </p>

            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-cream tracking-tight drop-shadow-2xl mb-4">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="font-display italic text-xl sm:text-2xl md:text-3xl text-gold/95 mb-6">
              {SITE_CONFIG.pillarsLine}
            </p>

            <p className="font-body text-sm sm:text-base md:text-lg font-semibold text-cream/95 max-w-2xl mx-auto mb-3">
              Strategi Pengusaha Muslim Menghadapi Tekanan Ekonomi dan Menguatkan Usaha.
            </p>

            <p className="font-body text-xs sm:text-sm md:text-base text-cream/80 max-w-2xl mx-auto leading-relaxed mb-8">
              Sebuah ruang pembelajaran bagi pengusaha Muslim dan Muslimah untuk mengevaluasi
              kondisi usaha, membenahi persoalan bisnis, memahami prinsip muamalah, dan menyusun
              langkah nyata untuk pertumbuhan usaha.
            </p>

            {/* Date & Venue Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl bg-emerald-deep/75 backdrop-blur-md border border-cream/15 px-5 py-3 text-cream text-xs sm:text-sm font-body mb-4">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Calendar className="w-4 h-4 text-gold" />
                {SITE_CONFIG.dateDisplay}
              </span>
              <span className="hidden sm:inline text-gold/60">•</span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                {SITE_CONFIG.fullVenue}
              </span>
            </div>

            {/* Early Bird Urgency Strip */}
            <div className="mb-8 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/55 px-4 py-1.5 text-xs sm:text-sm font-body font-semibold text-gold backdrop-blur-sm">
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Early Bird Terbatas (Hemat Rp201.000) · Berlaku s.d.{' '}
                  {SITE_CONFIG.earlyBirdDeadlineDisplay}
                </span>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-10">
              <a
                href={SITE_CONFIG.ticketSalesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-body font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-lg bg-gold text-emerald-deep hover:bg-gold/90 transition-colors shadow-xl"
              >
                <Ticket className="w-4 h-4" />
                Beli Tiket Sekarang
              </a>
              <a
                href="#tiket"
                className="inline-flex items-center gap-2 font-body font-semibold text-sm uppercase tracking-wider px-7 py-4 rounded-lg border border-gold/45 bg-emerald-deep/45 backdrop-blur-sm text-gold hover:bg-gold/10 transition-colors"
              >
                Lihat Benefit &amp; Harga
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="text-cream/75 font-body text-xs space-y-1">
              <p className="font-semibold text-cream/90">{SITE_CONFIG.organizer}</p>
              <p>{SITE_CONFIG.partnersLine}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="py-4 bg-[#ded7ba] overflow-hidden whitespace-nowrap border-y border-emerald-deep/10">
        <div className="inline-flex animate-marquee">
          <span className="font-display text-base md:text-xl text-foreground tracking-wide uppercase">
            {marqueeText}
          </span>
          <span className="font-display text-base md:text-xl text-foreground tracking-wide uppercase">
            {marqueeText}
          </span>
        </div>
      </div>

      {/* COUNTDOWN CARD */}
      <CountdownCard />

      {/* SECTION 2 (ABOUT REVIVE) & SECTION 8 (EVENT INFORMATION / SAVE THE DATE) */}
      <section id="tentang" className="relative py-20 bg-[#ebe7e0] overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.035]"
        />
        <BloomingCornerFloral position="bottom-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="navy" />
        <div className="relative z-10 container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
            {/* Left: About Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
                Tentang REVIVE #3
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep mb-6 leading-tight">
                Ketika Bisnis Menghadapi Tekanan, Apa yang Harus Dilakukan?
              </h2>

              <div className="space-y-4 font-body text-foreground/90 leading-relaxed text-sm md:text-base mb-8">
                <p>
                  Dinamika dunia usaha terus berubah. Persaingan pasar, perubahan pola konsumsi,
                  kenaikan biaya, hingga tantangan pengelolaan arus kas dapat membuat usaha
                  mengalami stagnasi bahkan penurunan kinerja.
                </p>
                <p>
                  Penjualan menurun, stok menumpuk, piutang sulit tertagih, dan pengusaha sering
                  kali dihadapkan pada keputusan yang tidak mudah.
                </p>
                <p>
                  Dalam kondisi seperti ini, meningkatkan penjualan saja belum tentu menjadi
                  solusi. Pengusaha perlu memahami kondisi bisnisnya secara objektif, menemukan
                  akar persoalan, dan menentukan langkah yang paling tepat.
                </p>
                <p>
                  Bagi seorang pengusaha Muslim, pembenahan usaha juga harus memperhatikan prinsip
                  muamalah. Pertumbuhan bukan hanya tentang omzet dan keuntungan, tetapi juga
                  tentang bagaimana keuntungan diperoleh dan bagaimana transaksi dijalankan.
                </p>
                <p className="font-semibold text-emerald-deep">
                  REVIVE #3 hadir untuk membantu pengusaha melihat kembali kondisi usahanya,
                  membenahi persoalan yang ada, dan menentukan arah pertumbuhan dengan tetap
                  menjaga nilai dalam berbisnis.
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href={SITE_CONFIG.ticketSalesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body font-semibold text-sm uppercase tracking-wider px-8 py-3.5 rounded-lg bg-[#153661] text-cream hover:bg-[#0e2747] transition-colors shadow-sm"
                >
                  <Ticket className="w-4 h-4 text-gold" />
                  Beli Tiket Sekarang
                </a>
                <a
                  href="#tiket"
                  className="inline-flex items-center gap-2 font-body font-semibold text-sm uppercase tracking-wider px-6 py-3.5 rounded-lg border border-emerald-deep/20 text-emerald-deep hover:bg-emerald-deep/5 transition-colors"
                >
                  Lihat Fasilitas &amp; Harga
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Right: Section 8 — Save the Date Event Card */}
            <motion.div
              id="lokasi"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm"
            >
              <p className="font-body text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-1">
                Event Information
              </p>
              <h3 className="font-display text-2xl font-bold text-emerald-deep mb-1">
                Save the Date
              </h3>
              <p className="font-body text-sm text-emerald-deep/70 mb-6">
                REVIVE #3 — Scale with Soul · Bertahan, Berbenah, Bertumbuh
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-foreground font-semibold">
                      {SITE_CONFIG.dayDisplay}, {SITE_CONFIG.dateDisplay}
                    </p>
                    <p className="font-body text-muted-foreground text-sm inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      {SITE_CONFIG.timeDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-foreground font-semibold">{SITE_CONFIG.venue}</p>
                    <p className="font-body text-muted-foreground text-sm">
                      Jl. Laksda Adisucipto No.81, Caturtunggal, Depok, Sleman, DI{' '}
                      {SITE_CONFIG.city}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-foreground font-semibold">
                      Target Peserta: {SITE_CONFIG.targetParticipants}
                    </p>
                    <p className="font-body text-muted-foreground text-sm">
                      Diselenggarakan oleh {SITE_CONFIG.organizer}
                    </p>
                    <p className="font-body text-muted-foreground text-xs mt-0.5">
                      {SITE_CONFIG.partnersLine}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl overflow-hidden border border-border">
                <iframe
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Royal Ambarrukmo Hotel Yogyakarta"
                />
              </div>

              <div className="mt-5">
                <a
                  href={SITE_CONFIG.ticketSalesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 font-body font-semibold text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl bg-[#153661] text-white hover:bg-[#0e2747] transition-colors shadow-sm"
                >
                  <Ticket className="w-4 h-4 text-gold" />
                  Amankan Kursi Anda Sekarang
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR PHILOSOPHY */}
      <section className="relative py-20 bg-card overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="top-right" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="navy" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Our Philosophy
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-emerald-deep">
              BERTAHAN. BERBENAH. BERTUMBUH.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`rounded-2xl p-7 md:p-8 border transition-all duration-300 ${
                  pillar.featured
                    ? 'bg-emerald-deep text-cream border-emerald-deep shadow-lg'
                    : 'bg-emerald-deep/[0.03] text-emerald-deep border-emerald-deep/10 hover:border-emerald-deep/25 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`font-display text-3xl font-bold ${
                      pillar.featured ? 'text-gold' : 'text-gold'
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <span
                    className={`text-[11px] font-body font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full ${
                      pillar.featured
                        ? 'bg-cream/15 text-cream'
                        : 'bg-emerald-deep/10 text-emerald-deep'
                    }`}
                  >
                    {pillar.english}
                  </span>
                </div>

                <h3
                  className={`font-display text-2xl font-bold mb-3 ${
                    pillar.featured ? 'text-cream' : 'text-emerald-deep'
                  }`}
                >
                  {pillar.english} — {pillar.indonesian}
                </h3>
                <p
                  className={`font-body text-sm md:text-base leading-relaxed ${
                    pillar.featured ? 'text-cream/85' : 'text-emerald-deep/75'
                  }`}
                >
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <OrnamentalDivider className="py-6 bg-cream" />

      {/* SECTION 4 — WHAT YOU'LL LEARN */}
      <section className="relative py-16 md:py-20 bg-cream overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.035]"
        />
        <BloomingCornerFloral position="top-right" tone="gold" />
        <BloomingCornerFloral position="bottom-left" tone="navy" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              What You&apos;ll Learn
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-emerald-deep">
              Empat Tahap Pembelajaran REVIVE
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {LEARNING_SESSIONS.map((session, idx) => (
              <motion.div
                key={session.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white/60 backdrop-blur-sm border border-emerald-deep/10 rounded-2xl p-6 md:p-8 shadow-sm hover:border-emerald-deep/25 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-deep text-cream flex items-center justify-center font-display font-bold text-base shrink-0">
                    {session.code}
                  </div>
                  <div>
                    <p className="font-body text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                      {session.code} — {session.pillar}
                    </p>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-emerald-deep leading-snug">
                      {session.title}
                    </h3>
                  </div>
                </div>

                <p className="font-body text-sm md:text-base font-semibold text-emerald-deep mb-3">
                  {session.subtitle}
                </p>

                <div className="space-y-2.5">
                  {session.paragraphs.map((text, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body text-sm text-emerald-deep/75 leading-relaxed"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — SPEAKERS & PARTNERS */}
      <section id="pemateri" className="relative py-20 bg-card overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="navy" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Speakers &amp; Partners
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-emerald-deep">
              Learn from Practitioners &amp; Experts
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto items-start">
            {SPEAKERS.map((speaker, idx) => (
              <SpeakerProfileCard
                key={speaker.sessionCode}
                speaker={speaker}
                index={idx}
                isExpanded={Boolean(expandedSpeakers[speaker.sessionCode])}
                onToggle={() => toggleSpeaker(speaker.sessionCode)}
              />
            ))}
          </div>

          <p className="text-center mt-8 font-body text-xs md:text-sm text-foreground/60 italic">
            Klik kartu narasumber untuk melihat profil dan rekam jejak lengkap.
          </p>

          {/* Master of Ceremony */}
          <div className="mt-14 pt-10 border-t border-emerald-deep/10 max-w-5xl mx-auto">
            <p className="text-center font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-6">
              Master of Ceremony
            </p>
            <div className="max-w-[270px] mx-auto">
              <SpeakerProfileCard
                speaker={EVENT_MC}
                isExpanded={Boolean(expandedSpeakers[EVENT_MC.sessionCode])}
                onToggle={() => toggleSpeaker(EVENT_MC.sessionCode)}
                drawerLabel="Profil MC & Moderator"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHO SHOULD JOIN? */}
      <section className="relative py-20 bg-[#ebe7e0] overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.04]"
        />
        <BloomingCornerFloral position="top-right" tone="navy" />
        <BloomingCornerFloral position="bottom-left" tone="gold" />
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-5"
            >
              <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
                Who Should Join?
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep mb-4 leading-tight">
                Untuk Siapa REVIVE Dihadirkan?
              </h2>
              <p className="font-body text-sm md:text-base text-emerald-deep/80 leading-relaxed mb-4">
                REVIVE #3 ditujukan bagi pengusaha Muslim dan Muslimah yang telah memiliki usaha
                berjalan dan memiliki keinginan untuk mengembangkan skalanya.
              </p>
              <p className="font-body text-sm text-emerald-deep/75 leading-relaxed">
                Baik usaha yang sedang berkembang maupun yang sedang menghadapi tekanan, setiap
                pengusaha membutuhkan kemampuan untuk membaca kondisi dan menentukan langkah yang
                tepat.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="md:col-span-7 bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm"
            >
              <p className="font-body text-xs uppercase tracking-[0.18em] font-semibold text-emerald-deep/60 mb-5">
                Acara ini relevan bagi:
              </p>
              <ul className="space-y-4">
                {WHO_SHOULD_JOIN.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-gold/25 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-deep" />
                    </div>
                    <span className="font-body text-sm md:text-base text-emerald-deep/90 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHAT YOU'LL TAKE HOME (Dark Navy Showcase with Botanical Backdrop) */}
      <section className="relative py-20 md:py-24 bg-emerald-deep text-cream overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#051121]/70" />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold mb-3 font-semibold">
              What You&apos;ll Take Home
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-cream mb-4 leading-tight">
              Bukan Sekadar Ilmu, Ada Hasil yang Dibawa Pulang
            </h2>
            <p className="font-body text-lg text-gold font-semibold mb-2">
              Pulang dengan Arah yang Lebih Jelas
            </p>
            <p className="font-body text-cream/80 text-sm md:text-base leading-relaxed">
              REVIVE #3 dirancang agar peserta tidak hanya mendapatkan wawasan, tetapi juga
              menghasilkan dokumen kerja yang dapat diterapkan dalam bisnisnya.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {TAKE_HOME_ITEMS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-2xl bg-cream/10 border border-cream/15 p-5 md:p-6 flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-gold text-emerald-deep font-display font-bold text-lg flex items-center justify-center mb-4">
                  {item.number}
                </div>
                <h3 className="font-display text-lg font-bold text-cream mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="font-body text-xs md:text-sm text-cream/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7B — BENEFIT, FASILITAS & INVESTASI TIKET */}
      <section id="tiket" className="relative py-20 md:py-24 bg-[#ebe7e0] overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.035]"
        />
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />
        <div className="relative z-10 container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-deep text-gold border border-gold/45 px-4 py-1.5 rounded-full mb-4 shadow-sm">
              <Flame className="w-3.5 h-3.5" />
              <span className="font-body text-xs uppercase tracking-[0.18em] font-bold">
                Early Bird Terbatas · Berlaku s.d. {SITE_CONFIG.earlyBirdDeadlineDisplay}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-emerald-deep mb-4 leading-tight">
              Investasi Kepesertaan &amp; Fasilitas Lengkap
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-deep/75 leading-relaxed">
              Satu hari penuh pembelajaran strategis di hotel bintang 5 beserta pendampingan 30 hari—untuk
              menguatkan fondasi usaha sekaligus menumbuhkan bisnis sesuai prinsip muamalah.
            </p>
          </motion.div>

          {/* 10 Benefit & Fasilitas Peserta — Deep Navy Jewel Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071529] via-[#0c2240] to-[#051121] text-cream p-6 sm:p-8 md:p-12 border border-gold/45 shadow-[0_24px_65px_rgba(10,27,51,0.22)] mb-10"
          >
            <img
              src="/images/hero-bg.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
            />
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/20" />
            <BloomingCornerFloral position="top-left" tone="gold" />
            <BloomingCornerFloral position="bottom-right" tone="gold" />

            <div className="relative z-10">
              <div className="text-center mb-8">
                <p className="font-body text-xs uppercase tracking-[0.26em] text-gold font-semibold mb-2">
                  Greater Value for Participants
                </p>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-cream mb-3">
                  Benefit &amp; Fasilitas Peserta
                </h3>
                <div className="flex items-center justify-center gap-3 text-gold/75">
                  <span className="h-px w-12 bg-gold/40" />
                  <span className="text-xs">✦</span>
                  <span className="h-px w-12 bg-gold/40" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5 md:gap-4">
                {EVENT_BENEFITS.map((benefit, idx) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3.5 rounded-xl bg-cream/[0.06] backdrop-blur-sm border border-gold/25 px-4 py-3.5 hover:border-gold/55 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-gold/15 border border-gold/45 text-gold font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <span className="font-body text-sm md:text-[15px] text-cream/92 font-medium leading-snug">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Early Bird Scarcity Banner */}
          <div className="max-w-4xl mx-auto mb-6 rounded-2xl bg-gradient-to-r from-[#071529] via-[#0e2747] to-[#071529] text-cream border border-gold/45 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-sm">
            <div className="flex items-center gap-2.5">
              <Flame className="w-5 h-5 text-gold shrink-0 hidden sm:block" />
              <p className="font-body text-xs sm:text-sm text-cream/90 leading-snug">
                <strong className="text-gold">Penawaran Early Bird (Kuota Terbatas):</strong>{' '}
                Berlaku hanya hingga{' '}
                <strong className="text-gold">{SITE_CONFIG.earlyBirdDeadlineDisplay}</strong>{' '}
                sebelum harga kembali normal.
              </p>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-gold text-emerald-deep font-body text-[11px] font-bold uppercase tracking-wider shrink-0">
              Hemat Rp201.000
            </span>
          </div>

          {/* 2 Luxury Ticket Passes: REGULER & VIP */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto items-stretch">
            {TICKET_TIERS.map((tier, idx) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative overflow-hidden rounded-3xl p-7 md:p-9 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                  tier.featured
                    ? 'bg-gradient-to-br from-[#061427] via-[#0e2747] to-[#051121] text-cream border-2 border-gold/75 shadow-[0_24px_60px_rgba(10,27,51,0.28)]'
                    : 'bg-gradient-to-b from-white via-[#fcfaf6] to-[#f4efe4] text-emerald-deep border border-emerald-deep/20 shadow-[0_18px_45px_rgba(10,27,51,0.08)]'
                }`}
              >
                {tier.featured && (
                  <>
                    <div
                      className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(221,176,66,0.22) 0%, rgba(221,176,66,0) 70%)',
                      }}
                    />
                    <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold/20" />
                  </>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="inline-flex items-center gap-2">
                      {tier.featured && <Crown className="w-5 h-5 text-gold" />}
                      <span
                        className={`font-display text-2xl md:text-3xl font-bold tracking-wide ${
                          tier.featured ? 'text-gold' : 'text-emerald-deep'
                        }`}
                      >
                        {tier.name}
                      </span>
                    </div>
                    <span
                      className={`px-3.5 py-1 rounded-full font-body text-[11px] font-semibold uppercase tracking-wider ${
                        tier.featured
                          ? 'bg-gold text-emerald-deep shadow-sm'
                          : 'bg-emerald-deep/10 text-emerald-deep border border-emerald-deep/15'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  {/* Subtle architectural ticket divider */}
                  <div
                    className={`border-t border-dashed mb-5 ${
                      tier.featured ? 'border-gold/30' : 'border-emerald-deep/15'
                    }`}
                  />

                  <div className="flex items-center gap-2.5 mb-1">
                    <p
                      className={`font-body text-sm line-through ${
                        tier.featured ? 'text-cream/50' : 'text-emerald-deep/45'
                      }`}
                    >
                      Harga Normal {tier.normalPrice}
                    </p>
                    <span
                      className={`px-2 py-0.5 rounded font-body text-[10px] font-bold uppercase tracking-wider ${
                        tier.featured
                          ? 'bg-gold/20 text-gold border border-gold/35'
                          : 'bg-gold/25 text-emerald-deep'
                      }`}
                    >
                      {tier.savingsLabel}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span
                      className={`font-display text-4xl md:text-5xl font-bold tracking-tight ${
                        tier.featured ? 'text-cream' : 'text-emerald-deep'
                      }`}
                    >
                      {tier.specialPrice}
                    </span>
                    <span className="font-body text-xs font-semibold uppercase tracking-wider text-gold">
                      / Peserta
                    </span>
                  </div>

                  <p
                    className={`font-body text-sm leading-relaxed mb-5 ${
                      tier.featured ? 'text-cream/80' : 'text-emerald-deep/75'
                    }`}
                  >
                    {tier.note}
                  </p>

                  <div
                    className={`border-t border-dashed pt-5 mb-7 space-y-2.5 ${
                      tier.featured ? 'border-gold/30' : 'border-emerald-deep/15'
                    }`}
                  >
                    <p
                      className={`font-body text-[11px] font-bold uppercase tracking-[0.18em] mb-3 ${
                        tier.featured ? 'text-gold' : 'text-emerald-deep/70'
                      }`}
                    >
                      Yang Anda Dapatkan:
                    </p>
                    {tier.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.featured ? 'text-gold' : 'text-[#153661]'
                          }`}
                        />
                        <span
                          className={`font-body text-xs sm:text-sm leading-snug ${
                            tier.featured ? 'text-cream/90 font-medium' : 'text-emerald-deep/85'
                          }`}
                        >
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={tier.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative z-10 w-full inline-flex items-center justify-center gap-2 font-body font-bold text-sm uppercase tracking-wider px-6 py-4 rounded-xl transition-all shadow-md ${
                    tier.featured
                      ? 'bg-gradient-to-r from-[#ddb042] via-[#ebd074] to-[#d4a437] text-[#071529] hover:brightness-105'
                      : 'bg-[#153661] text-white hover:bg-[#0e2747]'
                  }`}
                >
                  <Ticket className="w-4 h-4" />
                  Beli Tiket {tier.name}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS & UPDATES PREVIEW (Matching "Lihat Detail Lainnya" section) */}
      <section id="informasi" className="relative py-20 md:py-24 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              REVIVE Insights &amp; Updates
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-emerald-deep font-bold">
              Edukasi &amp; Publikasi Resmi
            </h2>
            <p className="font-body text-emerald-deep/65 max-w-xl mx-auto mt-3 text-sm md:text-base">
              Artikel bisnis, prinsip muamalah, dan pengumuman resmi menjelang REVIVE #3.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {featuredArticles.map((article, idx) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-emerald-deep/10 shadow-sm flex flex-col"
              >
                <Link to={`/informasi/${article.slug}`} className="block">
                  <ArticlePosterCard article={article} />
                </Link>
                <div className="p-5 md:p-6 flex-1 flex flex-col">
                  <p className="font-body text-xs text-emerald-deep/55 mb-2">{article.date}</p>
                  <h3 className="font-display text-xl text-emerald-deep font-bold mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="font-body text-sm text-emerald-deep/70 leading-relaxed mb-5 flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    {article.ctaUrl && (
                      <a
                        href={article.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-body font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded-lg bg-[#153661] text-white hover:bg-[#0e2747] transition-colors"
                      >
                        {article.ctaLabel ?? 'Daftar Sekarang'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <Link
                      to={`/informasi/${article.slug}`}
                      className="inline-flex items-center gap-2 font-body text-sm font-semibold text-emerald-deep hover:text-gold transition-colors"
                    >
                      Lihat Selengkapnya
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10 md:mt-12">
            <Link
              to="/informasi"
              className="inline-flex items-center gap-2 font-body font-semibold text-sm uppercase tracking-wider px-8 py-3.5 rounded-lg bg-emerald-deep text-cream hover:bg-emerald-deep/90 transition-colors"
            >
              Lihat Halaman Informasi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* LANDSCAPE BOTANICAL STRIP */}
      <div className="relative w-full h-[200px] md:h-[280px] overflow-hidden">
        <motion.img
          src="/images/landscape-strip.webp"
          alt="REVIVE #3 Botanical Landscape"
          initial={{ scale: 1.07 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* SECTION 9 — ABOUT THE ORGANIZER & PARTNERS */}
      <section className="relative py-20 bg-[#ebe7e0] overflow-hidden">
        <img
          src="/images/hero-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.035]"
        />
        <BloomingCornerFloral position="top-right" tone="gold" />
        <BloomingCornerFloral position="bottom-left" tone="navy" />
        <div className="relative z-10 container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-gold font-semibold mb-3">
              Organized by Shafiyah Preneur
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep">
              Penyelenggara &amp; Mitra Resmi
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Organizer */}
            <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-deep/10 text-emerald-deep flex items-center justify-center mb-4">
                  <Briefcase className="w-5 h-5" />
                </div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-1">
                  Organized By
                </p>
                <h3 className="font-display text-2xl font-bold text-emerald-deep mb-3">
                  Shafiyah Preneur
                </h3>
                <div className="space-y-3 font-body text-sm text-emerald-deep/75 leading-relaxed">
                  <p>
                    Shafiyah Preneur merupakan wadah dan ruang kolaborasi yang hadir untuk
                    mengakomodasi para pebisnis, pelaku usaha, dan UMKM.
                  </p>
                  <p>
                    Melalui workshop, mentoring, pengembangan ekonomi syariah, serta program
                    pendampingan usaha yang aplikatif, Shafiyah Preneur menghubungkan para pengusaha
                    dalam sebuah ekosistem bisnis Muslim dan Muslimah.
                  </p>
                  <p>
                    Shafiyah Preneur merupakan bagian dari Majelis Ta&apos;lim Shafiyah Shalehah yang
                    telah bergerak dalam bidang syiar dakwah selama delapan tahun.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-border mt-6">
                <ShafiyahPreneurLogo />
              </div>
            </div>

            {/* Partner 1: Rumaysho.com (tanpa logo) */}
            <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-gold/25 text-emerald-deep flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-1">
                  Our Partner
                </p>
                <h3 className="font-display text-2xl font-bold text-emerald-deep mb-3">
                  Rumaysho.com
                </h3>
                <p className="font-body text-sm text-emerald-deep/75 leading-relaxed">
                  Rujukan ilmu syar&apos;i yang mendukung kualitas dan kurasi materi keislaman,
                  khususnya aspek muamalah.
                </p>
              </div>
              <div className="pt-4 border-t border-border mt-6">
                <span className="inline-flex items-center font-body text-xs font-semibold uppercase tracking-[0.16em] text-emerald-deep/75">
                  Kurasi Ilmu Syar&apos;i &amp; Muamalah
                </span>
              </div>
            </div>

            {/* Partner 2: Bank Syariah Indonesia */}
            <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-gold/25 text-emerald-deep flex items-center justify-center mb-4">
                  <Landmark className="w-5 h-5" />
                </div>
                <p className="font-body text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-1">
                  Our Partner
                </p>
                <h3 className="font-display text-2xl font-bold text-emerald-deep mb-3">
                  Bank Syariah Indonesia
                </h3>
                <p className="font-body text-sm text-emerald-deep/75 leading-relaxed">
                  Mendukung literasi keuangan usaha syariah melalui pemahaman layanan, akad, biaya,
                  risiko, dan kewajiban nasabah.
                </p>
              </div>
              <div className="pt-4 border-t border-border mt-6">
                <img
                  src="/images/logo-bsi.webp"
                  alt="Bank Syariah Indonesia"
                  loading="lazy"
                  decoding="async"
                  className="h-9 object-contain"
                />
              </div>
            </div>
          </div>

          {/* Open Call for Association & Community Partner Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 bg-card rounded-2xl p-6 md:p-8 border border-gold/30 shadow-sm grid md:grid-cols-[200px_1fr] gap-6 md:gap-8 items-center"
          >
            <Link
              to="/informasi/open-call-association-community-partner"
              className="block rounded-xl overflow-hidden border border-emerald-deep/10 shadow-sm aspect-[4/5] max-w-[220px] mx-auto w-full group"
            >
              <img
                src="/images/open-call-partner-1.webp"
                alt="Open Call for Association & Community Partner — Connected to Grow"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </Link>

            <div>
              <p className="font-body text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-1.5">
                Open Call Partnership · Connected to Grow
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-emerald-deep mb-3 leading-snug">
                Saatnya Asosiasi &amp; Komunitas Anda Melangkah Lebih Jauh
              </h3>
              <p className="font-body text-sm text-emerald-deep/75 leading-relaxed mb-4">
                REVIVE membuka pintu sinergi bagi komunitas bisnis, asosiasi profesi, himpunan
                pengusaha, maupun komunitas muslimah untuk bertumbuh bersama dengan kuota dan benefit
                eksklusif.
              </p>

              <div className="flex flex-wrap gap-2.5 mb-6">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-emerald-deep/[0.06] border border-emerald-deep/15 font-body text-xs md:text-sm font-semibold text-emerald-deep">
                  Reguler Special Price: Rp749.000
                </span>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-gold/20 border border-gold/40 font-body text-xs md:text-sm font-semibold text-emerald-deep">
                  VIP Special Price: Rp899.000
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/6285725226455?text=Assalamu%27alaikum%20Admin%20REVIVE%2C%20kami%20dari%20asosiasi%2Fkomunitas%20tertarik%20menjadi%20Community%20Partner%20REVIVE%20%233%20(Connected%20to%20Grow)."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-lg bg-[#153661] text-white hover:bg-[#0e2747] transition-colors"
                >
                  Daftar Community Partner
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/informasi/open-call-association-community-partner"
                  className="inline-flex items-center gap-2 font-body text-sm font-semibold text-emerald-deep hover:text-gold transition-colors"
                >
                  Lihat Benefit &amp; Detail (4 Slide)
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 9B — FAQ */}
      <section id="faq" className="relative py-20 px-6 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-right" tone="gold" />
        <BloomingCornerFloral position="bottom-left" tone="navy" />
        <div className="relative z-10 container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 text-gold font-body text-xs uppercase tracking-[0.2em] font-semibold mb-3">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-deep">
              Pertanyaan Seputar REVIVE #3
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-deep/70 max-w-xl mx-auto mt-3">
              Ringkasan jawaban penting mengenai konsep acara, jadwal, narasumber, komunitas, dan
              peluang kemitraan REVIVE #3 — Scale with Soul.
            </p>
          </motion.div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors bg-white/75 backdrop-blur-sm ${
                    isOpen
                      ? 'border-gold/50 shadow-sm'
                      : 'border-emerald-deep/10 hover:border-emerald-deep/25'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 md:px-6 py-4 md:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base md:text-lg font-bold text-emerald-deep leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-gold transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 md:px-6 pb-5 pt-0 border-t border-emerald-deep/10">
                      <p className="pt-3.5 font-body text-sm md:text-base text-emerald-deep/80 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <section className="relative px-6 py-16 bg-cream overflow-hidden">
        <BloomingCornerFloral position="top-left" tone="navy" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />
        <div className="relative z-10 container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden bg-emerald-deep text-cream rounded-2xl p-8 md:p-12 text-center shadow-lg border border-gold/25"
          >
            <img
              src="/images/hero-bg.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-[#051121]/70" />
            <BloomingCornerFloral position="top-right" tone="gold" />
            <BloomingCornerFloral position="bottom-left" tone="gold" />
            <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-gold font-body text-xs uppercase tracking-[0.22em] font-semibold mb-3">
              <Compass className="w-4 h-4" />
              <span>Be Part of REVIVE</span>
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">
              Be Part of REVIVE
            </h2>

            <p className="font-body text-cream/85 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-3">
              Saatnya berbenah lebih terarah, memperkuat fondasi bisnis, dan bertumbuh bersama
              ekosistem pengusaha Muslim.
            </p>
            <p className="font-body text-cream/75 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-6">
              Manfaatkan harga <strong className="text-gold">Early Bird</strong> terbatas hingga{' '}
              <strong className="text-gold">{SITE_CONFIG.earlyBirdDeadlineDisplay}</strong> sebelum
              kembali ke harga normal.
            </p>

            <p className="font-body text-xs md:text-sm tracking-[0.25em] uppercase text-gold font-semibold mb-7">
              BERTAHAN • BERBENAH • BERTUMBUH
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={SITE_CONFIG.ticketSalesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body font-semibold text-sm uppercase tracking-wider px-8 py-3.5 rounded-lg bg-gold text-emerald-deep hover:bg-gold/90 transition-colors shadow-lg"
              >
                <Ticket className="w-5 h-5" />
                Beli Tiket Sekarang
              </a>
            </div>

            <p className="font-body text-xs text-cream/55 mt-5">
              REVIVE #3 — Scale with Soul
            </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
