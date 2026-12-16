import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  HeartHandshake,
  Home,
  Loader2,
  MailOpen,
  MapPin,
  MessageCircle,
  QrCode,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react'
import QRCode from 'qrcode'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { BloomingCornerFloral, BloomingFlowerDivider } from '../components/BloomingBotanicals'
import {
  DEFAULT_INVITATION,
  decodeHiddenPhone,
  decodeInvitationPayload,
  deriveGuestCode,
  formatGuestFromSlug,
  type InvitationConfig,
} from '../data/invitations'
import {
  buildAttendanceQrPayload,
  renderAttendanceCardBlob,
} from '../utils/attendanceCard'

type SectionKey = 'opening' | 'acara' | 'maps' | 'thanks'

interface TimeRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

function getRemaining(dateISO: string): TimeRemaining {
  const target = new Date(dateISO).getTime()
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: false }
  }
  const diff = target - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true }
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  }
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export function EInvitationPage() {
  const { guestSlug } = useParams<{ guestSlug?: string }>()
  const [searchParams] = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<SectionKey>('opening')

  const [rsvpStatus, setRsvpStatus] = useState<'Hadir' | 'Tidak Hadir' | null>(null)
  const [rsvpNote, setRsvpNote] = useState('')
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false)
  const [rsvpSubmitted, setRsvpSubmitted] = useState<{
    status: 'Hadir' | 'Tidak Hadir'
    note: string
    mode: 'sheets' | 'local'
  } | null>(null)
  const [rsvpError, setRsvpError] = useState('')

  const openingRef = useRef<HTMLElement>(null)
  const acaraRef = useRef<HTMLElement>(null)
  const qrPassRef = useRef<HTMLDivElement>(null)
  const mapsRef = useRef<HTMLElement>(null)
  const thanksRef = useRef<HTMLElement>(null)
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [downloadingPass, setDownloadingPass] = useState(false)

  const invitation: InvitationConfig = useMemo(() => {
    const encoded = searchParams.get('d')
    if (!encoded) return DEFAULT_INVITATION
    const decoded = decodeInvitationPayload(encoded)
    if (!decoded) return DEFAULT_INVITATION
    return {
      ...DEFAULT_INVITATION,
      ...decoded,
      activities:
        Array.isArray(decoded.activities) && decoded.activities.length > 0
          ? decoded.activities
          : DEFAULT_INVITATION.activities,
    }
  }, [searchParams])

  const guestName = useMemo(() => {
    const queryName = searchParams.get('to')?.trim()
    if (queryName) return queryName
    return formatGuestFromSlug(guestSlug)
  }, [guestSlug, searchParams])

  const guestOrg = useMemo(() => {
    return (
      searchParams.get('org')?.trim() ||
      searchParams.get('divisi')?.trim() ||
      searchParams.get('instansi')?.trim() ||
      ''
    )
  }, [searchParams])

  // WhatsApp number is intentionally decoded only for QR attendance & hidden RSVP payload;
  // NEVER displayed visibly on the invitation page.
  const guestWa = useMemo(() => {
    return (
      decodeHiddenPhone(searchParams.get('k')) ||
      searchParams.get('wa')?.trim() ||
      ''
    )
  }, [searchParams])

  const attendanceCode = useMemo(() => {
    return (
      searchParams.get('code')?.trim() ||
      deriveGuestCode(guestName, guestOrg, guestWa)
    )
  }, [searchParams, guestName, guestOrg, guestWa])

  const qrPayload = useMemo(
    () =>
      buildAttendanceQrPayload({
        code: attendanceCode,
        name: guestName,
        org: guestOrg,
        wa: guestWa,
      }),
    [attendanceCode, guestName, guestOrg, guestWa],
  )

  useEffect(() => {
    let active = true
    void QRCode.toDataURL(qrPayload, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 360,
      color: {
        dark: '#0a1b33',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url)
      })
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [qrPayload])

  const handleDownloadQrPass = async () => {
    if (downloadingPass) return
    setDownloadingPass(true)
    try {
      const blob = await renderAttendanceCardBlob(
        {
          id: attendanceCode,
          code: attendanceCode,
          name: guestName,
          org: guestOrg,
          wa: guestWa,
        },
        invitation,
      )
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Kartu-Kehadiran-${attendanceCode}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } finally {
      setDownloadingPass(false)
    }
  }

  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getRemaining(invitation.dateISO),
  )

  useEffect(() => {
    setCountdown(getRemaining(invitation.dateISO))
    const id = window.setInterval(() => {
      setCountdown(getRemaining(invitation.dateISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [invitation.dateISO])

  useEffect(() => {
    if (!isOpen) return

    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setActiveTab('thanks')
        return
      }

      const sections: { key: SectionKey; el: HTMLElement | null }[] = [
        { key: 'opening', el: openingRef.current },
        { key: 'acara', el: acaraRef.current },
        { key: 'maps', el: mapsRef.current },
        { key: 'thanks', el: thanksRef.current },
      ]

      const triggerY = window.innerHeight * 0.42
      let current: SectionKey = 'opening'
      for (const section of sections) {
        if (section.el) {
          const top = section.el.getBoundingClientRect().top
          if (top <= triggerY) {
            current = section.key
          }
        }
      }
      setActiveTab(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isOpen])

  const scrollToSection = (key: SectionKey) => {
    setActiveTab(key)
    const map: Record<SectionKey, HTMLElement | null> = {
      opening: openingRef.current,
      acara: acaraRef.current,
      maps: mapsRef.current,
      thanks: thanksRef.current,
    }
    map[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    invitation.mapsQuery || invitation.venue,
  )}&output=embed`

  const directMapsUrl =
    invitation.mapsLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      invitation.mapsQuery || invitation.venue,
    )}`

  const rsvpStorageKey = `revive-rsvp:${invitation.title}:${guestName}`.toLowerCase()

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(rsvpStorageKey)
      if (saved) {
        const parsed = JSON.parse(saved) as {
          status: 'Hadir' | 'Tidak Hadir'
          note: string
          mode: 'sheets' | 'local'
        }
        if (parsed && (parsed.status === 'Hadir' || parsed.status === 'Tidak Hadir')) {
          setRsvpStatus(parsed.status)
          setRsvpNote(parsed.note || '')
          setRsvpSubmitted(parsed)
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [rsvpStorageKey])

  useEffect(() => {
    if (!invitation.rsvpEndpoint) return
    const origins = ['https://script.google.com', 'https://script.googleusercontent.com']
    const links: HTMLLinkElement[] = []
    origins.forEach((origin) => {
      if (!document.head.querySelector(`link[rel="preconnect"][href="${origin}"]`)) {
        const link = document.createElement('link')
        link.rel = 'preconnect'
        link.href = origin
        link.crossOrigin = 'anonymous'
        document.head.appendChild(link)
        links.push(link)
      }
    })
    return () => {
      links.forEach((l) => l.remove())
    }
  }, [invitation.rsvpEndpoint])

  const handleRsvpSubmit = async () => {
    if (!rsvpStatus || rsvpSubmitting) return
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setRsvpError('Koneksi internet terputus. Periksa jaringan Anda lalu coba lagi.')
      return
    }

    setRsvpSubmitting(true)
    setRsvpError('')

    const payload = {
      timestamp: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
      guestName,
      guestOrg: guestOrg || '-',
      guestWhatsapp: guestWa || '-',
      status: rsvpStatus,
      note: rsvpNote.trim() || '-',
      eventTitle: `${invitation.eyebrow} — ${invitation.title}`,
      eventDate: invitation.dateDisplay,
    }

    const endpoint = invitation.rsvpEndpoint?.trim()
    try {
      if (endpoint) {
        const bodyText = JSON.stringify(payload)
        const sendPromise = fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: bodyText,
        })

        // Prevent unhandled rejection if background request fails after UI resolves early
        sendPromise.catch(() => {
          if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            navigator.sendBeacon(endpoint, bodyText)
          }
        })

        // Cap UI wait at 350ms so Google Apps Script cold starts never block guest confirmation;
        // keepalive: true ensures the browser completes writing to Google Sheets in the background.
        await Promise.race([
          sendPromise,
          new Promise<void>((resolve) => window.setTimeout(resolve, 350)),
        ])
      }

      const savedState = {
        status: rsvpStatus,
        note: rsvpNote.trim(),
        mode: (endpoint ? 'sheets' : 'local') as 'sheets' | 'local',
      }
      setRsvpSubmitted(savedState)
      try {
        window.localStorage.setItem(rsvpStorageKey, JSON.stringify(savedState))
      } catch {
        // ignore storage errors
      }
    } catch {
      setRsvpError('Gagal mengirim konfirmasi. Silakan coba lagi.')
    } finally {
      setRsvpSubmitting(false)
    }
  }

  const rsvpHref = invitation.rsvpWhatsapp
    ? `https://wa.me/${invitation.rsvpWhatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
        `Assalamu'alaikum, saya ${guestName}${
          guestOrg ? ` (${guestOrg})` : ''
        } mengonfirmasi kehadiran pada acara ${invitation.title} (${invitation.dateDisplay}).`,
      )}`
    : ''

  return (
    <div className="min-h-screen bg-cream text-emerald-deep selection:bg-gold/30">
      {/* COVER SCREEN (Before Buka Undangan) */}
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.section
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5 }}
            className="relative min-h-screen flex items-center justify-center p-5 overflow-hidden"
          >
            <motion.img
              src="/images/hero-bg.jpg"
              alt={invitation.title}
              initial={{ scale: 1.06 }}
              animate={{ scale: [1.04, 1.09, 1.04] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#051121]/75 via-[#081a33]/65 to-[#051121]/90" />

            <BloomingCornerFloral position="top-left" tone="gold" />
            <BloomingCornerFloral position="bottom-right" tone="gold" />

            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="relative z-10 w-full max-w-md rounded-3xl bg-[#07172b]/85 backdrop-blur-md border border-gold/40 p-7 sm:p-9 text-center shadow-2xl"
            >
              <div className="flex flex-col items-center mb-5">
                <img
                  src="/images/logo-shafiyah-preneur.png"
                  alt={invitation.organizerLabel}
                  className="h-9 w-auto object-contain mb-3"
                />
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/45 text-gold font-body text-[10px] font-semibold uppercase tracking-[0.2em]">
                  <Sparkles className="w-3 h-3" />
                  {invitation.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream leading-tight mb-2">
                {invitation.title}
              </h1>
              <p className="font-body text-xs text-cream/75 mb-5">
                {invitation.dateDisplay} · {invitation.timeDisplay}
              </p>

              {/* Framed Circular Event Visual */}
              <div className="mx-auto w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-gold/80 via-gold/30 to-gold/80 shadow-xl mb-6">
                <div className="w-full h-full rounded-full overflow-hidden bg-emerald-deep">
                  <img
                    src={invitation.coverImage || '/images/hero-bg.jpg'}
                    alt={invitation.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Guest Personalization */}
              <div className="mb-6">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-cream/65 mb-1.5">
                  Kepada Yth.
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-gold leading-snug">
                  {guestName}
                </p>
                {guestOrg && (
                  <p className="font-body text-xs sm:text-sm text-cream/85 mt-1.5 font-medium">
                    {guestOrg}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 font-body font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full bg-gold text-emerald-deep hover:bg-gold/90 transition-all shadow-lg hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
              >
                <MailOpen className="w-4 h-4" />
                Buka Undangan
              </button>
            </motion.div>
          </motion.section>
        ) : (
          /* OPENED INVITATION CONTENT + 4-BUTTON BOTTOM FOOTER BAR */
          <motion.div
            key="opened"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="pb-28"
          >
            {/* 1. OPENING SECTION */}
            <section
              ref={openingRef}
              id="opening"
              className="relative pt-12 pb-16 px-5 overflow-hidden bg-emerald-deep text-cream"
            >
              <motion.img
                src="/images/hero-bg.jpg"
                alt=""
                initial={{ scale: 1.02 }}
                animate={{ scale: [1.02, 1.07, 1.02] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#051121]/80 via-[#07172b]/80 to-[#061426]" />

              <BloomingCornerFloral position="top-left" tone="gold" />
              <BloomingCornerFloral position="top-right" tone="gold" />
              <BloomingCornerFloral position="bottom-right" tone="gold" />

              <div className="relative z-10 container mx-auto max-w-2xl text-center">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src="/images/logo-shafiyah-preneur.png"
                    alt={invitation.organizerLabel}
                    className="h-9 w-auto object-contain mx-auto mb-4"
                  />

                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold font-body text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    {invitation.eyebrow}
                  </span>

                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-cream leading-tight mb-3">
                    {invitation.title}
                  </h1>

                  <p className="font-body text-sm sm:text-base text-gold/95 font-medium mb-8">
                    {invitation.subtitle}
                  </p>

                  {/* Personalized Guest Card */}
                  <div className="rounded-2xl bg-cream/10 backdrop-blur-md border border-gold/30 p-6 sm:p-8 text-center mb-10">
                    <p className="font-body text-[11px] uppercase tracking-[0.22em] text-gold font-semibold mb-2">
                      Undangan Khusus Kepada Yth.
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-cream">
                      {guestName}
                    </p>
                    {guestOrg && (
                      <p className="font-body text-sm text-gold/90 mt-1 font-medium">
                        {guestOrg}
                      </p>
                    )}

                    <div className="my-5 h-px w-24 bg-gold/35 mx-auto" />

                    <p className="font-display italic text-base sm:text-lg text-gold mb-3">
                      {invitation.openingTitle}
                    </p>
                    <p className="font-body text-sm sm:text-base text-cream/85 leading-relaxed mb-6">
                      {invitation.openingText}
                    </p>
                    <button
                      type="button"
                      onClick={() => qrPassRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                      className="inline-flex items-center gap-2 rounded-full bg-gold text-emerald-deep font-body text-xs font-bold uppercase tracking-wider px-5 py-2.5 hover:bg-gold/90 transition-colors cursor-pointer shadow-md"
                    >
                      <QrCode className="w-4 h-4" />
                      Lihat Barcode / QR Kehadiran
                    </button>
                  </div>
                </motion.div>

                {/* INTI PERTEMUAN: POSTER UTAMA REVIVE #3 */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.7 }}
                  className="pt-4"
                >
                  <BloomingFlowerDivider className="pb-6" />

                  <p className="font-body text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-2">
                    Inti Pertemuan · Road to REVIVE
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-3">
                    Menuju REVIVE #3 — Scale with Soul
                  </h2>
                  <p className="font-body text-xs sm:text-sm text-cream/80 max-w-lg mx-auto leading-relaxed mb-7">
                    Pertemuan ini merupakan bagian dari rangkaian persiapan dan silaturahmi menuju
                    puncak agenda{' '}
                    <strong className="text-gold">REVIVE #3 — Workshop Pengusaha Muslim &amp; Muslimah</strong>{' '}
                    pada 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta.
                  </p>

                  {/* Main REVIVE Poster Image */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-sm mx-auto rounded-2xl overflow-hidden border-2 border-gold/55 shadow-2xl bg-[#051121]"
                  >
                    <img
                      src={invitation.revivePosterImage || '/images/poster-revive-utama.jpg'}
                      alt="Poster Utama REVIVE — Bertahan, Berbenah, Bertumbuh"
                      className="w-full h-auto block"
                    />
                  </motion.div>

                  <div className="mt-6">
                    <a
                      href="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-body font-semibold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full border border-gold/45 text-gold hover:bg-gold/10 transition-colors"
                    >
                      Lihat Informasi Lengkap REVIVE #3
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* 2. ACARA SECTION (With Living Botanical Florals on Scroll) */}
            <section
              ref={acaraRef}
              id="acara"
              className="relative py-16 px-5 bg-[#ebe7e0] overflow-hidden"
            >
              {/* Subtle floral pattern & blooming corner ornaments */}
              <img
                src="/images/hero-bg.jpg"
                alt=""
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.045]"
              />
              <BloomingCornerFloral position="top-left" tone="navy" />
              <BloomingCornerFloral position="top-right" tone="gold" />
              <BloomingCornerFloral position="bottom-left" tone="gold" />
              <BloomingCornerFloral position="bottom-right" tone="navy" />

              <div className="relative z-10 container mx-auto max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="text-center mb-8"
                >
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-2">
                    Rangkaian Acara
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-deep">
                    Waktu &amp; Kegiatan
                  </h2>
                </motion.div>

                {/* Countdown */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl bg-background/95 backdrop-blur-sm border-2 border-primary/20 px-4 py-6 sm:px-8 sm:py-7 mb-6 text-center shadow-sm"
                >
                  <p className="font-body text-xs uppercase tracking-[0.18em] text-primary/70 font-semibold mb-4">
                    Menuju Acara Dimulai
                  </p>
                  <div className="flex items-start justify-center gap-1 sm:gap-2 md:gap-3">
                    {[
                      { label: 'Hari', value: countdown.days },
                      { label: 'Jam', value: countdown.hours },
                      { label: 'Menit', value: countdown.minutes },
                      { label: 'Detik', value: countdown.seconds },
                    ].map((block, idx) => (
                      <div key={block.label} className="flex items-start">
                        <div className="text-center w-[56px] sm:w-[70px]">
                          <div className="rounded-xl bg-primary/10 border border-primary/15 py-2.5 sm:py-3">
                            <span className="font-display text-2xl sm:text-3xl font-bold text-primary tabular-nums leading-none">
                              {pad2(block.value)}
                            </span>
                          </div>
                          <span className="block mt-1.5 font-body text-[10px] sm:text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                            {block.label}
                          </span>
                        </div>
                        {idx < 3 && (
                          <span className="font-display text-2xl sm:text-3xl font-bold text-primary/40 px-0.5 sm:px-1 pt-2">
                            :
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  {countdown.done && (
                    <p className="mt-4 font-body text-xs sm:text-sm font-semibold text-primary">
                      Alhamdulillah Acara Telah Berlangsung
                    </p>
                  )}
                </motion.div>

                {/* Date, Time, Venue Details */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="bg-card/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-border shadow-sm space-y-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/25 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-wider text-emerald-deep/60 font-semibold">
                        Hari &amp; Tanggal
                      </p>
                      <p className="font-display text-lg font-bold text-emerald-deep">
                        {invitation.dateDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/25 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-wider text-emerald-deep/60 font-semibold">
                        Waktu
                      </p>
                      <p className="font-display text-lg font-bold text-emerald-deep">
                        {invitation.timeDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/25 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-wider text-emerald-deep/60 font-semibold">
                        Tempat
                      </p>
                      <p className="font-display text-lg font-bold text-emerald-deep">
                        {invitation.venue}
                        {invitation.venueRoom ? ` — ${invitation.venueRoom}` : ''}
                      </p>
                      <p className="font-body text-xs sm:text-sm text-emerald-deep/70 mt-0.5 leading-relaxed">
                        {invitation.address}
                      </p>
                    </div>
                  </div>

                  {invitation.speakers && invitation.speakers.length > 0 && (
                    <div className="pt-4 border-t border-border">
                      <p className="font-body text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-3">
                        Narasumber
                      </p>
                      <ul className="space-y-1.5">
                        {invitation.speakers.map((speaker, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 font-body text-xs sm:text-sm text-emerald-deep/85"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                            <span>{speaker}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {invitation.activities.length > 0 && (
                    <div className="pt-4 border-t border-border">
                      <p className="font-body text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-3">
                        Apa yang Anda Dapatkan
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {invitation.activities.map((activity, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-deep text-cream font-body text-xs font-semibold tracking-wide"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {invitation.exclusiveBenefit && (
                    <div className="pt-4 border-t border-border">
                      <div className="rounded-xl bg-gold/15 border border-gold/40 p-4">
                        <p className="font-body text-[11px] uppercase tracking-[0.16em] text-emerald-deep font-bold mb-1">
                          Benefit Eksklusif Peserta Gathering
                        </p>
                        <p className="font-body text-xs sm:text-sm text-emerald-deep/85 leading-relaxed">
                          {invitation.exclusiveBenefit}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Embedded Attendance QR Pass Card (No. WA kept hidden from UI) */}
                <motion.div
                  ref={qrPassRef}
                  id="qr-kehadiran"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="mt-6 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#061427] via-[#0c2342] to-[#051121] text-cream p-6 sm:p-8 border-2 border-gold/55 shadow-xl text-center"
                >
                  <div className="pointer-events-none absolute inset-2 rounded-xl border border-gold/20" />
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/45 text-gold font-body text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
                      <QrCode className="w-3.5 h-3.5" />
                      Kartu Tanda Kehadiran · Among Tamu
                    </span>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-cream mb-1">
                      {guestName}
                    </h3>
                    {guestOrg && (
                      <p className="font-body text-xs sm:text-sm font-semibold text-gold mb-2">
                        {guestOrg}
                      </p>
                    )}
                    <p className="font-mono text-[11px] text-cream/60 mb-5">
                      ID Tamu: {attendanceCode}
                    </p>

                    <div className="mx-auto w-52 h-52 sm:w-56 sm:h-56 rounded-2xl bg-white p-3 border-2 border-gold/60 shadow-lg flex items-center justify-center mb-5">
                      {qrDataUrl ? (
                        <img
                          src={qrDataUrl}
                          alt={`QR Kehadiran ${guestName}`}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <Loader2 className="w-8 h-8 text-emerald-deep animate-spin" />
                      )}
                    </div>

                    <p className="font-body text-xs sm:text-sm text-cream/80 max-w-md mx-auto leading-relaxed mb-5">
                      Tunjukkan QR Code di atas pada <strong className="text-gold">Meja Among Tamu</strong>{' '}
                      saat tiba di lokasi untuk proses scan kehadiran otomatis.
                    </p>

                    <button
                      type="button"
                      disabled={downloadingPass}
                      onClick={handleDownloadQrPass}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-gold/15 hover:bg-gold hover:text-emerald-deep text-gold font-body text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-all cursor-pointer disabled:opacity-55"
                    >
                      {downloadingPass ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Menyiapkan Kartu PNG...
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          Simpan Kartu QR (.PNG)
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Botanical Landscape Floral Strip */}
            <div className="relative w-full h-36 sm:h-48 overflow-hidden">
              <motion.img
                src="/images/landscape-strip.jpg"
                alt="Botanical Floral Accent"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#ebe7e0]/20 via-transparent to-cream/30" />
            </div>

            <BloomingFlowerDivider className="py-6 bg-cream" />

            {/* 3. MAPS & VENUE PHOTO SECTION */}
            <section
              ref={mapsRef}
              id="maps"
              className="relative py-10 px-5 bg-cream overflow-hidden"
            >
              <BloomingCornerFloral position="top-left" tone="gold" />
              <BloomingCornerFloral position="bottom-right" tone="navy" />

              <div className="relative z-10 container mx-auto max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="text-center mb-7"
                >
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-2">
                    Lokasi Acara
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-deep mb-2">
                    Petunjuk Arah
                  </h2>
                  <p className="font-body text-sm text-emerald-deep/75">
                    {invitation.venue}
                    {invitation.venueRoom ? ` · ${invitation.venueRoom}` : ''}
                  </p>
                </motion.div>

                {/* Venue Building Photo Card */}
                {invitation.venueImage && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="mb-6 rounded-2xl overflow-hidden border-2 border-gold/40 bg-emerald-deep text-cream shadow-md"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={invitation.venueImage}
                        alt={invitation.venue}
                        className="w-full h-auto block hover:scale-[1.02] transition-transform duration-700"
                      />
                    </div>
                    <div className="p-4 sm:p-5 text-center border-t border-gold/25">
                      <p className="font-display text-xl sm:text-2xl font-bold text-gold">
                        Sekar Kedhaton Yogyakarta
                      </p>
                      {invitation.venueRoom && (
                        <p className="font-body text-xs uppercase tracking-[0.18em] text-cream/75 mt-1">
                          {invitation.venueRoom}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Address + Google Maps Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white/85 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-emerald-deep/15 shadow-sm"
                >
                  {/* Full Address Box */}
                  <div className="flex items-start gap-3.5 rounded-xl bg-emerald-deep/[0.04] border border-emerald-deep/10 p-4 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-gold/25 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="font-body text-[11px] uppercase tracking-[0.16em] text-gold font-semibold mb-1">
                        Alamat Lengkap
                      </p>
                      <p className="font-display text-base font-bold text-emerald-deep">
                        {invitation.venue}
                        {invitation.venueRoom ? ` (${invitation.venueRoom})` : ''}
                      </p>
                      <p className="font-body text-xs sm:text-sm text-emerald-deep/80 leading-relaxed mt-0.5">
                        {invitation.address}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-border mb-4">
                    <iframe
                      src={mapsEmbedUrl}
                      width="100%"
                      height="260"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={invitation.venue}
                    />
                  </div>
                  <div className="text-center">
                    <a
                      href={directMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-body font-semibold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-lg bg-emerald-deep text-cream hover:bg-emerald-dark transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-gold" />
                      Buka di Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </section>

            <BloomingFlowerDivider className="py-5 bg-cream" />

            {/* 4. THANKS SECTION */}
            <section
              ref={thanksRef}
              id="thanks"
              className="relative py-8 px-5 bg-cream overflow-hidden"
            >
              <div className="container mx-auto max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="relative overflow-hidden rounded-2xl bg-emerald-deep text-cream p-7 sm:p-10 text-center shadow-lg border border-gold/30"
                >
                  <img
                    src="/images/hero-bg.jpg"
                    alt=""
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-[#061426]/75" />
                  <BloomingCornerFloral position="top-left" tone="gold" />
                  <BloomingCornerFloral position="bottom-right" tone="gold" />

                  <div className="relative z-10">
                    <HeartHandshake className="w-9 h-9 text-gold mx-auto mb-4" />
                    <p className="font-body text-[11px] uppercase tracking-[0.22em] text-gold font-semibold mb-2">
                      Penutup
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-4">
                      {invitation.thanksTitle}
                    </h2>
                    <p className="font-body text-sm sm:text-base text-cream/85 leading-relaxed max-w-lg mx-auto mb-7">
                      {invitation.thanksText}
                    </p>

                    {/* RSVP Form (Hadir / Tidak Hadir -> Google Sheets) */}
                    <div className="rounded-2xl bg-cream/10 backdrop-blur-md border border-gold/30 p-5 sm:p-6 max-w-lg mx-auto mb-7 text-left">
                      <p className="font-body text-[11px] uppercase tracking-[0.2em] text-gold font-semibold text-center mb-1">
                        Konfirmasi Kehadiran (RSVP)
                      </p>
                      <p className="font-body text-xs text-cream/75 text-center mb-4">
                        Atas nama <strong className="text-cream">{guestName}</strong>
                        {guestOrg ? ` · ${guestOrg}` : ''}
                      </p>

                      {rsvpSubmitted ? (
                        <div className="rounded-xl bg-[#07172b]/80 border border-gold/40 p-4 text-center">
                          <div className="inline-flex items-center gap-2 text-gold font-display text-base font-bold mb-1.5">
                            {rsvpSubmitted.status === 'Hadir' ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              <XCircle className="w-5 h-5" />
                            )}
                            <span>
                              {rsvpSubmitted.status === 'Hadir'
                                ? 'InsyaAllah Hadir'
                                : 'Belum Bisa Hadir'}
                            </span>
                          </div>
                          <p className="font-body text-xs sm:text-sm text-cream/85 leading-relaxed mb-3">
                            Jazakumullahu khairan, konfirmasi kehadiran Anda sudah tercatat.
                          </p>
                          {rsvpSubmitted.note && (
                            <p className="font-body text-xs text-cream/70 italic mb-3">
                              Catatan: &ldquo;{rsvpSubmitted.note}&rdquo;
                            </p>
                          )}
                          {rsvpSubmitted.mode === 'local' && (
                            <p className="font-body text-[11px] text-gold/80 bg-gold/10 rounded-lg px-3 py-1.5 mb-3">
                              Mode Uji Lokal: tersimpan di browser ini. Tempel URL Google Apps Script
                              di <code className="font-mono">invitations.ts</code> untuk kirim
                              otomatis ke Google Sheets.
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => setRsvpSubmitted(null)}
                            className="font-body text-xs font-semibold text-gold underline underline-offset-4 hover:text-gold/80 cursor-pointer"
                          >
                            Ubah Konfirmasi
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3.5">
                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => setRsvpStatus('Hadir')}
                              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 font-body text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                                rsvpStatus === 'Hadir'
                                  ? 'bg-gold text-emerald-deep border-gold shadow-md'
                                  : 'bg-cream/5 text-cream border-cream/20 hover:bg-cream/10'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>Hadir</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setRsvpStatus('Tidak Hadir')}
                              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 font-body text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                                rsvpStatus === 'Tidak Hadir'
                                  ? 'bg-gold text-emerald-deep border-gold shadow-md'
                                  : 'bg-cream/5 text-cream border-cream/20 hover:bg-cream/10'
                              }`}
                            >
                              <XCircle className="w-4 h-4 shrink-0" />
                              <span>Tidak Hadir</span>
                            </button>
                          </div>

                          <input
                            type="text"
                            value={rsvpNote}
                            onChange={(e) => setRsvpNote(e.target.value)}
                            placeholder="Catatan / ucapan (opsional, misal: hadir tepat waktu)"
                            className="w-full rounded-xl bg-cream/10 border border-cream/20 px-3.5 py-2.5 font-body text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:border-gold"
                          />

                          {rsvpError && (
                            <p className="font-body text-xs text-red-300 text-center">
                              {rsvpError}
                            </p>
                          )}

                          <button
                            type="button"
                            disabled={!rsvpStatus || rsvpSubmitting}
                            onClick={handleRsvpSubmit}
                            className="w-full inline-flex items-center justify-center gap-2 font-body font-semibold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-xl bg-gold text-emerald-deep hover:bg-gold/90 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer"
                          >
                            {rsvpSubmitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Menyimpan Konfirmasi...
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                Kirim Konfirmasi
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>

                    {rsvpHref && (
                      <div className="mb-7">
                        <a
                          href={rsvpHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-body font-semibold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full border border-gold/45 text-gold hover:bg-gold/10 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Hubungi Panitia via WhatsApp
                        </a>
                      </div>
                    )}

                    <div className="pt-6 border-t border-cream/15 space-y-4">
                      <p className="font-body text-[11px] uppercase tracking-[0.2em] text-cream/60">
                        Organized By &amp; Presented With
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-6 bg-cream rounded-xl px-5 py-4">
                        <img
                          src="/images/logo-shafiyah-preneur-gold.png"
                          alt="Shafiyah Preneur"
                          className="h-9 object-contain"
                        />
                        <img
                          src="/images/logo-shafiyah-shalehah.png"
                          alt="Shafiyah Shalehah"
                          className="h-8 object-contain"
                        />
                        <img
                          src="/images/logo-rumaysho.png"
                          alt="Rumaysho.com"
                          className="h-6 object-contain"
                        />
                        <img
                          src="/images/logo-bsi.png"
                          alt="Bank Syariah Indonesia"
                          className="h-8 object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* FLOATING 4-BUTTON BOTTOM FOOTER BAR (Opening, Acara, Maps, Thanks) */}
            <nav
              aria-label="Navigasi Undangan"
              className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md"
            >
              <div className="grid grid-cols-4 gap-1 rounded-2xl bg-[#061426]/95 backdrop-blur-md border border-gold/35 p-1.5 shadow-2xl">
                {(
                  [
                    { key: 'opening', label: 'Opening', icon: Home },
                    { key: 'acara', label: 'Acara', icon: CalendarClock },
                    { key: 'maps', label: 'Maps', icon: MapPin },
                    { key: 'thanks', label: 'Thanks', icon: HeartHandshake },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon
                  const isActive = activeTab === item.key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => scrollToSection(item.key)}
                      className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl font-body text-[11px] transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gold text-emerald-deep font-semibold shadow-sm'
                          : 'text-cream/75 hover:text-cream hover:bg-cream/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
