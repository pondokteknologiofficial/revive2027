import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  MapPin,
  Ticket,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { TICKET_TIERS } from '../data/homeData'
import { SITE_CONFIG } from '../data/siteConfig'
import { BloomingCornerFloral } from './BloomingBotanicals'

interface EarlyBirdPopupProps {
  open: boolean
  onClose: () => void
}

interface EarlyBirdRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

function getEarlyBirdRemaining(targetISO: string): EarlyBirdRemaining {
  const diff = new Date(targetISO).getTime() - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  }
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export function EarlyBirdPopup({ open, onClose }: EarlyBirdPopupProps) {
  const [countdown, setCountdown] = useState<EarlyBirdRemaining>(() =>
    getEarlyBirdRemaining(SITE_CONFIG.earlyBirdDeadlineISO),
  )

  useEffect(() => {
    if (!open) return
    setCountdown(getEarlyBirdRemaining(SITE_CONFIG.earlyBirdDeadlineISO))
    const timerId = window.setInterval(() => {
      setCountdown(getEarlyBirdRemaining(SITE_CONFIG.earlyBirdDeadlineISO))
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [open])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#040d1b]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="early-bird-modal-title"
        >
          <motion.div
            initial={{ opacity: 0.9, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-gradient-to-br from-[#061427] via-[#0b2140] to-[#051121] text-cream border-2 border-gold/65 shadow-[0_32px_100px_rgba(0,0,0,0.65)]"
          >
            {/* Subtle Ambient Texture & Double Gold Hairline Frame */}
            <picture className="pointer-events-none absolute inset-0 w-full h-full">
              <source media="(max-width: 767px)" srcSet="/images/hero-bg-mobile.webp" type="image/webp" />
              <img
                src="/images/hero-bg.webp"
                alt=""
                decoding="async"
                className="w-full h-full object-cover opacity-15"
              />
            </picture>
            <div
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(221,176,66,0.22) 0%, rgba(221,176,66,0) 70%)',
              }}
            />
            <div className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-2xl border border-gold/25" />
            <BloomingCornerFloral position="top-left" tone="gold" />
            <BloomingCornerFloral position="bottom-right" tone="gold" />

            {/* High-Contrast Sticky Close Bar (always visible & unmistakable on mobile/desktop) */}
            <div className="sticky top-0 z-30 flex justify-end px-4 pt-3.5 sm:px-6 sm:pt-4 pointer-events-none">
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup penawaran Early Bird"
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#f4f1ea] text-[#071529] border-2 border-gold px-4 py-2 font-body text-xs font-extrabold uppercase tracking-wider shadow-[0_8px_24px_rgba(0,0,0,0.55)] transition-transform hover:scale-105 cursor-pointer"
              >
                <span>Tutup</span>
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            <div className="relative z-10 px-5 pb-6 pt-1 sm:px-7 sm:pb-7 md:px-9 md:pb-9">
              {/* Top Header: Limited Early Bird Badge & Headline */}
              <div className="text-center max-w-2xl mx-auto mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/50 px-4 py-1.5 mb-3">
                  <Flame className="w-3.5 h-3.5 text-gold" />
                  <span className="font-body text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gold">
                    Early Bird Eksklusif · Kuota Terbatas
                  </span>
                </div>

                <h2
                  id="early-bird-modal-title"
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-cream leading-tight mb-2"
                >
                  Amankan Harga Spesial{' '}
                  <span className="text-gold italic">Early Bird</span> REVIVE #3
                </h2>

                <p className="font-body text-xs sm:text-sm text-cream/80 leading-relaxed mb-4">
                  Berlaku terbatas hingga{' '}
                  <strong className="text-gold">{SITE_CONFIG.earlyBirdDeadlineDisplay}</strong>.
                  Setelah periode Early Bird berakhir, tiket kembali ke harga normal.
                </p>

                {/* Live Compact Early Bird Countdown */}
                {!countdown.expired && (
                  <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-2xl bg-[#051020]/85 border border-gold/40 px-4 py-2.5 shadow-inner">
                    <span className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-wider text-gold">
                      <Clock className="w-3.5 h-3.5" />
                      Berakhir Dalam:
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-cream">
                      <span className="px-2 py-1 rounded-md bg-gold/15 border border-gold/35 text-gold">
                        {pad2(countdown.days)}h
                      </span>
                      <span className="text-gold/60">:</span>
                      <span className="px-2 py-1 rounded-md bg-gold/15 border border-gold/35 text-gold">
                        {pad2(countdown.hours)}j
                      </span>
                      <span className="text-gold/60">:</span>
                      <span className="px-2 py-1 rounded-md bg-gold/15 border border-gold/35 text-gold">
                        {pad2(countdown.minutes)}m
                      </span>
                      <span className="text-gold/60">:</span>
                      <span className="px-2 py-1 rounded-md bg-gold/15 border border-gold/35 text-gold">
                        {pad2(countdown.seconds)}d
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* 2 Luxury Side-by-Side Comparison Cards */}
              <div className="grid md:grid-cols-2 gap-4 sm:gap-5 items-stretch mb-6">
                {TICKET_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className={`relative overflow-hidden rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-transform duration-200 ${
                      tier.featured
                        ? 'bg-gradient-to-br from-[#0e2a50] via-[#091c38] to-[#061326] text-cream border-2 border-gold shadow-[0_16px_45px_rgba(221,176,66,0.18)]'
                        : 'bg-gradient-to-b from-white via-[#fcfaf5] to-[#f4efe4] text-emerald-deep border border-gold/35 shadow-lg'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="inline-flex items-center gap-1.5">
                          {tier.featured && <Crown className="w-4 h-4 text-gold" />}
                          <span
                            className={`font-display text-xl sm:text-2xl font-bold tracking-wide ${
                              tier.featured ? 'text-gold' : 'text-emerald-deep'
                            }`}
                          >
                            {tier.name}
                          </span>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full font-body text-[10px] font-bold uppercase tracking-wider ${
                            tier.featured
                              ? 'bg-gold text-emerald-deep'
                              : 'bg-emerald-deep text-gold'
                          }`}
                        >
                          {tier.savingsLabel}
                        </span>
                      </div>

                      <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-0.5 mb-1">
                        <span
                          className={`font-body text-xs line-through ${
                            tier.featured ? 'text-cream/50' : 'text-emerald-deep/45'
                          }`}
                        >
                          {tier.normalPrice}
                        </span>
                        <span
                          className={`font-body text-[11px] font-semibold uppercase tracking-wider ${
                            tier.featured ? 'text-gold' : 'text-gold'
                          }`}
                        >
                          Early Bird s.d. 25 Des
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1.5 mb-3.5">
                        <span
                          className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                            tier.featured ? 'text-cream' : 'text-emerald-deep'
                          }`}
                        >
                          {tier.specialPrice}
                        </span>
                        <span className="font-body text-xs text-gold font-semibold">
                          / Peserta
                        </span>
                      </div>

                      <div
                        className={`border-t border-dashed pt-3.5 mb-5 space-y-2 ${
                          tier.featured ? 'border-gold/30' : 'border-emerald-deep/15'
                        }`}
                      >
                        <p
                          className={`font-body text-[10px] font-bold uppercase tracking-[0.18em] mb-2 ${
                            tier.featured ? 'text-gold' : 'text-emerald-deep/65'
                          }`}
                        >
                          {tier.featured ? 'Keunggulan VIP:' : 'Fasilitas Reguler:'}
                        </p>
                        {tier.features.map((feat) => (
                          <div key={feat} className="flex items-start gap-2">
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                tier.featured ? 'text-gold' : 'text-[#153661]'
                              }`}
                            />
                            <span
                              className={`font-body text-xs leading-snug ${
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
                      className={`w-full inline-flex items-center justify-center gap-2 font-body font-bold text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 rounded-xl transition-all shadow-md ${
                        tier.featured
                          ? 'bg-gradient-to-r from-[#ddb042] via-[#ebd074] to-[#d4a437] text-[#071529] hover:brightness-105'
                          : 'bg-[#153661] text-white hover:bg-[#0e2747]'
                      }`}
                    >
                      <Ticket className="w-4 h-4" />
                      Beli Early Bird {tier.name}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>

              {/* Event Anchor + Secondary Dismiss Link */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-gold/20 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-body text-xs text-cream/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    {SITE_CONFIG.dayDisplay}, {SITE_CONFIG.dateDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" />
                    {SITE_CONFIG.fullVenue}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-lg bg-white/15 hover:bg-white/25 border border-white/40 px-4 py-2 font-body text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Tutup Pop-Up &amp; Lihat Website
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
