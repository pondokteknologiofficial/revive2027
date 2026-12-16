import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ClipboardList,
  Download,
  Keyboard,
  Phone,
  QrCode,
  RotateCcw,
  Settings2,
  User,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { BloomingCornerFloral } from '../components/BloomingBotanicals'
import { DEFAULT_INVITATION } from '../data/invitations'
import { parseScannedQrInput } from '../utils/attendanceCard'

interface CheckinLogEntry {
  id: string
  code: string
  name: string
  org: string
  wa: string
  timeDisplay: string
  timestamp: string
  synced: 'sent' | 'offline'
}

interface PendingScanGuest {
  code: string
  name: string
  org: string
  wa: string
}

interface ActiveScanResult {
  kind: 'checked-in' | 'duplicate'
  code: string
  name: string
  org: string
  wa?: string
  timeDisplay: string
  originalTime?: string
}

const LOGS_STORAGE_KEY = 'revive-scanner-logs-v1'
const ENDPOINT_STORAGE_KEY = 'revive-scanner-endpoint-v1'
const DUPLICATE_GUARD_KEY = 'revive-scanner-dedup-v1'

function playChime(type: 'success' | 'duplicate' | 'prompt') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime
    const notes =
      type === 'success'
        ? [523.25, 659.25, 783.99]
        : type === 'prompt'
          ? [587.33, 783.99]
          : [440, 440]

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + idx * 0.09)
      gain.gain.setValueAtTime(0.001, now + idx * 0.09)
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.09 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.28)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.09)
      osc.stop(now + idx * 0.09 + 0.3)
    })

    window.setTimeout(() => {
      void ctx.close().catch(() => undefined)
    }, 800)
  } catch {
    // ignore audio restrictions
  }
}

export function EInvitationScannerPage() {
  const [now, setNow] = useState(() => new Date())
  const [scanBuffer, setScanBuffer] = useState('')
  const [pendingScan, setPendingScan] = useState<PendingScanGuest | null>(null)
  const [pendingError, setPendingError] = useState('')
  const [scanResult, setScanResult] = useState<ActiveScanResult | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [preventDuplicate, setPreventDuplicate] = useState(() => {
    try {
      const saved = window.localStorage.getItem(DUPLICATE_GUARD_KEY)
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })
  const [endpoint, setEndpoint] = useState(() => {
    try {
      return window.localStorage.getItem(ENDPOINT_STORAGE_KEY) || DEFAULT_INVITATION.rsvpEndpoint || ''
    } catch {
      return DEFAULT_INVITATION.rsvpEndpoint || ''
    }
  })
  const [logs, setLogs] = useState<CheckinLogEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(LOGS_STORAGE_KEY)
      return saved ? (JSON.parse(saved) as CheckinLogEntry[]) : []
    } catch {
      return []
    }
  })

  const [panelOpen, setPanelOpen] = useState(false)
  const [manualName, setManualName] = useState('')
  const [manualOrg, setManualOrg] = useState('')
  const [manualWa, setManualWa] = useState('')
  const [manualError, setManualError] = useState('')
  const [inputFocused, setInputFocused] = useState(true)

  const scanInputRef = useRef<HTMLInputElement | null>(null)
  const pendingOrgInputRef = useRef<HTMLInputElement | null>(null)
  const pendingWaInputRef = useRef<HTMLInputElement | null>(null)
  const resetTimerRef = useRef<number | null>(null)

  // Live digital clock
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  // Preconnect Google Apps Script for ultra-fast sync
  useEffect(() => {
    if (!endpoint.trim()) return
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
  }, [endpoint])

  // Persist logs & settings
  useEffect(() => {
    try {
      window.localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs))
    } catch {
      // ignore storage errors
    }
  }, [logs])

  useEffect(() => {
    try {
      window.localStorage.setItem(DUPLICATE_GUARD_KEY, String(preventDuplicate))
    } catch {
      // ignore
    }
  }, [preventDuplicate])

  const focusScannerInput = useCallback(() => {
    if (panelOpen || pendingScan) return
    window.setTimeout(() => {
      scanInputRef.current?.focus({ preventScroll: true })
    }, 15)
  }, [panelOpen, pendingScan])

  useEffect(() => {
    if (!panelOpen && !pendingScan) {
      focusScannerInput()
    }
  }, [panelOpen, pendingScan, focusScannerInput])

  useEffect(() => {
    const onWindowFocus = () => {
      if (!panelOpen && !pendingScan) focusScannerInput()
    }
    window.addEventListener('focus', onWindowFocus)
    return () => window.removeEventListener('focus', onWindowFocus)
  }, [panelOpen, pendingScan, focusScannerInput])

  const isPendingOpen = Boolean(pendingScan)

  // Auto-focus Organisasi if empty, otherwise auto-focus No. WA only once when QR form opens
  useEffect(() => {
    if (!isPendingOpen) return
    const timer = window.setTimeout(() => {
      if (!pendingOrgInputRef.current?.value.trim()) {
        pendingOrgInputRef.current?.focus()
      } else {
        pendingWaInputRef.current?.focus()
      }
    }, 60)
    return () => window.clearTimeout(timer)
  }, [isPendingOpen])

  const sendCheckinToSheets = useCallback(
    (entry: { code: string; name: string; org: string; wa: string; timestamp: string; source: string }) => {
      const target = endpoint.trim()
      if (!target) return false
      const cleanWa = entry.wa.trim() || '-'
      const payload = JSON.stringify({
        timestamp: entry.timestamp,
        guestName: entry.name,
        guestOrg: entry.org || '-',
        guestWhatsapp: cleanWa,
        status: 'Hadir (Scan QR Lokasi)',
        note: `WA: ${cleanWa} · ${entry.source} (${entry.code})`,
        eventTitle: `${DEFAULT_INVITATION.eyebrow} — ${DEFAULT_INVITATION.title}`,
        eventDate: DEFAULT_INVITATION.dateDisplay,
      })

      try {
        const sendPromise = fetch(target, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: payload,
        })
        sendPromise.catch(() => {
          if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            navigator.sendBeacon(target, payload)
          }
        })
        return true
      } catch {
        return false
      }
    },
    [endpoint],
  )

  const scheduleResetToIdle = useCallback(() => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current)
    }
    resetTimerRef.current = window.setTimeout(() => {
      setScanResult(null)
    }, 4000)
  }, [])

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    }
  }, [])

  const finalizeCheckin = useCallback(
    (guest: { code: string; name: string; org: string; wa: string; source: string }) => {
      const currentTime = new Date()
      const timeDisplay = currentTime.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Jakarta',
      })
      const timestamp = currentTime.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })

      const sent = sendCheckinToSheets({
        code: guest.code,
        name: guest.name,
        org: guest.org,
        wa: guest.wa,
        timestamp,
        source: guest.source,
      })

      if (soundEnabled) playChime('success')

      const newLog: CheckinLogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        code: guest.code,
        name: guest.name,
        org: guest.org,
        wa: guest.wa,
        timeDisplay,
        timestamp,
        synced: sent ? 'sent' : 'offline',
      }
      setLogs((prev) => [newLog, ...prev])
      setPendingScan(null)
      setPendingError('')
      setScanResult({
        kind: 'checked-in',
        code: guest.code,
        name: guest.name,
        org: guest.org,
        wa: guest.wa,
        timeDisplay,
      })
      scheduleResetToIdle()
      window.setTimeout(() => {
        scanInputRef.current?.focus({ preventScroll: true })
      }, 40)
    },
    [soundEnabled, sendCheckinToSheets, scheduleResetToIdle],
  )

  const handleBarcodeScanned = useCallback(
    (rawValue: string, bypassDuplicate = false) => {
      const parsed = parseScannedQrInput(rawValue)
      if (!parsed) return

      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current)
      }

      const isGenericCode = /^(tamu|scan|link|manual|inv)$/i.test(parsed.code)
      const existing = logs.find(
        (item) =>
          (!isGenericCode && item.code.toLowerCase() === parsed.code.toLowerCase()) ||
          item.name.toLowerCase() === parsed.name.toLowerCase(),
      )

      if (preventDuplicate && existing && !bypassDuplicate) {
        if (soundEnabled) playChime('duplicate')
        setPendingScan(null)
        setScanResult({
          kind: 'duplicate',
          code: existing.code,
          name: existing.name,
          org: existing.org,
          wa: existing.wa,
          timeDisplay: new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Asia/Jakarta',
          }),
          originalTime: existing.timeDisplay,
        })
        scheduleResetToIdle()
        focusScannerInput()
        return
      }

      const cleanName = parsed.name.trim()
      const cleanOrg = parsed.org.trim()
      const cleanWa = (parsed.wa || '').trim()

      // If all 3 fields (Nama, Organisasi, No. WA) are already embedded in the QR, check in immediately;
      // otherwise open manual completion prompt for the missing field(s).
      if (cleanName && cleanOrg && cleanWa) {
        finalizeCheckin({
          code: parsed.code,
          name: cleanName,
          org: cleanOrg,
          wa: cleanWa,
          source: 'Scan QR Otomatis (Data Lengkap)',
        })
        return
      }

      if (soundEnabled) playChime('prompt')
      setScanResult(null)
      setPendingError('')
      setPendingScan({
        code: parsed.code,
        name: cleanName,
        org: cleanOrg,
        wa: cleanWa,
      })
    },
    [logs, preventDuplicate, soundEnabled, finalizeCheckin, scheduleResetToIdle, focusScannerInput],
  )

  const handleScanSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!scanBuffer.trim()) return
    const val = scanBuffer
    setScanBuffer('')
    handleBarcodeScanned(val)
  }

  const handlePendingConfirm = (e: FormEvent) => {
    e.preventDefault()
    if (!pendingScan) return
    const cleanName = pendingScan.name.trim()
    const cleanOrg = pendingScan.org.trim()
    const cleanWa = pendingScan.wa.trim()
    if (!cleanName || !cleanOrg || !cleanWa) {
      setPendingError('Mohon lengkapi Nama, Organisasi / Bisnis, dan No. WhatsApp terlebih dahulu.')
      return
    }
    finalizeCheckin({
      code: pendingScan.code,
      name: cleanName,
      org: cleanOrg,
      wa: cleanWa,
      source: 'Scan QR Meja Among Tamu',
    })
  }

  const handleManualSubmit = (e: FormEvent) => {
    e.preventDefault()
    const cleanName = manualName.trim()
    const cleanOrg = manualOrg.trim()
    const cleanWa = manualWa.trim()
    if (!cleanName || !cleanOrg || !cleanWa) {
      setManualError('Nama, Organisasi/Bisnis, dan No. WhatsApp wajib diisi.')
      return
    }
    setManualError('')
    finalizeCheckin({
      code: 'MANUAL',
      name: cleanName,
      org: cleanOrg,
      wa: cleanWa,
      source: 'Check-In Manual Lokasi',
    })
    setManualName('')
    setManualOrg('')
    setManualWa('')
    setPanelOpen(false)
  }

  const downloadLogsCsv = () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
    const header = ['Waktu Scan', 'Kode', 'Nama Tamu', 'Organisasi/Bisnis', 'No. WhatsApp', 'Status']
      .map(esc)
      .join(',')
    const rows = logs.map((l) =>
      [l.timestamp, l.code, l.name, l.org || '-', l.wa || '-', 'Hadir (Scan QR Lokasi)']
        .map(esc)
        .join(','),
    )
    const csv = `\uFEFF${[header, ...rows].join('\r\n')}`
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rekap-kehadiran-sekar-kedhaton-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const clockStr = useMemo(
    () =>
      now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta',
      }),
    [now],
  )

  const dateStr = useMemo(
    () =>
      now.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
      }),
    [now],
  )

  return (
    <div
      onClick={focusScannerInput}
      className="relative min-h-screen bg-[#051121] text-cream overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Subtle Ambient Navy & Gold Background */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(21, 54, 97, 0.55) 0%, rgba(10, 27, 51, 0.85) 55%, rgba(5, 17, 33, 1) 100%)',
        }}
      />
      <BloomingCornerFloral position="top-left" tone="gold" />
      <BloomingCornerFloral position="bottom-right" tone="gold" />

      {/* Top Kiosk Header Bar */}
      <header className="relative z-10 w-full px-5 sm:px-8 pt-5 pb-3 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3.5">
          <img
            src="/images/logo-shafiyah-preneur-gold.png"
            alt="Shafiyah Preneur"
            className="h-9 sm:h-11 w-auto object-contain"
          />
          <div className="hidden sm:block border-l border-gold/25 pl-3.5">
            <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              {DEFAULT_INVITATION.eyebrow}
            </p>
            <p className="font-body text-xs text-cream/70">
              Meja Registrasi · {DEFAULT_INVITATION.venue}
            </p>
          </div>
        </div>

        {/* Center: Live Scanner Status Pill */}
        <div className="order-3 sm:order-2 w-full sm:w-auto flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-cream/[0.06] border border-gold/25 px-4 py-1.5 backdrop-blur-md">
            <span
              className={`w-2 h-2 rounded-full ${
                inputFocused ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="font-body text-xs font-semibold text-cream/90">
              {pendingScan
                ? 'Lengkapi Data Tamu untuk Konfirmasi'
                : inputFocused
                  ? 'Scanner USB 2D Aktif'
                  : 'Klik Layar untuk Fokus Scanner'}
            </span>
            <span className="text-gold/50">•</span>
            <span className="font-body text-xs font-bold text-gold">
              Hadir: {logs.length} Tamu
            </span>
          </div>
        </div>

        {/* Right: Digital Clock + Controls */}
        <div className="order-2 sm:order-3 flex items-center gap-3">
          <div className="text-right">
            <p className="font-mono text-xl sm:text-2xl font-bold text-cream tracking-tight leading-none">
              {clockStr}
            </p>
            <p className="font-body text-[11px] text-cream/65 mt-0.5">{dateStr}</p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSoundEnabled((prev) => !prev)
              focusScannerInput()
            }}
            title={soundEnabled ? 'Matikan Suara' : 'Aktifkan Suara'}
            className="w-10 h-10 rounded-xl bg-cream/[0.07] border border-gold/25 hover:border-gold/60 text-gold flex items-center justify-center transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setPanelOpen(true)
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cream/[0.07] border border-gold/25 hover:border-gold/60 px-3.5 py-2.5 font-body text-xs font-semibold text-cream transition-colors cursor-pointer"
          >
            <Settings2 className="w-4 h-4 text-gold" />
            <span className="hidden sm:inline">Panel Panitia</span>
          </button>
        </div>
      </header>

      {/* Hidden-Focus Input Receiver for 2D Cashier USB Scanner */}
      <form onSubmit={handleScanSubmit} className="sr-only" aria-hidden="true">
        <input
          ref={scanInputRef}
          type="text"
          value={scanBuffer}
          onChange={(e) => setScanBuffer(e.target.value)}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
          autoFocus
          tabIndex={0}
          autoComplete="off"
        />
      </form>

      {/* Center Main Kiosk Stage */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-6">
        {/* Top Mode Pill (mirrors absensi.pontek.my.id pill) */}
        <div className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-cream/[0.06] border border-gold/25 p-1.5 backdrop-blur-md">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold text-emerald-deep px-4 py-1.5 font-body text-xs font-bold shadow-sm">
            <QrCode className="w-3.5 h-3.5" />
            Scanner USB 2D (Utama)
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setPanelOpen(true)
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-body text-xs font-semibold text-cream/80 hover:text-cream transition-colors cursor-pointer"
          >
            <ClipboardList className="w-3.5 h-3.5 text-gold" />
            Log &amp; Manual ({logs.length})
          </button>
        </div>

        {/* Center Glass Scanner Card */}
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {pendingScan ? (
              <motion.form
                key={`pending-${pendingScan.code}-${pendingScan.name}`}
                onSubmit={handlePendingConfirm}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border-2 border-gold/60 bg-[#081a33]/95 backdrop-blur-xl px-6 sm:px-10 py-8 sm:py-10 text-left shadow-[0_24px_80px_rgba(221,176,66,0.2)] select-text"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <p className="font-body text-xs uppercase tracking-[0.24em] text-gold font-bold mb-1">
                      QR Terdeteksi · Lengkapi Data Tamu
                    </p>
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream">
                      Konfirmasi Data Kehadiran
                    </h1>
                  </div>
                  {pendingScan.code && pendingScan.code !== 'TAMU' && (
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-gold text-emerald-deep shrink-0">
                      ID: {pendingScan.code}
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-cream/80 mb-1.5">
                      <User className="w-3.5 h-3.5 text-gold" />
                      Nama Lengkap Tamu
                    </label>
                    <input
                      type="text"
                      value={pendingScan.name}
                      onChange={(e) =>
                        setPendingScan((prev) => (prev ? { ...prev, name: e.target.value } : prev))
                      }
                      required
                      className="w-full rounded-xl bg-cream/[0.08] border border-gold/35 px-4 py-3 font-display text-lg font-semibold text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-cream/80 mb-1.5">
                      <Building2 className="w-3.5 h-3.5 text-gold" />
                      Organisasi / Nama Bisnis <span className="text-gold">*</span>
                    </label>
                    <input
                      ref={pendingOrgInputRef}
                      type="text"
                      value={pendingScan.org}
                      onChange={(e) =>
                        setPendingScan((prev) => (prev ? { ...prev, org: e.target.value } : prev))
                      }
                      placeholder="Masukkan nama usaha, komunitas, atau instansi..."
                      required
                      className="w-full rounded-xl bg-cream/[0.08] border border-gold/35 px-4 py-3 font-body text-sm sm:text-base text-cream placeholder:text-cream/45 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-cream/80 mb-1.5">
                      <Phone className="w-3.5 h-3.5 text-gold" />
                      No. WhatsApp <span className="text-gold">*</span>
                    </label>
                    <input
                      ref={pendingWaInputRef}
                      type="tel"
                      value={pendingScan.wa}
                      onChange={(e) =>
                        setPendingScan((prev) => (prev ? { ...prev, wa: e.target.value } : prev))
                      }
                      placeholder="Contoh: 081234567890"
                      required
                      className="w-full rounded-xl bg-cream/[0.08] border border-gold/35 px-4 py-3 font-body text-sm sm:text-base text-cream placeholder:text-cream/45 focus:outline-none focus:border-gold"
                    />
                  </div>

                  {pendingError && (
                    <p className="font-body text-xs text-red-300 bg-red-500/15 border border-red-400/30 rounded-lg px-3.5 py-2">
                      {pendingError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-sm font-bold uppercase tracking-wider px-6 py-3.5 hover:bg-gold/90 transition-colors cursor-pointer shadow-lg"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Konfirmasi &amp; Catat Kehadiran
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingScan(null)
                        setPendingError('')
                        window.setTimeout(() => scanInputRef.current?.focus(), 30)
                      }}
                      className="rounded-xl border border-cream/25 px-5 py-3.5 font-body text-xs font-semibold uppercase tracking-wider text-cream/80 hover:bg-cream/10 transition-colors cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              </motion.form>
            ) : !scanResult ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-dashed border-gold/35 bg-[#081a33]/80 backdrop-blur-xl px-6 sm:px-12 py-12 sm:py-16 text-center shadow-2xl"
              >
                {/* Animated QR Scan Reticle */}
                <div className="relative w-28 h-28 mx-auto mb-7 flex items-center justify-center">
                  {/* Gold Corner Brackets */}
                  <span className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-gold rounded-tl-xl" />
                  <span className="absolute top-0 right-0 w-7 h-7 border-t-[3px] border-r-[3px] border-gold rounded-tr-xl" />
                  <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[3px] border-l-[3px] border-gold rounded-bl-xl" />
                  <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-gold rounded-br-xl" />

                  <QrCode className="w-14 h-14 text-cream/55" />

                  {/* Animated Gold Laser Scan Beam */}
                  <motion.div
                    animate={{ y: [-36, 36, -36] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute left-3 right-3 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_12px_rgba(221,176,66,0.9)]"
                  />
                </div>

                <p className="font-body text-xs uppercase tracking-[0.26em] text-gold font-semibold mb-2">
                  {DEFAULT_INVITATION.title}
                </p>

                <h1 className="font-display text-2xl sm:text-4xl font-bold text-cream tracking-tight mb-3">
                  SIAP SCAN QR KARTU KEHADIRAN
                </h1>

                <p className="font-body text-sm sm:text-base text-cream/75 max-w-md mx-auto leading-relaxed mb-8">
                  Silakan arahkan QR Code pada Kartu Kehadiran Anda ke scanner kasir USB. Data
                  kehadiran akan tercatat secara otomatis.
                </p>

                <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-xl bg-cream/[0.06] border border-gold/25 px-4 py-2.5 text-xs font-body text-cream/85">
                  <span className="font-semibold text-gold">{DEFAULT_INVITATION.venue}</span>
                  <span className="text-gold/50">·</span>
                  <span>{DEFAULT_INVITATION.dateDisplay}</span>
                  <span className="text-gold/50">·</span>
                  <span>{DEFAULT_INVITATION.timeDisplay}</span>
                </div>
              </motion.div>
            ) : scanResult.kind === 'checked-in' ? (
              <motion.div
                key={`success-${scanResult.name}-${scanResult.timeDisplay}`}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-3xl border-2 border-gold/70 bg-gradient-to-b from-[#0d2749]/95 to-[#07162b]/95 backdrop-blur-xl px-6 sm:px-12 py-12 sm:py-14 text-center shadow-[0_24px_80px_rgba(221,176,66,0.22)]"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="w-20 h-20 rounded-full bg-gold/20 border-2 border-gold text-gold flex items-center justify-center mx-auto mb-5"
                >
                  <CheckCircle2 className="w-11 h-11" />
                </motion.div>

                <p className="font-body text-xs uppercase tracking-[0.28em] text-gold font-bold mb-2">
                  Ahlan wa Sahlan · Selamat Datang
                </p>

                <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-5">
                  Kehadiran Anda Telah Tercatat
                </h1>

                <div className="rounded-2xl bg-cream/[0.08] border border-gold/40 px-6 py-5 max-w-lg mx-auto mb-6">
                  {scanResult.code && scanResult.code !== 'TAMU' && (
                    <span className="inline-block font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-gold text-emerald-deep mb-2">
                      ID: {scanResult.code}
                    </span>
                  )}
                  <p className="font-display text-2xl sm:text-4xl font-bold text-cream leading-tight">
                    {scanResult.name}
                  </p>
                  {scanResult.org && (
                    <p className="font-body text-sm sm:text-base font-semibold text-gold mt-1.5">
                      {scanResult.org}
                    </p>
                  )}
                  {scanResult.wa && (
                    <p className="font-body text-xs sm:text-sm text-cream/75 mt-1">
                      WA: {scanResult.wa}
                    </p>
                  )}
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-4 py-1.5 font-body text-xs text-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>
                    Tercatat Hadir pukul {scanResult.timeDisplay} WIB · Tersimpan ke Spreadsheet
                  </span>
                </div>

                {/* Progress bar showing auto return to Idle */}
                <motion.div
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: 4.5, ease: 'linear' }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gold origin-left"
                />
              </motion.div>
            ) : (
              <motion.div
                key={`dup-${scanResult.name}-${scanResult.timeDisplay}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative overflow-hidden rounded-3xl border-2 border-amber-400/60 bg-[#0d223f]/95 backdrop-blur-xl px-6 sm:px-12 py-12 text-center shadow-2xl"
              >
                <div className="w-16 h-16 rounded-full bg-amber-400/15 border border-amber-400/50 text-amber-300 flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-9 h-9" />
                </div>

                <p className="font-body text-xs uppercase tracking-[0.25em] text-amber-300 font-bold mb-2">
                  Sudah Tercatat Hadir Sebelumnya
                </p>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-3">
                  {scanResult.name}
                </h2>
                {scanResult.org && (
                  <p className="font-body text-sm font-semibold text-gold mb-4">{scanResult.org}</p>
                )}

                <p className="font-body text-sm text-cream/80 max-w-md mx-auto">
                  Kehadiran Bapak/Ibu sudah tercatat pada pukul{' '}
                  <strong className="text-gold">{scanResult.originalTime} WIB</strong>. Silakan
                  langsung menuju ruangan acara.
                </p>

                <motion.div
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: 4.5, ease: 'linear' }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-amber-400 origin-left"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Footer Note */}
      <footer className="relative z-10 px-6 pb-5 text-center">
        <p className="font-body text-[11px] text-cream/45 tracking-wider uppercase">
          Shafiyah Preneur · Road to REVIVE · Sekar Kedhaton Yogyakarta
        </p>
      </footer>

      {/* Panitia Drawer Modal (Manual Check-In, Scan Logs, Apps Script Endpoint) */}
      {panelOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-end"
        >
          <div className="w-full max-w-md h-full bg-cream text-emerald-deep p-6 overflow-y-auto shadow-2xl flex flex-col gap-6 select-text">
            <div className="flex items-center justify-between border-b border-emerald-deep/15 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-emerald-deep">
                  Panel Panitia &amp; Rekap Hadir
                </h2>
                <p className="font-body text-xs text-emerald-deep/65">
                  Input manual, log scan, dan pengaturan Google Sheets.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="w-9 h-9 rounded-lg bg-emerald-deep/10 hover:bg-emerald-deep/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Manual Check-In (if guest forgot QR) */}
            <form
              onSubmit={handleManualSubmit}
              className="rounded-2xl bg-white border border-emerald-deep/15 p-4 space-y-3"
            >
              <div className="flex items-center gap-2 font-display text-sm font-bold text-emerald-deep">
                <UserPlus className="w-4 h-4 text-gold" />
                Check-In Manual (Tanpa QR)
              </div>
              <input
                type="text"
                value={manualName}
                onChange={(e) => setManualName(e.target.value)}
                placeholder="Nama Tamu (wajib, misal: Bpk. Ahmad)"
                required
                className="w-full rounded-lg border border-emerald-deep/20 px-3 py-2 text-sm font-body"
              />
              <input
                type="text"
                value={manualOrg}
                onChange={(e) => setManualOrg(e.target.value)}
                placeholder="Organisasi / Nama Bisnis (wajib)"
                required
                className="w-full rounded-lg border border-emerald-deep/20 px-3 py-2 text-sm font-body"
              />
              <input
                type="tel"
                value={manualWa}
                onChange={(e) => setManualWa(e.target.value)}
                placeholder="No. WhatsApp (wajib, misal: 081234567890)"
                required
                className="w-full rounded-lg border border-emerald-deep/20 px-3 py-2 text-sm font-body"
              />
              {manualError && (
                <p className="font-body text-xs text-red-600">{manualError}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold uppercase tracking-wider py-2.5 hover:bg-emerald-dark transition-colors cursor-pointer"
              >
                Catat Hadir ke Spreadsheet
              </button>
            </form>

            {/* Quick Test Simulator */}
            <div className="rounded-2xl bg-white border border-emerald-deep/15 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-emerald-deep">
                  <Keyboard className="w-4 h-4 text-gold" />
                  Simulasi Scan Tes
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPanelOpen(false)
                    handleBarcodeScanned('RV|RV001|Bpk. Ryan Firmansyah|', true)
                  }}
                  className="text-xs font-body font-semibold text-gold hover:underline cursor-pointer"
                >
                  Tes Scan Contoh
                </button>
              </div>
              <label className="flex items-center gap-2.5 text-xs font-body text-emerald-deep/80 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={preventDuplicate}
                  onChange={(e) => setPreventDuplicate(e.target.checked)}
                  className="accent-emerald-deep w-4 h-4"
                />
                <span>Cegah input ganda jika QR yang sama discan 2x</span>
              </label>
            </div>

            {/* Apps Script Endpoint Setting */}
            <div className="rounded-2xl bg-white border border-emerald-deep/15 p-4 space-y-2">
              <label className="block font-display text-sm font-bold text-emerald-deep">
                URL Web App Google Apps Script
              </label>
              <input
                type="url"
                value={endpoint}
                onChange={(e) => {
                  setEndpoint(e.target.value)
                  try {
                    window.localStorage.setItem(ENDPOINT_STORAGE_KEY, e.target.value)
                  } catch {
                    // ignore
                  }
                }}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="w-full rounded-lg border border-emerald-deep/20 px-3 py-2 text-xs font-mono"
              />
              <p className="font-body text-[11px] text-emerald-deep/60">
                Otomatis terisi link Spreadsheet yang sama seperti kemarin. Bisa diganti kapan saja
                jika mau dipindah ke file Sheet baru.
              </p>
            </div>

            {/* Attendance Logs */}
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="font-display text-base font-bold text-emerald-deep">
                  Riwayat Check-In ({logs.length})
                </h3>
                <div className="flex items-center gap-2">
                  {logs.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={downloadLogsCsv}
                        className="inline-flex items-center gap-1 rounded-lg bg-gold text-emerald-deep px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        CSV
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Bersihkan riwayat tampilan lokal ini? (Data di Google Sheets tetap aman)')) {
                            setLogs([])
                          }
                        }}
                        title="Reset tampilan lokal"
                        className="p-1.5 rounded-lg text-emerald-deep/50 hover:text-red-600 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {logs.length === 0 ? (
                  <p className="font-body text-xs text-emerald-deep/55 py-6 text-center bg-white/60 rounded-xl border border-emerald-deep/10">
                    Belum ada tamu yang discan di perangkat ini.
                  </p>
                ) : (
                  logs.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white border border-emerald-deep/10 px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="font-body text-xs font-bold text-emerald-deep truncate">
                          {item.name}
                        </p>
                        <p className="font-body text-[11px] text-emerald-deep/65 truncate">
                          {item.code} {item.org ? `· ${item.org}` : ''}{' '}
                          {item.wa ? `· ${item.wa}` : ''}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded shrink-0">
                        {item.timeDisplay}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
