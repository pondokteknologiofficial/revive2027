import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Flame,
  MapPin,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import { SITE_CONFIG } from '../data/siteConfig'
import { BloomingCornerFloral } from './BloomingBotanicals'

interface EarlyBirdPopupProps {
  open: boolean
  onClose: () => void
}

const SPECIAL_REGULAR_INCLUDES = [
  'Akses seluruh sesi Seminar & Workshop REVIVE #3',
  'Konsultasi bisnis & networking pengusaha Muslim',
  'Mentoring bisnis 30 hari & evaluasi 90 hari',
  'Seminar kit, sertifikat, coffee break & lunch hotel bintang 5',
]

export function EarlyBirdPopup({ open, onClose }: EarlyBirdPopupProps) {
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
          className="fixed inset-0 z-[100] bg-[#040d1b]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="special-promo-modal-title"
        >
          <motion.div
            initial={{ opacity: 0.9, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-gradient-to-br from-[#061427] via-[#0b2140] to-[#040d1b] text-cream border-2 border-gold/75 shadow-[0_32px_100px_rgba(0,0,0,0.7)]"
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
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[260px] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(221,176,66,0.28) 0%, rgba(221,176,66,0) 70%)',
              }}
            />
            <div className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-2xl border border-gold/25" />
            <BloomingCornerFloral position="top-left" tone="gold" />
            <BloomingCornerFloral position="bottom-right" tone="gold" />

            {/* High-Contrast Sticky Close Bar */}
            <div className="sticky top-0 z-30 flex justify-end px-4 pt-3.5 sm:px-6 sm:pt-4 pointer-events-none">
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup penawaran Special Price Awal Tahun 2027"
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#f4f1ea] text-[#071529] border-2 border-gold px-4 py-2 font-body text-xs font-extrabold uppercase tracking-wider shadow-[0_8px_24px_rgba(0,0,0,0.55)] transition-transform hover:scale-105 cursor-pointer"
              >
                <span>Tutup</span>
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            <div className="relative z-10 px-5 pb-6 pt-1 sm:px-8 sm:pb-8">
              {/* Top Header */}
              <div className="text-center max-w-xl mx-auto mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/60 px-4 py-1.5 mb-3.5">
                  <Flame className="w-3.5 h-3.5 text-gold" />
                  <span className="font-body text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-gold">
                    Khusus 25 Tiket Pertama
                  </span>
                </div>

                <h2
                  id="special-promo-modal-title"
                  className="font-display text-2xl sm:text-4xl font-extrabold text-cream leading-tight mb-3"
                >
                  <span className="text-gold">SPECIAL PRICE</span> AWAL TAHUN 2027!
                </h2>

                <p className="font-body text-xs sm:text-sm text-cream/90 leading-relaxed">
                  Awali tahun dengan langkah baru untuk bisnis yang lebih baik. Nikmati harga spesial
                  untuk mengikuti seluruh rangkaian Seminar &amp; Workshop{' '}
                  <strong className="text-gold">REVIVE #3 – Bertahan, Berbenah, Bertumbuh</strong>.
                </p>
              </div>

              {/* Single Focused Card — TIKET REGULAR ONLY */}
              <div className="rounded-2xl bg-[#faf7ef] text-emerald-deep border-2 border-gold p-5 sm:p-7 shadow-2xl mb-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-emerald-deep/15">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-body text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Special Awal Tahun 2027
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-emerald-deep">
                      Special Price Regular
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-deep text-gold font-body text-[10px] font-extrabold uppercase tracking-wider">
                    Hemat Rp450.000
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-5">
                  <span className="font-body text-sm font-semibold text-emerald-deep/45 line-through">
                    Rp950.000
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-emerald-deep tracking-tight">
                    Rp500.000
                  </span>
                  <span className="font-body text-xs font-bold uppercase tracking-wider text-gold">
                    / Peserta
                  </span>
                </div>

                <div className="space-y-2.5 mb-5">
                  {SPECIAL_REGULAR_INCLUDES.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-deep shrink-0 mt-0.5" />
                      <span className="font-body text-xs sm:text-sm font-semibold text-emerald-deep/90 leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-emerald-deep/[0.06] border border-emerald-deep/15 px-4 py-3 mb-5 flex items-center gap-2.5">
                  <Flame className="w-4 h-4 text-gold shrink-0" />
                  <p className="font-body text-xs sm:text-sm font-bold text-emerald-deep">
                    Khusus 25 tiket pertama! Jangan lewatkan kesempatan spesial ini.
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.ticketSpecialPriceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-pixel-name="Tiket Regular Special Price Awal Tahun 2027 REVIVE #3"
                  data-pixel-value="500000"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f1ca63] via-[#ddb042] to-[#f4d47c] text-[#051121] font-body text-xs sm:text-sm font-extrabold uppercase tracking-wider px-5 py-4 hover:brightness-105 transition-all shadow-[0_10px_30px_rgba(221,176,66,0.4)]"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Ambil Special Price Regular · Rp500.000</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Event Anchor + Secondary Dismiss Link */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-gold/25 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-body text-xs text-cream/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    {SITE_CONFIG.dateDisplay}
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
