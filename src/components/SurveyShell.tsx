import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../data/siteConfig'
import { BloomingCornerFloral } from './BloomingBotanicals'

interface SurveyShellProps {
  badge: string
  title: string
  subtitle: string
  submitted: boolean
  thankYouTitle: string
  thankYouParagraphs: string[]
  children: ReactNode
}

export function SurveyShell({
  badge,
  title,
  subtitle,
  submitted,
  thankYouTitle,
  thankYouParagraphs,
  children,
}: SurveyShellProps) {
  return (
    <div className="relative min-h-screen bg-[#061427] text-emerald-deep py-10 sm:py-14 px-4 sm:px-6 overflow-hidden">
      {/* Luxury Ambient Navy & Gold Backdrop */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(21, 54, 97, 0.6) 0%, rgba(10, 27, 51, 0.92) 55%, rgba(5, 17, 33, 1) 100%)',
        }}
      />
      <img
        src="/images/hero-bg.jpg"
        alt=""
        className="pointer-events-none fixed inset-0 w-full h-full object-cover opacity-15"
      />
      <BloomingCornerFloral position="top-left" tone="gold" />
      <BloomingCornerFloral position="bottom-right" tone="gold" />

      <div className="relative z-10 container mx-auto max-w-2xl">
        {/* Top Brand Identity */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="mb-5 flex justify-center">
            <img
              src="/images/logo-shafiyah-preneur-gold.png"
              alt="Shafiyah Preneur"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/45 px-4 py-1.5 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
              {badge}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-cream leading-tight mb-3">
            {title}
          </h1>
          <p className="font-body text-xs sm:text-sm md:text-base text-cream/80 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative overflow-hidden rounded-3xl bg-[#faf7f0] border-2 border-gold/55 shadow-[0_28px_80px_rgba(0,0,0,0.45)] p-6 sm:p-9"
        >
          {submitted ? (
            <div className="py-6 sm:py-8 text-center">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className="w-16 h-16 rounded-full bg-emerald-deep text-gold border-2 border-gold flex items-center justify-center mx-auto mb-5 shadow-md"
              >
                <CheckCircle2 className="w-8 h-8" />
              </motion.div>

              <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-2">
                {SITE_CONFIG.eventName} · {SITE_CONFIG.tagline}
              </p>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-deep mb-4">
                {thankYouTitle}
              </h2>

              <div className="space-y-3 font-body text-sm sm:text-base text-emerald-deep/80 max-w-lg mx-auto leading-relaxed mb-8">
                {thankYouParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#071529] to-[#122e54] text-cream p-6 border border-gold/40 max-w-lg mx-auto">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-1.5">
                  30 Januari 2027 · Hotel Royal Ambarrukmo Yogyakarta
                </p>
                <p className="font-display text-xl font-bold text-cream mb-4">
                  Ingin Mengetahui Konsep, Pemateri &amp; Detail Lengkap REVIVE #3?
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 hover:bg-gold/90 transition-colors shadow-md"
                >
                  Kunjungi Website Resmi REVIVE #3
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            children
          )}
        </motion.div>

        <p className="text-center font-body text-xs text-cream/45 mt-6">
          {SITE_CONFIG.organizer} · {SITE_CONFIG.pillarsLine}
        </p>
      </div>
    </div>
  )
}
