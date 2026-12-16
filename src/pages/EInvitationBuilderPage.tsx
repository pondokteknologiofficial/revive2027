import JSZip from 'jszip'
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Link2,
  Loader2,
  MessageCircle,
  Plus,
  QrCode,
  RotateCcw,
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
import { formatWhatsappNumberForLink } from '../data/networkingGuests'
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

const BUILDER_WA_CAPTION_KEY = 'revive-builder-wa-caption-v2'
const BUILDER_WA_MODE_KEY = 'revive-builder-wa-mode-v1'

const DEFAULT_GLOBAL_WA_CAPTION = `Assalamu'alaikum Warahmatullahi Wabarakatuh.

Dengan hormat kami mengundang Bapak/Ibu untuk menghadiri:

🚀 *BISNIS BERKAH, REZEKI BERLIMPAH*
_Entrepreneur Gathering #2 — Road to REVIVE #3_

Belajar langsung dari pakar syariat dan praktisi bisnis, perluas jaringan, serta temukan peluang kolaborasi bisnis sesuai syariat Islam.

🎙️ *Narasumber:*
• Ustadz Muhammad Abduh Tuasikal
• Coach Wulan
• Rizki Indriananta — General Manager Suzuki
• Manager Ayam Penyet Surabaya
• Manager Bank Syariah Indonesia (BSI)

*Apa yang Anda dapatkan?*
📚 Business & Sharia Insights
💰 Sharia Financing
🤝 Business Networking & Collaboration
🍽️ Casual Dining

🎁 *Benefit Eksklusif Peserta Gathering!*
Dapatkan cashback tambahan + harga Early Bird untuk tiket REVIVE #3, dengan program Business Matchmaking, 30 Hari Mentoring & 90 Hari Evaluasi Bisnis.

📅 Jumat, 18 Desember 2026
⏰ 15.00–17.30 WIB
📍 Sekar Kedhaton Restaurant, Yogyakarta
🎟️ *GRATIS!*

Silakan buka E-Invitation resmi Bapak/Ibu pada tautan berikut (di dalamnya sudah tersedia Barcode / QR Kehadiran untuk ditunjukkan di meja among tamu):
{link}

_Bertahan. Berbenah. Bertumbuh._
Jazakumullahu khairan katsiran.`

const MALE_NAME_TOKENS = new Set([
  'abduh', 'abdul', 'abdullah', 'achmad', 'adi', 'aditya', 'agus', 'agung', 'ahadian',
  'ahmad', 'akhmad', 'aldi', 'alfa', 'alfian', 'ali', 'alvin', 'amin', 'amir', 'andi',
  'angga', 'anggoro', 'anto', 'anton', 'anwar', 'arief', 'arif', 'arifin', 'arman',
  'arya', 'asep', 'aziz', 'bagas', 'bagus', 'bambang', 'bayu', 'beni', 'benny', 'bima',
  'budi', 'cahyo', 'danang', 'dani', 'dedi', 'dedy', 'deni', 'dimas', 'doni', 'edi',
  'eddy', 'eko', 'fajar', 'fachri', 'fadli', 'fahmi', 'faisal', 'fajar', 'farhan',
  'farid', 'fauzan', 'fauzi', 'ferry', 'fery', 'firman', 'firmansyah', 'galih', 'gilang',
  'habib', 'hadi', 'hafiz', 'hafizh', 'hakim', 'hamzah', 'hanafi', 'hanif', 'hari',
  'haris', 'hary', 'haryogya', 'hasan', 'hendra', 'hendri', 'hendro', 'heru', 'hidayat',
  'husain', 'husin', 'ibrahim', 'ichsan', 'ikhsan', 'ilham', 'imam', 'imron', 'indra',
  'indriananta', 'iqbal', 'irfan', 'irwan', 'iskandar', 'ismail', 'ivan', 'joko', 'joni',
  'kamal', 'khalid', 'kurniawan', 'lugas', 'lukman', 'luqman', 'lutfi', 'luthfi',
  'malik', 'mansur', 'maulana', 'miftah', 'miftahul', 'mohamad', 'mohammad', 'muchammad',
  'muhammad', 'mukhlis', 'mulyono', 'munir', 'musa', 'mustofa', 'nafis', 'naufal',
  'nugroho', 'nurdin', 'pandu', 'prabowo', 'pratama', 'prayoga', 'putra', 'rachmat',
  'rahmad', 'rahmat', 'rama', 'ramadhan', 'randi', 'rendi', 'rendra', 'rehan', 'reza',
  'rian', 'ridho', 'ridwan', 'rifai', 'rifqi', 'riki', 'riko', 'rio', 'riski', 'rizal',
  'rizki', 'rizky', 'rofiq', 'rohman', 'roni', 'roy', 'rudi', 'rudy', 'rusdi', 'ryan',
  'saiful', 'salim', 'samsul', 'sandi', 'santoso', 'satria', 'setiawan', 'sholeh',
  'sidiq', 'sigit', 'slamet', 'subhan', 'sugeng', 'suharto', 'sukardi', 'sulaiman',
  'sumarno', 'supriadi', 'surya', 'sutrisno', 'syafiq', 'syahrul', 'syaiful', 'syarif',
  'syukron', 'taufik', 'taufiq', 'teguh', 'toni', 'umar', 'usman', 'wahyu', 'waluyo',
  'wawan', 'wibowo', 'widodo', 'wildan', 'wisnu', 'yanto', 'yayan', 'yoga', 'yogi',
  'yohan', 'yusuf', 'yusron', 'zaenal', 'zainal', 'zaki', 'zaky', 'zul', 'zulkarnain',
])

const FEMALE_NAME_TOKENS = new Set([
  'aisha', 'aisyah', 'aminah', 'ana', 'anggi', 'anggun', 'anida', 'anis', 'anisa',
  'annisa', 'aprilia', 'ariani', 'arini', 'astuti', 'atika', 'aulia', 'ayu',
  'ayuningtyas', 'bella', 'bunga', 'citra', 'desi', 'dessy', 'dewi', 'diah', 'dian',
  'diana', 'dina', 'dinda', 'dini', 'elly', 'elsa', 'ely', 'endah', 'erni', 'eva',
  'fadhilah', 'fadilah', 'fajarini', 'fajarrini', 'farah', 'farhanah', 'farida',
  'fatimah', 'febri', 'febrianti', 'fira', 'fitri', 'fitria', 'fitriani', 'gita',
  'hana', 'hani', 'hanifah', 'hanny', 'hartati', 'hasanah', 'helen', 'heni', 'hesti',
  'hilda', 'ica', 'ida', 'ika', 'ike', 'indah', 'indri', 'intan', 'ira', 'irma',
  'isnaini', 'ita', 'jana', 'jannah', 'karina', 'kartika', 'khadijah', 'khansa',
  'khofifah', 'laila', 'laili', 'laras', 'latifah', 'leni', 'leny', 'lia', 'liana',
  'lilis', 'lina', 'linda', 'lisa', 'listiani', 'lusiana', 'maimunah', 'marina',
  'marwah', 'maryam', 'mawar', 'maya', 'mega', 'mei', 'melati', 'meli', 'mery', 'mia',
  'mina', 'mira', 'mona', 'muflihah', 'mutia', 'mutiara', 'nabila', 'nada', 'nadia',
  'nadya', 'nafila', 'naila', 'nana', 'nanda', 'neneng', 'neni', 'nia', 'niken', 'nila',
  'nina', 'ningrum', 'nining', 'nisa', 'nita', 'nofi', 'nooryanti', 'nova', 'novelanda',
  'novi', 'novia', 'novita', 'nurul', 'oktavia', 'oldyana', 'olivia', 'pariyantini',
  'pipit', 'puji', 'puspita', 'putri', 'qonita', 'rahma', 'rahmawati', 'rani', 'ratih',
  'ratna', 'rejeki', 'reni', 'reny', 'reti', 'retno', 'ria', 'riana', 'rika', 'rina',
  'rini', 'riri', 'risma', 'rismi', 'rita', 'rosita', 'rossa', 'ruqayyah', 'safira',
  'safitri', 'salma', 'salsabila', 'santi', 'sari', 'sarwi', 'sekar', 'selvi', 'septi',
  'septiana', 'shafiyah', 'shinta', 'silvi', 'silvia', 'sinta', 'sisil', 'siska', 'siti',
  'sri', 'srimulat', 'srri', 'suci', 'sulastri', 'sumara', 'sumiati', 'susanti', 'susi',
  'syafa', 'syarifah', 'tanti', 'tari', 'tati', 'tia', 'tiara', 'tika', 'tina', 'tini',
  'titik', 'titin', 'ulfa', 'ulfah', 'umi', 'ummi', 'utami', 'vera', 'veronica', 'vivi',
  'wahyuni', 'wati', 'widya', 'wikan', 'wina', 'winda', 'windi', 'wiwiek', 'wiwin',
  'wulan', 'wulandaru', 'yani', 'yanti', 'yasmin', 'yeni', 'yessi', 'yulia', 'yuliana',
  'yulianti', 'yuni', 'yuniarti', 'yuniati', 'yunita', 'yunitasari', 'zahra', 'zahro',
  'zainab', 'zulfina',
])

function detectGenderFromName(name: string): 'male' | 'female' | null {
  const tokens = name
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
  if (!tokens.length) return null

  let maleScore = 0
  let femaleScore = 0

  for (const token of tokens) {
    if (MALE_NAME_TOKENS.has(token)) maleScore += 2
    if (FEMALE_NAME_TOKENS.has(token)) femaleScore += 2

    if (/^(muh|moh|abd)/.test(token)) maleScore += 2
    if (/(uddin|udin|syah|yanto|wanto|anto|ono|man|wan)$/.test(token)) maleScore += 1
    if (/(wati|ningrum|ningsih|sari|yanti|tini|iani|ani)$/.test(token) && !MALE_NAME_TOKENS.has(token)) {
      femaleScore += 1
    }
  }

  if (maleScore > femaleScore) return 'male'
  if (femaleScore > maleScore) return 'female'
  return null
}

function applyHonorific(rawName: string, autoDetect: boolean): string {
  const clean = rawName.replace(/\s+/g, ' ').trim()
  if (!clean) return 'Tamu Undangan'

  if (/^(bapak|bpk\.?|pak)\s+/i.test(clean)) {
    return clean.replace(/^(bapak|bpk\.?|pak)\s+/i, 'Bapak ')
  }
  if (/^(ibu|bu)\s+/i.test(clean)) {
    return clean.replace(/^(ibu|bu)\s+/i, 'Ibu ')
  }
  if (/^(ustadz|ust\.?|ustadzah|ustzh\.?|k\.?h\.?|hj\.?|kak|mas|mbak|teh|aa|bang)\s+/i.test(clean)) {
    return clean
  }
  if (!autoDetect) return clean

  const gender = detectGenderFromName(clean)
  if (gender === 'male') return `Bapak ${clean}`
  if (gender === 'female') return `Ibu ${clean}`
  return clean
}

function flipHonorific(name: string, target: 'Bapak' | 'Ibu'): string {
  const stripped = name.replace(/^(bapak|bpk\.?|pak|ibu|bu)\s+/i, '').trim()
  return `${target} ${stripped}`
}

const ORG_SPLIT_KEYWORDS = new Set([
  'pt', 'cv', 'ud', 'tb', 'rm', 'rs', 'klinik', 'pondok', 'rumah', 'warung', 'toko',
  'boutique', 'yayasan', 'bmt', 'bsi', 'bank', 'studio', 'store', 'shop', 'cafe',
  'resto', 'restoran', 'hotel', 'tour', 'tours', 'travel', 'percetakan', 'kos',
  'griya', 'umkm', 'kopi', 'pia', 'batik', 'bakery', 'catering', 'mart',
  'collection', 'hijab', 'fashion', 'group', 'corp', 'digital', 'agency', 'konveksi',
  'properti', 'academy', 'institute', 'host', 'owner', 'suzuki', 'honda', 'toyota',
  'yamaha', 'arminareka', 'fadkhera', 'salimah', 'hamroh', 'silabus', 'hanbytte',
  'pizza', 'camilan', 'transportasi', 'glamping', 'bisnis', 'prioritas',
])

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
  const [autoHonorific, setAutoHonorific] = useState(true)
  const [bulkInput, setBulkInput] = useState(
    'Ryan Firmansyah  Pondok Teknologi  081234567890\nSiti Aminah  Divisi Kemitraan  085712345678',
  )
  const [guests, setGuests] = useState<GuestRow[]>([
    { id: '1', name: 'Bapak Ryan Firmansyah', org: 'Pondok Teknologi', wa: '081234567890' },
  ])
  const [waCaption, setWaCaption] = useState<string>(() => {
    try {
      return window.localStorage.getItem(BUILDER_WA_CAPTION_KEY) || DEFAULT_GLOBAL_WA_CAPTION
    } catch {
      return DEFAULT_GLOBAL_WA_CAPTION
    }
  })
  const [waOpenMode, setWaOpenMode] = useState<'web' | 'app'>(() => {
    try {
      return window.localStorage.getItem(BUILDER_WA_MODE_KEY) === 'app' ? 'app' : 'web'
    } catch {
      return 'web'
    }
  })
  const [sentIds, setSentIds] = useState<Record<string, boolean>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(BUILDER_WA_CAPTION_KEY, waCaption)
    } catch {
      // ignore storage errors
    }
  }, [waCaption])

  useEffect(() => {
    try {
      window.localStorage.setItem(BUILDER_WA_MODE_KEY, waOpenMode)
    } catch {
      // ignore storage errors
    }
  }, [waOpenMode])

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
    const rawCaption = waCaption.trim() || DEFAULT_GLOBAL_WA_CAPTION
    if (/\{link\}/i.test(rawCaption)) {
      return rawCaption.replace(/\{link\}/gi, url)
    }
    return `${rawCaption}\n\n${url}`
  }

  const buildDirectWhatsappHref = (guest: GuestRow, message: string) => {
    const phone = formatWhatsappNumberForLink(guest.wa)
    const encoded = encodeURIComponent(message)
    if (phone) {
      return waOpenMode === 'web'
        ? `https://web.whatsapp.com/send?phone=${phone}&text=${encoded}`
        : `https://wa.me/${phone}?text=${encoded}`
    }
    return `https://wa.me/?text=${encoded}`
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
        name: applyHonorific(singleName, autoHonorific),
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
    const rows: GuestRow[] = []

    lines.forEach((line, i) => {
      // Skip likely header row when pasted straight from Excel / Google Sheets
      if (
        i === 0 &&
        /^(nama|name)\b/i.test(line) &&
        !looksLikePhone(line) &&
        !/(ryan|siti|bapak|ibu|bpk)/i.test(line)
      ) {
        return
      }

      let namePart = line
      let orgPart = ''
      let waPart = ''
      let parts: string[] = []

      if (line.includes('\t')) {
        parts = line.split('\t').map((p) => p.trim())
      } else if (line.includes('|')) {
        parts = line.split('|').map((p) => p.trim())
      } else if (line.includes(';')) {
        parts = line.split(';').map((p) => p.trim())
      } else if (/\s{2,}/.test(line)) {
        // Auto-detect columns separated by 2+ spaces (e.g. "Ryan Firmansyah  Pondok Teknologi  081234567890")
        parts = line.split(/\s{2,}/).map((p) => p.trim())
      } else if (line.includes(',')) {
        const commaParts = line.split(',').map((p) => p.trim())
        if (commaParts.length === 2 || commaParts.length === 3) {
          parts = commaParts
        }
      }

      if (parts.length > 0) {
        namePart = parts[0] || ''
        const second = parts[1] || ''
        const third = parts[2] || ''
        if (parts.length >= 3) {
          orgPart = second
          waPart = third
        } else if (looksLikePhone(second)) {
          waPart = second
        } else {
          orgPart = second
        }
      } else {
        // Fallback when pasted with single spaces and NO delimiter:
        // peel off trailing phone number if present, and split obvious org keyword if found.
        let remaining = line
        const trailingPhoneMatch = remaining.match(/(?:^|\s)((?:\+?62|0?8)[\d-]{7,})$/)
        if (trailingPhoneMatch) {
          waPart = trailingPhoneMatch[1].trim()
          remaining = remaining.slice(0, trailingPhoneMatch.index).trim()
        }

        const words = remaining.split(/\s+/).filter(Boolean)
        const orgStartIdx = words.findIndex((w, idx) => {
          if (idx === 0) return false
          const normalized = w.toLowerCase().replace(/[^a-z]/g, '')
          return ORG_SPLIT_KEYWORDS.has(normalized)
        })

        if (orgStartIdx > 0) {
          namePart = words.slice(0, orgStartIdx).join(' ')
          orgPart = words.slice(orgStartIdx).join(' ')
        } else {
          namePart = remaining
        }
      }

      rows.push({
        id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
        name: applyHonorific(namePart, autoHonorific),
        org: orgPart,
        wa: waPart,
      })
    })

    return rows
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
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="block font-body text-xs font-semibold text-emerald-deep/75">
                Import Massal 100+ Tamu Sekaligus — langsung Copy-Paste dari Excel / Google Sheets
                atau pisahkan dengan spasi ganda (tanpa pemisah <code className="px-1 py-0.5 rounded bg-emerald-deep/10">|</code> juga otomatis terbaca):
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-body font-semibold text-emerald-deep bg-emerald-deep/5 px-3 py-1.5 rounded-lg border border-emerald-deep/15">
                <input
                  type="checkbox"
                  checked={autoHonorific}
                  onChange={(e) => setAutoHonorific(e.target.checked)}
                  className="accent-emerald-deep w-3.5 h-3.5"
                />
                Otomatis sapaan Bapak / Ibu
              </label>
            </div>
            <textarea
              rows={4}
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder={'Ryan Firmansyah  Pondok Teknologi  081234567890\nSiti Aminah  Divisi Kemitraan  085712345678'}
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

          {/* Global WhatsApp Caption Editor */}
          <div className="mt-6 pt-5 border-t border-emerald-deep/10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div>
                <h3 className="font-display text-base font-bold text-emerald-deep">
                  Caption Pengantar WhatsApp (Global)
                </h3>
                <p className="font-body text-xs text-emerald-deep/65">
                  Teks global (tidak perlu menyebut nama tamu). Gunakan{' '}
                  <code className="px-1.5 py-0.5 rounded bg-emerald-deep/10 font-mono text-[11px]">
                    {'{link}'}
                  </code>{' '}
                  di posisi tautan undangan + QR Kehadiran (otomatis ditambahkan bila lupa ditulis).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-emerald-deep/20 bg-white p-0.5 text-[11px] font-body font-semibold">
                  <button
                    type="button"
                    onClick={() => setWaOpenMode('web')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      waOpenMode === 'web'
                        ? 'bg-emerald-deep text-cream'
                        : 'text-emerald-deep/70 hover:text-emerald-deep'
                    }`}
                  >
                    WA Web
                  </button>
                  <button
                    type="button"
                    onClick={() => setWaOpenMode('app')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      waOpenMode === 'app'
                        ? 'bg-emerald-deep text-cream'
                        : 'text-emerald-deep/70 hover:text-emerald-deep'
                    }`}
                  >
                    Aplikasi WA
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setWaCaption(DEFAULT_GLOBAL_WA_CAPTION)}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-deep/20 bg-white px-3 py-1.5 font-body text-[11px] font-semibold text-emerald-deep hover:bg-emerald-deep/5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Default
                </button>
              </div>
            </div>
            <textarea
              rows={5}
              value={waCaption}
              onChange={(e) => setWaCaption(e.target.value)}
              placeholder="Tulis caption global undangan Anda di sini... sertakan {link} untuk tautan undangan"
              className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body"
            />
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
            const hasDirectWa = Boolean(formatWhatsappNumberForLink(guest.wa))
            const waHref = buildDirectWhatsappHref(guest, waText)
            const isSent = Boolean(sentIds[guest.id])
            const isBapak = /^(bapak|bpk\.?)\s/i.test(guest.name)
            const isIbu = /^ibu\s/i.test(guest.name)
            return (
              <div
                key={guest.id}
                className={`border rounded-2xl p-5 shadow-sm transition-colors ${
                  isSent
                    ? 'bg-emerald-50/75 border-emerald-500/35'
                    : 'bg-white/85 border-emerald-deep/15'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-lg font-bold text-emerald-deep">
                        {guest.name}
                      </p>
                      <div className="inline-flex rounded-md border border-emerald-deep/15 bg-white text-[10px] font-body font-semibold overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            setGuests((prev) =>
                              prev.map((g) =>
                                g.id === guest.id ? { ...g, name: flipHonorific(g.name, 'Bapak') } : g,
                              ),
                            )
                          }
                          className={`px-2 py-0.5 cursor-pointer transition-colors ${
                            isBapak
                              ? 'bg-emerald-deep text-gold'
                              : 'text-emerald-deep/65 hover:bg-emerald-deep/5'
                          }`}
                        >
                          Bapak
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setGuests((prev) =>
                              prev.map((g) =>
                                g.id === guest.id ? { ...g, name: flipHonorific(g.name, 'Ibu') } : g,
                              ),
                            )
                          }
                          className={`px-2 py-0.5 border-l border-emerald-deep/15 cursor-pointer transition-colors ${
                            isIbu
                              ? 'bg-emerald-deep text-gold'
                              : 'text-emerald-deep/65 hover:bg-emerald-deep/5'
                          }`}
                        >
                          Ibu
                        </button>
                      </div>
                      {isSent && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-2.5 py-0.5 font-body text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          Sudah Dikirim
                        </span>
                      )}
                    </div>
                    {guest.org && (
                      <p className="font-body text-xs text-gold font-semibold mt-0.5">{guest.org}</p>
                    )}
                    {guest.wa ? (
                      <p className="font-body text-[11px] text-emerald-deep/65 mt-0.5">
                        WA Tujuan: <span className="font-mono">{guest.wa}</span>{' '}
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
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSentIds((prev) => ({ ...prev, [guest.id]: true }))}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#153661] text-cream font-body text-xs font-semibold px-4 py-2 hover:bg-[#0e2747] transition-colors shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5 text-gold" />
                    {hasDirectWa ? `Kirim ke WA (${guest.wa})` : 'Kirim WA (Pilih Kontak)'}
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(`wa-${guest.id}`, waText)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gold text-emerald-deep font-body text-xs font-semibold px-4 py-2 hover:bg-gold/90 transition-colors cursor-pointer"
                  >
                    {copiedId === `wa-${guest.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Caption + Link Tersalin!
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-3.5 h-3.5" />
                        Copy Pesan WA
                      </>
                    )}
                  </button>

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
