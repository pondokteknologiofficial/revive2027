import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, UserCheck } from 'lucide-react'
import type { SpeakerCard } from '../data/homeData'

interface SpeakerProfileCardProps {
  speaker: SpeakerCard
  index?: number
  isExpanded: boolean
  onToggle: () => void
  drawerLabel?: string
}

export function SpeakerProfileCard({
  speaker,
  index = 0,
  isExpanded,
  onToggle,
  drawerLabel = 'Profil Narasumber',
}: SpeakerProfileCardProps) {
  const hasCredentials = Boolean(speaker.credentials && speaker.credentials.length > 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col"
    >
      <div
        role={hasCredentials ? 'button' : undefined}
        tabIndex={hasCredentials ? 0 : undefined}
        aria-expanded={hasCredentials ? isExpanded : undefined}
        onClick={hasCredentials ? onToggle : undefined}
        onKeyDown={
          hasCredentials
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onToggle()
                }
              }
            : undefined
        }
        className={`rounded-2xl overflow-hidden border-2 border-[#ded7ba] bg-emerald-deep text-cream flex flex-col shadow-sm group ${
          hasCredentials
            ? 'cursor-pointer hover:border-gold/70 hover:shadow-md transition-all'
            : ''
        }`}
      >
        {/* Top Clean Unobstructed Photo */}
        <div className="relative aspect-square w-full overflow-hidden bg-cream">
          {speaker.photoSrc ? (
            <img
              src={speaker.photoSrc}
              alt={speaker.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            />
          ) : speaker.logoSrc ? (
            <div className="w-full h-full flex items-center justify-center p-6 bg-cream">
              <img
                src={speaker.logoSrc}
                alt={speaker.name}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto object-contain"
              />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-emerald-gradient text-gold">
              <UserCheck className="w-12 h-12" />
            </div>
          )}
        </div>

        {/* Bottom Info Panel (No text overlapping the photo) */}
        <div className="p-4 md:p-5 bg-emerald-deep flex-1 flex flex-col justify-between md:min-h-[214px]">
          <div>
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-gold mb-1.5">
              {speaker.pillar}
            </p>
            <h3 className="font-display text-base font-bold text-cream leading-snug mb-1.5">
              {speaker.name}
            </h3>
            <p className="font-body text-xs text-cream/80 leading-relaxed">
              {speaker.role}
            </p>
          </div>

          {hasCredentials && (
            <div className="mt-3 pt-2.5 border-t border-cream/15 inline-flex items-center gap-1.5 text-[11px] font-body font-semibold text-gold uppercase tracking-wider">
              <span>{isExpanded ? 'Tutup Profil' : 'Lihat Profil'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Expandable Credentials Drawer Below Card */}
      <AnimatePresence initial={false}>
        {hasCredentials && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-2.5 rounded-xl bg-white/85 border border-emerald-deep/15 p-4 shadow-sm">
              <p className="font-body text-[11px] uppercase tracking-[0.16em] text-gold font-semibold mb-2.5">
                {drawerLabel}
              </p>
              <ul className="space-y-2">
                {speaker.credentials!.map((item, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="font-body text-xs text-emerald-deep/85 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
