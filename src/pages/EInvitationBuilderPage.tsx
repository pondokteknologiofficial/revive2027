import JSZip from 'jszip'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Link2,
  Loader2,
  MessageCircle,
  Plus,
  QrCode,
  ScanLine,
  Send,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react'
import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  DEFAULT_INVITATION,
  encodeHiddenPhone,
  encodeInvitationPayload,
  type InvitationConfig,
} from '../data/invitations'
import {
  renderAttendanceCardBlob,
  renderAttendanceCardDataUrl,
  type AttendanceGuest,
} from '../utils/attendanceCard'

interface GuestRow {
  id: string
  name: string
  org: string
  wa: string
}

function normalizeWaNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  if (digits.startsWith('8')) return `62${digits}`
  return digits
}

function AttendanceCardPreview({
  guest,
  invitation,
}: {
  guest: AttendanceGuest
  invitation: InvitationConfig
}) {
  const [dataUrl, setDataUrl] = useState<string>('')

  useEffect(() => {
    let active = true
    void renderAttendanceCardDataUrl(guest, invitation)
      .then((url) => {
        if (active) setDataUrl(url)
      })
      .catch(() => {
        // ignore render error
      })
    return () => {
      active = false
    }
  }, [guest, invitation])

  if (!dataUrl) {
    return (
      <div className="aspect-[3/4] w-full rounded-xl bg-emerald-deep flex flex-col items-center justify-center text-gold/80 gap-2 border border-gold/25">
        <Loader2 className="w-6 h-6 animate-spin" />
        <span className="font-body text-xs">Membuat Kartu...</span>
      </div>
    )
  }

  return (
    <img
      src={dataUrl}
      alt={`Kartu Kehadiran ${guest.name}`}
      className="w-full aspect-[3/4] object-cover rounded-xl border border-gold/30 shadow-md"
    />
  )
}

function toSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function EInvitationBuilderPage() {
  const [builderMode, setBuilderMode] = useState<'cards' | 'links'>('links')
  const [useCustomEvent, setUseCustomEvent] = useState(false)
  const [config, setConfig] = useState<InvitationConfig>({ ...DEFAULT_INVITATION })
  const [activitiesText, setActivitiesText] = useState(DEFAULT_INVITATION.activities.join(', '))
  const [codePrefix, setCodePrefix] = useState('RV')
  const [zippingProgress, setZippingProgress] = useState<string | null>(null)

  const [singleName, setSingleName] = useState('')
  const [singleOrg, setSingleOrg] = useState('')
  const [singleWa, setSingleWa] = useState('')
  const [bulkInput, setBulkInput] = useState(
    'Bpk. Ryan Firmansyah | Pondok Teknologi | 081234567890\nIbu Siti Aminah | Divisi Kemitraan | 085712345678',
  )
  const [guests, setGuests] = useState<GuestRow[]>([
    { id: '1', name: 'Bpk. Ryan Firmansyah', org: 'Pondok Teknologi', wa: '081234567890' },
  ])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://shafiyahpreneur.com'

  const encodedCustomData = useMemo(() => {
    if (!useCustomEvent) return ''
    const parsedActivities = activitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    return encodeInvitationPayload({
      ...config,
      activities: parsedActivities,
    })
  }, [useCustomEvent, config, activitiesText])

  const buildGuestUrl = (guest: GuestRow) => {
    const slug = toSlug(guest.name) || 'tamu-undangan'
    const params = new URLSearchParams()

    // Preserve exact capitalization/titles (e.g. "Dr. H. Ahmad, S.E.") in ?to= when needed
    const cleanSlugTitle = slug
      .split('-')
      .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
      .join(' ')
    if (guest.name.trim() !== cleanSlugTitle) {
      params.set('to', guest.name.trim())
    }
    if (guest.org.trim()) {
      params.set('org', guest.org.trim())
    }
    const hiddenPhone = encodeHiddenPhone(guest.wa)
    if (hiddenPhone) {
      params.set('k', hiddenPhone)
    }
    if (useCustomEvent && encodedCustomData) {
      params.set('d', encodedCustomData)
    }

    const qs = params.toString()
    return `${origin}/e-invitation/${slug}${qs ? `?${qs}` : ''}`
  }

  const buildWhatsAppMessage = (guest: GuestRow) => {
    const url = buildGuestUrl(guest)
    const orgLine = guest.org.trim() ? `\n${guest.org.trim()}` : ''
    return `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nKepada Yth.\n*${guest.name.trim()}*${orgLine}\n\nDengan hormat kami mengundang Bapak/Ibu untuk hadir pada acara:\n*${config.eyebrow} — ${config.title}*\n📅 ${config.dateDisplay}\n⏰ ${config.timeDisplay}\n📍 ${config.venue}${config.venueRoom ? ` (${config.venueRoom})` : ''}\n\nPada tautan undangan di bawah ini sudah tersedia *Barcode / QR Kehadiran* yang dapat langsung ditunjukkan di meja among tamu saat acara berlangsung:\n${url}\n\nAtas perhatian dan kehadirannya, kami ucapkan jazakumullahu khairan katsiran.`
  }

  const activeInvitation: InvitationConfig = useMemo(() => {
    if (!useCustomEvent) return DEFAULT_INVITATION
    const parsedActivities = activitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    return { ...config, activities: parsedActivities }
  }, [useCustomEvent, config, activitiesText])

  const attendanceGuests: AttendanceGuest[] = useMemo(() => {
    const cleanPrefix = codePrefix.trim().toUpperCase() || 'RV'
    return guests.map((g, idx) => ({
      id: g.id,
      code: `${cleanPrefix}${String(idx + 1).padStart(3, '0')}`,
      name: g.name,
      org: g.org,
      wa: g.wa,
    }))
  }, [guests, codePrefix])

  const buildCardWhatsAppMessage = (guest: AttendanceGuest) => {
    const orgLine = guest.org.trim() ? `\n${guest.org.trim()}` : ''
    return `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nTerima kasih atas konfirmasi kehadirannya, Bapak/Ibu *${guest.name.trim()}*${orgLine}.\n\nTerlampir *Kartu Tanda Kehadiran (QR Code · ID: ${guest.code})* untuk acara:\n*${activeInvitation.eyebrow} — ${activeInvitation.title}*\n📅 ${activeInvitation.dateDisplay}\n⏰ ${activeInvitation.timeDisplay}\n📍 ${activeInvitation.venue}\n\nMohon tunjukkan QR Code pada kartu tersebut di *Meja Among Tamu* saat tiba di lokasi untuk scan kehadiran.\n\nJazakumullahu khairan katsiran.`
  }

  const downloadSingleCardPng = async (guest: AttendanceGuest) => {
    const blob = await renderAttendanceCardBlob(guest, activeInvitation)
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Kartu-Hadir-${guest.code}-${toSlug(guest.name) || 'tamu'}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAllCardsZip = async () => {
    if (!attendanceGuests.length || zippingProgress) return
    const zip = new JSZip()
    try {
      for (let i = 0; i < attendanceGuests.length; i++) {
        const guest = attendanceGuests[i]
        setZippingProgress(`Membuat kartu ${i + 1} / ${attendanceGuests.length}...`)
        const blob = await renderAttendanceCardBlob(guest, activeInvitation)
        zip.file(`Kartu-Hadir-${guest.code}-${toSlug(guest.name) || 'tamu'}.png`, blob)
      }
      setZippingProgress('Mengompres ZIP...')
      const zipBlob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(zipBlob)
      const a = document.createElement('a')
      a.href = url
      a.download = `kartu-kehadiran-revive-${attendanceGuests.length}-tamu.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } finally {
      setZippingProgress(null)
    }
  }

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000)
  }

  const addSingleGuest = () => {
    if (!singleName.trim()) return
    setGuests((prev) => [
      {
        id: String(Date.now()),
        name: singleName.trim(),
        org: singleOrg.trim(),
        wa: singleWa.trim(),
      },
      ...prev,
    ])
    setSingleName('')
    setSingleOrg('')
    setSingleWa('')
  }

  const parseBulkLines = (rawText: string): GuestRow[] => {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
    if (!lines.length) return []

    const looksLikePhone = (val: string) => /^(\+?62|0?8)[\d\s-]{6,}$/.test(val.trim())

    return lines.map((line, i) => {
      let namePart = line
      let orgPart = ''
      let waPart = ''
      let parts: string[] = []
      if (line.includes('\t')) {
        parts = line.split('\t')
      } else if (line.includes('|')) {
        parts = line.split('|')
      } else if (line.includes(';')) {
        parts = line.split(';')
      } else if (line.includes(',')) {
        const commaParts = line.split(',')
        if (commaParts.length === 2 || commaParts.length === 3) {
          parts = commaParts
        }
      }

      if (parts.length > 0) {
        namePart = (parts[0] || '').trim()
        const second = (parts[1] || '').trim()
        const third = (parts[2] || '').trim()
        if (parts.length >= 3) {
          orgPart = second
          waPart = third
        } else if (looksLikePhone(second)) {
          waPart = second
        } else {
          orgPart = second
        }
      }

      return {
        id: `${Date.now()}-${i}`,
        name: namePart || 'Tamu Undangan',
        org: orgPart,
        wa: waPart,
      }
    })
  }

  const importBulkGuests = () => {
    const parsed = parseBulkLines(bulkInput)
    if (!parsed.length) return
    setGuests(parsed)
  }

  const handleFileImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    setBulkInput(text)
    const parsed = parseBulkLines(text)
    if (parsed.length) setGuests(parsed)
    e.target.value = ''
  }

  const copyAllForSpreadsheet = () => {
    const rows = guests
      .map((g) => `${g.name}\t${g.org}\t${g.wa}\t${buildGuestUrl(g)}`)
      .join('\n')
    void handleCopy('all-links', rows)
  }

  const downloadCsv = () => {
    const esc = (val: string) => `"${val.replace(/"/g, '""')}"`
    const header = [
      'Nama Tamu',
      'Organisasi/Divisi',
      'No. WhatsApp',
      'Link Undangan (+ QR Pass)',
      'Pesan WhatsApp',
    ]
      .map(esc)
      .join(',')
    const rows = guests.map((g) =>
      [g.name, g.org, g.wa, buildGuestUrl(g), buildWhatsAppMessage(g)].map(esc).join(','),
    )
    const csvContent = `\uFEFF${[header, ...rows].join('\r\n')}`
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'daftar-undangan-shafiyah-preneur.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-cream text-emerald-deep py-10 px-5">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="mb-4 flex justify-center">
            <img
              src="/images/logo-shafiyah-preneur-gold.png"
              alt="Shafiyah Preneur"
              className="h-11 w-auto object-contain"
            />
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-deep/10 text-emerald-deep px-4 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="font-body text-xs font-semibold uppercase tracking-wider">
              Private Admin Tool (Tidak Tampil di Web Utama)
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-emerald-deep mb-2">
            E-Invitation &amp; Kartu Kehadiran Builder
          </h1>
          <p className="font-body text-sm text-emerald-deep/70 max-w-xl mx-auto mb-6">
            Kelola link e-invitation personal atau buat Kartu Tanda Kehadiran ber-QR Code eksklusif
            untuk di-scan dengan scanner kasir 2D di meja among tamu.
          </p>

          {/* Mode Tabs + Scanner Station Link */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setBuilderMode('links')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-body text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                builderMode === 'links'
                  ? 'bg-emerald-deep text-cream shadow-md border border-gold/50'
                  : 'bg-white/80 text-emerald-deep border border-emerald-deep/15 hover:bg-white'
              }`}
            >
              <Link2 className="w-4 h-4 text-gold" />
              Link E-Invitation (+ QR Kehadiran)
            </button>
            <button
              type="button"
              onClick={() => setBuilderMode('cards')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-body text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                builderMode === 'cards'
                  ? 'bg-emerald-deep text-cream shadow-md border border-gold/50'
                  : 'bg-white/80 text-emerald-deep border border-emerald-deep/15 hover:bg-white'
              }`}
            >
              <QrCode className="w-4 h-4 text-gold" />
              Kartu PNG Terpisah (Opsional)
            </button>
            <Link
              to="/e-invitation/scanner"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-body text-xs sm:text-sm font-semibold bg-gold text-emerald-deep hover:bg-gold/90 transition-colors shadow-sm"
            >
              <ScanLine className="w-4 h-4" />
              Buka Halaman Scanner Among Tamu
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Step 1: Event Mode & Details */}
        <div className="bg-white/75 border border-emerald-deep/15 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-xl font-bold text-emerald-deep">
                1. Pengaturan Acara
              </h2>
              <p className="font-body text-xs text-emerald-deep/65">
                Pilih preset default (link pendek) atau ubah detail untuk acara baru.
              </p>
            </div>
            <label className="inline-flex items-center gap-2.5 cursor-pointer bg-emerald-deep/5 border border-emerald-deep/15 px-4 py-2 rounded-xl">
              <input
                type="checkbox"
                checked={useCustomEvent}
                onChange={(e) => setUseCustomEvent(e.target.checked)}
                className="accent-emerald-deep w-4 h-4"
              />
              <span className="font-body text-xs sm:text-sm font-semibold text-emerald-deep">
                Ubah Detail Acara (Mode Template Custom)
              </span>
            </label>
          </div>

          {!useCustomEvent ? (
            <div className="rounded-xl bg-emerald-deep/[0.04] border border-emerald-deep/10 p-4 text-sm font-body space-y-1">
              <p className="font-semibold text-emerald-deep">
                Preset Aktif: {DEFAULT_INVITATION.eyebrow} — {DEFAULT_INVITATION.title}
              </p>
              <p className="text-emerald-deep/75">
                {DEFAULT_INVITATION.dateDisplay} · {DEFAULT_INVITATION.timeDisplay} ·{' '}
                {DEFAULT_INVITATION.venue} ({DEFAULT_INVITATION.venueRoom})
              </p>
              <p className="text-xs text-gold font-semibold pt-1">
                Menghasilkan URL pendek: {origin}/e-invitation/nama-tamu
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4 font-body text-sm">
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Label / Eyebrow
                </label>
                <input
                  type="text"
                  value={config.eyebrow}
                  onChange={(e) => setConfig({ ...config, eyebrow: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Judul Undangan
                </label>
                <input
                  type="text"
                  value={config.title}
                  onChange={(e) => setConfig({ ...config, title: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Subjudul Acara
                </label>
                <input
                  type="text"
                  value={config.subtitle}
                  onChange={(e) => setConfig({ ...config, subtitle: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Hari &amp; Tanggal (Teks)
                </label>
                <input
                  type="text"
                  value={config.dateDisplay}
                  onChange={(e) => setConfig({ ...config, dateDisplay: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Waktu (Teks)
                </label>
                <input
                  type="text"
                  value={config.timeDisplay}
                  onChange={(e) => setConfig({ ...config, timeDisplay: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Waktu Countdown (Format ISO)
                </label>
                <input
                  type="text"
                  value={config.dateISO}
                  onChange={(e) => setConfig({ ...config, dateISO: e.target.value })}
                  placeholder="2026-12-11T15:00:00+07:00"
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Tempat / Venue
                </label>
                <input
                  type="text"
                  value={config.venue}
                  onChange={(e) => setConfig({ ...config, venue: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Ruangan (Opsional)
                </label>
                <input
                  type="text"
                  value={config.venueRoom}
                  onChange={(e) => setConfig({ ...config, venueRoom: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Alamat Lengkap
                </label>
                <input
                  type="text"
                  value={config.address}
                  onChange={(e) => setConfig({ ...config, address: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Query Peta Google Maps
                </label>
                <input
                  type="text"
                  value={config.mapsQuery}
                  onChange={(e) => setConfig({ ...config, mapsQuery: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Link Langsung Google Maps
                </label>
                <input
                  type="text"
                  value={config.mapsLink}
                  onChange={(e) => setConfig({ ...config, mapsLink: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Activities (pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={activitiesText}
                  onChange={(e) => setActivitiesText(e.target.value)}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Link Google Apps Script (RSVP Spreadsheet — Opsional)
                </label>
                <input
                  type="text"
                  value={config.rsvpEndpoint || ''}
                  onChange={(e) => setConfig({ ...config, rsvpEndpoint: e.target.value })}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-mono text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Nomor WA Panitia (Opsional, contoh: 6281234567890)
                </label>
                <input
                  type="text"
                  value={config.rsvpWhatsapp || ''}
                  onChange={(e) => setConfig({ ...config, rsvpWhatsapp: e.target.value })}
                  placeholder="Kosongkan jika tidak perlu tombol WA panitia"
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Teks Opening
                </label>
                <textarea
                  rows={3}
                  value={config.openingText}
                  onChange={(e) => setConfig({ ...config, openingText: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-emerald-deep/75 mb-1">
                  Teks Ucapan Terima Kasih (Thanks)
                </label>
                <textarea
                  rows={3}
                  value={config.thanksText}
                  onChange={(e) => setConfig({ ...config, thanksText: e.target.value })}
                  className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* Step 2: Guest Input */}
        <div className="bg-white/75 border border-emerald-deep/15 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">
          <h2 className="font-display text-xl font-bold text-emerald-deep mb-1">
            2. Tambah Nama Tamu, Organisasi &amp; No. WhatsApp
          </h2>
          <p className="font-body text-xs text-emerald-deep/65 mb-4">
            Nomor WA otomatis <strong>disembunyikan</strong> di halaman undangan, namun tetap tersimpan
            aman di dalam QR Code untuk scanner among tamu. Bila Organisasi atau No. WA dikosongkan,
            petugas scanner akan diminta melengkapinya secara manual di lokasi.
          </p>

          <div className="grid sm:grid-cols-12 gap-3 mb-6">
            <input
              type="text"
              value={singleName}
              onChange={(e) => setSingleName(e.target.value)}
              placeholder="Nama Tamu (cth: Bpk. Ryan Firmansyah)"
              className="sm:col-span-4 rounded-lg border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body"
            />
            <input
              type="text"
              value={singleOrg}
              onChange={(e) => setSingleOrg(e.target.value)}
              placeholder="Organisasi / Bisnis (Opsional)"
              className="sm:col-span-3 rounded-lg border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body"
            />
            <input
              type="tel"
              value={singleWa}
              onChange={(e) => setSingleWa(e.target.value)}
              placeholder="No. WA (Opsional, cth: 0812...)"
              className="sm:col-span-3 rounded-lg border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body"
            />
            <button
              type="button"
              onClick={addSingleGuest}
              className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold uppercase tracking-wider px-4 py-2.5 hover:bg-emerald-dark transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-gold" />
              Tambah
            </button>
          </div>

          <div className="pt-5 border-t border-emerald-deep/10">
            <label className="block font-body text-xs font-semibold text-emerald-deep/75 mb-2">
              Import Massal 100+ Tamu Sekaligus (langsung Copy-Paste 3 kolom dari Excel / Google
              Sheets, atau pisahkan dengan <code className="px-1 py-0.5 rounded bg-emerald-deep/10">|</code>{' '}
              atau <code className="px-1 py-0.5 rounded bg-emerald-deep/10">;</code>):
            </label>
            <textarea
              rows={4}
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder={'Bpk. Ryan Firmansyah | Pondok Teknologi | 081234567890\nIbu Siti Aminah | Divisi Kemitraan | 085712345678'}
              className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body mb-3"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={importBulkGuests}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold uppercase tracking-wider px-5 py-2.5 hover:bg-emerald-dark transition-colors cursor-pointer"
              >
                Generate Otomatis dari Teks
              </button>
              <label className="inline-flex items-center gap-2 rounded-lg border border-emerald-deep/25 text-emerald-deep font-body text-xs font-semibold uppercase tracking-wider px-4 py-2.5 hover:bg-emerald-deep/5 transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-gold" />
                Upload File .CSV / .TXT
                <input
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileImport}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Step 3: Generated Output (Kartu Kehadiran QR or Link E-Invitation) */}
        {builderMode === 'cards' ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-emerald-deep">
                  3. Kartu Tanda Kehadiran QR ({attendanceGuests.length} Tamu)
                </h2>
                <p className="font-body text-xs text-emerald-deep/65">
                  Download kartu PNG lalu kirim ke WhatsApp tamu untuk di-scan di meja among tamu.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex items-center gap-2 rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 font-body text-xs font-semibold text-emerald-deep">
                  <span>Prefix Kode:</span>
                  <input
                    type="text"
                    value={codePrefix}
                    maxLength={6}
                    onChange={(e) => setCodePrefix(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))}
                    className="w-14 font-mono uppercase bg-emerald-deep/5 rounded px-1.5 py-0.5 text-center border border-emerald-deep/15"
                  />
                </label>
                {attendanceGuests.length > 0 && (
                  <button
                    type="button"
                    disabled={Boolean(zippingProgress)}
                    onClick={downloadAllCardsZip}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-deep text-cream px-4 py-2.5 font-body text-xs font-semibold hover:bg-emerald-dark disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
                  >
                    {zippingProgress ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 text-gold animate-spin" />
                        {zippingProgress}
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-gold" />
                        Download Semua Kartu (.ZIP)
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {attendanceGuests.map((guest) => {
                const waCardMsg = buildCardWhatsAppMessage(guest)
                return (
                  <div
                    key={guest.id}
                    className="bg-white/85 border border-emerald-deep/15 rounded-2xl p-4 shadow-sm flex flex-col"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="min-w-0">
                        <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-deep/10 text-emerald-deep mb-1">
                          {guest.code}
                        </span>
                        <p className="font-display text-base font-bold text-emerald-deep truncate">
                          {guest.name}
                        </p>
                        {guest.org && (
                          <p className="font-body text-xs text-gold font-semibold truncate">
                            {guest.org}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setGuests((prev) => prev.filter((g) => g.id !== guest.id))}
                        aria-label="Hapus"
                        className="text-emerald-deep/45 hover:text-red-600 transition-colors p-1 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <AttendanceCardPreview guest={guest} invitation={activeInvitation} />

                    <div className="mt-3.5 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => downloadSingleCardPng(guest)}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold px-3.5 py-2.5 hover:bg-emerald-dark transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-gold" />
                        Download PNG Kartu
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(`wa-card-${guest.id}`, waCardMsg)}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold text-emerald-deep font-body text-xs font-semibold px-3.5 py-2 hover:bg-gold/90 transition-colors cursor-pointer"
                      >
                        {copiedId === `wa-card-${guest.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Pesan WA Tersalin!
                          </>
                        ) : (
                          <>
                            <MessageCircle className="w-3.5 h-3.5" />
                            Copy Pesan Pengantar WA
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-emerald-deep">
              3. Hasil Link Undangan ({guests.length} Tamu)
            </h2>
            {guests.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyAllForSpreadsheet}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-deep/20 bg-white px-3.5 py-2 font-body text-xs font-semibold text-emerald-deep hover:bg-emerald-deep/5 transition-colors cursor-pointer"
                >
                  {copiedId === 'all-links' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-gold" />
                      Semua Link Tersalin!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gold" />
                      Copy Semua (Siap Paste Excel)
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={downloadCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gold text-emerald-deep px-3.5 py-2 font-body text-xs font-semibold hover:bg-gold/90 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download CSV (Link + WA)
                </button>
              </div>
            )}
          </div>

          {guests.map((guest) => {
            const url = buildGuestUrl(guest)
            const waText = buildWhatsAppMessage(guest)
            const directWaNum = normalizeWaNumber(guest.wa)
            const waHref = directWaNum
              ? `https://wa.me/${directWaNum}?text=${encodeURIComponent(waText)}`
              : `https://wa.me/?text=${encodeURIComponent(waText)}`
            return (
              <div
                key={guest.id}
                className="bg-white/85 border border-emerald-deep/15 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="font-display text-lg font-bold text-emerald-deep">
                      {guest.name}
                    </p>
                    {guest.org && (
                      <p className="font-body text-xs text-gold font-semibold">{guest.org}</p>
                    )}
                    {guest.wa ? (
                      <p className="font-body text-[11px] text-emerald-deep/65 mt-0.5">
                        WA: <span className="font-mono">{guest.wa}</span>{' '}
                        <span className="text-emerald-deep/45">(tersembunyi di undangan · ada di QR)</span>
                      </p>
                    ) : (
                      <p className="font-body text-[11px] text-amber-700/80 mt-0.5">
                        No. WA kosong — petugas scanner akan melengkapi saat scan
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setGuests((prev) => prev.filter((g) => g.id !== guest.id))}
                    aria-label="Hapus"
                    className="text-emerald-deep/45 hover:text-red-600 transition-colors p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-lg bg-emerald-deep/[0.04] border border-emerald-deep/10 px-3 py-2 font-mono text-xs text-emerald-deep/80 break-all mb-3">
                  {url}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(`link-${guest.id}`, url)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold px-4 py-2 hover:bg-emerald-dark transition-colors cursor-pointer"
                  >
                    {copiedId === `link-${guest.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-gold" />
                        Link Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-gold" />
                        Copy Link
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(`wa-${guest.id}`, waText)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gold text-emerald-deep font-body text-xs font-semibold px-4 py-2 hover:bg-gold/90 transition-colors cursor-pointer"
                  >
                    {copiedId === `wa-${guest.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Pesan WA Tersalin!
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-3.5 h-3.5" />
                        Copy Pesan WhatsApp
                      </>
                    )}
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#153661] text-cream font-body text-xs font-semibold px-4 py-2 hover:bg-[#0e2747] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-gold" />
                    {directWaNum ? 'Kirim Langsung ke WA Tamu' : 'Kirim WA'}
                  </a>

                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-deep/20 text-emerald-deep font-body text-xs font-semibold px-4 py-2 hover:bg-emerald-deep/5 transition-colors"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    Buka Preview
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
        )}
      </div>
    </div>
  )
}
