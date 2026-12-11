import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  CheckCircle2,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { BloomingCornerFloral } from '../components/BloomingBotanicals'
import { DEFAULT_INVITATION } from '../data/invitations'
import {
  NETWORKING_GUESTS,
  buildNetworkingWhatsappHref,
  type NetworkingGuest,
} from '../data/networkingGuests'

const LOCAL_ADDED_STORAGE_KEY = 'revive-networking-added-v1'

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(bapak|bpk|ibu|dr|kh|h|ust|ustadz|ustadzah|hj|kak)\.?\b/gi, '')
    .trim()
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'RV'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

function GuestDirectoryCard({
  guest,
  isHighlighted,
  onCompleteProfile,
}: {
  guest: NetworkingGuest
  isHighlighted: boolean
  onCompleteProfile: (guest: NetworkingGuest) => void
}) {
  const waHref = buildNetworkingWhatsappHref(guest)
  return (
    <div
      className={`rounded-2xl p-5 transition-all flex flex-col justify-between gap-4 border shadow-sm ${
        isHighlighted
          ? 'bg-white border-gold ring-2 ring-gold/40'
          : 'bg-white/90 border-emerald-deep/12 hover:border-gold/55'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0a1b33] to-[#153661] border border-gold/45 text-gold font-display font-bold text-sm flex items-center justify-center shrink-0">
          {getInitials(guest.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-bold text-emerald-deep leading-snug break-words">
            {guest.name}
          </h3>
          <p className="font-body text-xs sm:text-sm text-gold font-semibold mt-0.5 flex items-start gap-1.5">
            <Building2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{guest.org || 'Pengusaha Muslim'}</span>
          </p>
        </div>
      </div>

      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#153661] hover:bg-[#0e2747] text-cream font-body text-xs sm:text-sm font-semibold px-4 py-3 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-gold" />
          Chat WhatsApp untuk Berelasi
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onCompleteProfile(guest)}
          className="w-full rounded-xl bg-emerald-deep/[0.06] hover:bg-gold/15 border border-dashed border-gold/45 text-emerald-deep/75 hover:text-emerald-deep font-body text-xs text-center px-3 py-2.5 leading-relaxed transition-colors cursor-pointer"
        >
          No. WA belum terdata · Silakan lengkapi data di tombol{' '}
          <strong className="text-emerald-deep underline underline-offset-2">
            &ldquo;Tambah Data Saya&rdquo;
          </strong>{' '}
          di atas
        </button>
      )}
    </div>
  )
}

export function EInvitationNetworkingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [localAdded, setLocalAdded] = useState<NetworkingGuest[]>(() => {
    try {
      const saved = window.localStorage.getItem(LOCAL_ADDED_STORAGE_KEY)
      return saved ? (JSON.parse(saved) as NetworkingGuest[]) : []
    } catch {
      return []
    }
  })

  const [showAddForm, setShowAddForm] = useState(false)
  const [newGender, setNewGender] = useState<'male' | 'female'>('male')
  const [newName, setNewName] = useState('')
  const [newOrg, setNewOrg] = useState('')
  const [newWa, setNewWa] = useState('')
  const [formError, setFormError] = useState('')
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  // Save self-added entries locally so they remain visible even after closing browser
  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_ADDED_STORAGE_KEY, JSON.stringify(localAdded))
    } catch {
      // ignore storage errors
    }
  }, [localAdded])

  // Merge base confirmed guests + newly self-added guests (newest self-added first, deduplicated)
  const allGuests = useMemo(() => {
    const merged: NetworkingGuest[] = []
    const seenKeys = new Set<string>()

    ;[...localAdded, ...NETWORKING_GUESTS].forEach((guest) => {
      const key = `${guest.name.trim().toLowerCase()}|${guest.org.trim().toLowerCase()}`
      if (!seenKeys.has(key)) {
        seenKeys.add(key)
        merged.push(guest)
      }
    })
    return merged
  }, [localAdded])

  const openPrefilledForm = (guest: NetworkingGuest) => {
    setFormError('')
    setNewGender(guest.gender)
    setNewName(guest.name.replace(/^(bapak|bpk\.?|ibu)\s+/i, '').trim())
    setNewOrg(guest.org)
    setNewWa(guest.whatsapp)
    setShowAddForm(true)
  }

  const filteredGuests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return allGuests
    return allGuests.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.org.toLowerCase().includes(q),
    )
  }, [allGuests, searchQuery])

  const maleGuests = useMemo(
    () => filteredGuests.filter((g) => g.gender !== 'female'),
    [filteredGuests],
  )
  const femaleGuests = useMemo(
    () => filteredGuests.filter((g) => g.gender === 'female'),
    [filteredGuests],
  )

  const handleAddSelf = (e: FormEvent) => {
    e.preventDefault()
    const rawName = newName.trim()
    const cleanOrg = newOrg.trim()
    const cleanWa = newWa.trim()

    if (!rawName || !cleanOrg || !cleanWa) {
      setFormError('Mohon lengkapi Nama Lengkap, Organisasi/Bisnis, dan No. WhatsApp.')
      return
    }

    const digits = cleanWa.replace(/\D/g, '')
    if (digits.length < 9) {
      setFormError('Nomor WhatsApp belum valid. Pastikan minimal 9 digit angka.')
      return
    }

    // Ensure salutation prefix matches selected gender cleanly
    const stripped = rawName.replace(/^(bapak|bpk\.?|ibu)\s+/i, '').trim()
    const cleanName = `${newGender === 'male' ? 'Bapak' : 'Ibu'} ${stripped}`

    setFormError('')
    const newId = `self-${Date.now()}`
    const newEntry: NetworkingGuest = {
      id: newId,
      gender: newGender,
      name: cleanName,
      org: cleanOrg,
      whatsapp: cleanWa,
    }

    // Update UI instantly without refresh
    setLocalAdded((prev) => [newEntry, ...prev])
    setJustAddedId(newId)
    setSearchQuery('')
    setNewName('')
    setNewOrg('')
    setNewWa('')
    setShowAddForm(false)

    // Sync in background to Google Sheets via Apps Script so panitia has the complete record
    const endpoint = DEFAULT_INVITATION.rsvpEndpoint?.trim()
    if (endpoint) {
      const payload = JSON.stringify({
        timestamp: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
        guestName: cleanName,
        guestOrg: cleanOrg,
        guestWhatsapp: cleanWa,
        status: 'Hadir (Tambah Mandiri Relasi)',
        note: `WA: ${cleanWa} · Tambah Mandiri Direktori Relasi`,
        eventTitle: `${DEFAULT_INVITATION.eyebrow} — ${DEFAULT_INVITATION.title}`,
        eventDate: DEFAULT_INVITATION.dateDisplay,
      })

      try {
        fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: payload,
        }).catch(() => {
          if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            navigator.sendBeacon(endpoint, payload)
          }
        })
      } catch {
        // ignore network errors
      }
    }

    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === newId ? null : curr))
    }, 5000)
  }

  return (
    <div className="relative min-h-screen bg-cream text-emerald-deep overflow-x-hidden">
      {/* Luxury Deep Navy Hero Header */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#061427] via-[#0b203c] to-[#081931] text-cream pt-10 pb-14 px-5 border-b border-gold/30">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <BloomingCornerFloral position="top-left" tone="gold" />
        <BloomingCornerFloral position="bottom-right" tone="gold" />

        <div className="relative z-10 container mx-auto max-w-4xl text-center">
          <div className="mb-5 flex justify-center">
            <img
              src="/images/logo-shafiyah-preneur-gold.png"
              alt="Shafiyah Preneur"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/45 px-4 py-1.5 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-gold">
              Business Networking Directory
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-cream leading-tight mb-3">
            Silaturahmi &amp; Relasi Peserta
          </h1>
          <p className="font-body text-sm sm:text-base text-cream/80 max-w-xl mx-auto leading-relaxed mb-5">
            {DEFAULT_INVITATION.eyebrow} — {DEFAULT_INVITATION.title}
            <br />
            <span className="text-gold font-semibold">
              {DEFAULT_INVITATION.dateDisplay} · {DEFAULT_INVITATION.venue}
            </span>
          </p>

          <div className="inline-flex items-center gap-2 rounded-full bg-cream/10 border border-cream/20 px-4 py-1.5 font-body text-xs text-cream/90">
            <Users className="w-3.5 h-3.5 text-gold" />
            <span>
              <strong className="text-gold">{allGuests.length}</strong> Pengusaha &amp; Tamu Undangan Terhubung
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative container mx-auto max-w-4xl px-5 -mt-6 pb-20 z-20">
        {/* Search Box Card */}
        <div className="bg-white rounded-2xl border border-emerald-deep/15 shadow-lg p-3 sm:p-4 mb-5">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-gold absolute left-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama peserta atau bisnis / organisasi..."
              className="w-full rounded-xl bg-cream/55 border border-emerald-deep/10 pl-11 pr-4 py-3 font-body text-sm sm:text-base text-emerald-deep placeholder:text-emerald-deep/45 focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Missing Name Prompt Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#091c36] to-[#123059] text-cream border border-gold/40 p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div>
            <p className="font-display text-base sm:text-lg font-bold text-cream">
              Nama Anda belum muncul di daftar?
            </p>
            <p className="font-body text-xs sm:text-sm text-cream/75">
              Tambahkan profil usaha Anda agar langsung tampil &amp; dapat disapa sesama peserta.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFormError('')
              setNewGender('male')
              setNewName('')
              setNewOrg('')
              setNewWa('')
              setShowAddForm(true)
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 hover:bg-gold/90 transition-colors cursor-pointer shrink-0 shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            Tambah Data Saya
          </button>
        </div>

        {/* Newly Added Instant Confirmation Toast */}
        <AnimatePresence>
          {justAddedId && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-6 rounded-xl bg-emerald-600/10 border border-emerald-600/30 px-4 py-3 flex items-center gap-3 text-emerald-900"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <p className="font-body text-xs sm:text-sm font-medium">
                Alhamdulillah! Data Anda sudah langsung ditambahkan ke daftar &amp; tercatat ke sistem.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guest Cards Grouped: Bapak First, Ibu Below */}
        {filteredGuests.length === 0 ? (
          <div className="rounded-2xl bg-white/80 border border-emerald-deep/15 p-10 text-center">
            <p className="font-display text-xl font-bold text-emerald-deep mb-2">
              Data tidak ditemukan
            </p>
            <p className="font-body text-sm text-emerald-deep/65 mb-5">
              Belum ada peserta yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-deep text-cream px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Tampilkan Semua Peserta
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {maleGuests.length > 0 && (
              <section>
                <div className="flex items-center justify-between gap-3 mb-4 pb-2.5 border-b border-emerald-deep/15">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#153661]" />
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-emerald-deep">
                      Ikhwan
                    </h2>
                  </div>
                  <span className="font-body text-xs font-semibold px-3 py-1 rounded-full bg-emerald-deep/10 text-emerald-deep">
                    {maleGuests.length} Peserta
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {maleGuests.map((guest) => (
                    <GuestDirectoryCard
                      key={guest.id}
                      guest={guest}
                      isHighlighted={guest.id === justAddedId}
                      onCompleteProfile={openPrefilledForm}
                    />
                  ))}
                </div>
              </section>
            )}

            {femaleGuests.length > 0 && (
              <section>
                <div className="flex items-center justify-between gap-3 mb-4 pb-2.5 border-b border-emerald-deep/15">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-gold" />
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-emerald-deep">
                      Akhwat
                    </h2>
                  </div>
                  <span className="font-body text-xs font-semibold px-3 py-1 rounded-full bg-gold/20 text-emerald-deep">
                    {femaleGuests.length} Peserta
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {femaleGuests.map((guest) => (
                    <GuestDirectoryCard
                      key={guest.id}
                      guest={guest}
                      isHighlighted={guest.id === justAddedId}
                      onCompleteProfile={openPrefilledForm}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Footer Note */}
      <footer className="border-t border-emerald-deep/10 py-6 px-5 text-center bg-cream">
        <p className="font-body text-xs text-emerald-deep/55">
          {DEFAULT_INVITATION.eyebrow} · {DEFAULT_INVITATION.organizerLabel} · Bertahan, Berbenah, Bertumbuh
        </p>
      </footer>

      {/* Modal Form: Tambah Data Sendiri (Instant Update Tanpa Refresh) */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#051121]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowAddForm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-cream border border-gold/45 shadow-2xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-1">
                    Direktori Relasi REVIVE
                  </p>
                  <h2 className="font-display text-2xl font-bold text-emerald-deep">
                    Tambahkan Profil Anda
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="w-9 h-9 rounded-xl bg-emerald-deep/10 hover:bg-emerald-deep/20 text-emerald-deep flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddSelf} className="space-y-4">
                <div>
                  <span className="block font-body text-xs font-semibold uppercase tracking-wider text-emerald-deep/75 mb-1.5">
                    Sapaan <span className="text-red-500">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setNewGender('male')}
                      className={`rounded-xl py-2.5 font-body text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        newGender === 'male'
                          ? 'bg-emerald-deep text-cream border-emerald-deep'
                          : 'bg-white text-emerald-deep border-emerald-deep/20 hover:bg-emerald-deep/5'
                      }`}
                    >
                      Ikhwan (Bapak)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewGender('female')}
                      className={`rounded-xl py-2.5 font-body text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        newGender === 'female'
                          ? 'bg-emerald-deep text-cream border-emerald-deep'
                          : 'bg-white text-emerald-deep border-emerald-deep/20 hover:bg-emerald-deep/5'
                      }`}
                    >
                      Akhwat (Ibu)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-emerald-deep/75 mb-1.5">
                    <User className="w-3.5 h-3.5 text-gold" />
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Contoh: Bpk. Ahmad Fauzi"
                    required
                    autoFocus
                    className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 font-body text-sm text-emerald-deep focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-emerald-deep/75 mb-1.5">
                    <Building2 className="w-3.5 h-3.5 text-gold" />
                    Organisasi / Nama Bisnis <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newOrg}
                    onChange={(e) => setNewOrg(e.target.value)}
                    placeholder="Contoh: PT Berkah Jaya / Kuliner Jogja"
                    required
                    className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 font-body text-sm text-emerald-deep focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-emerald-deep/75 mb-1.5">
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    No. WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={newWa}
                    onChange={(e) => setNewWa(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    required
                    className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 font-body text-sm text-emerald-deep focus:outline-none focus:border-gold"
                  />
                </div>

                {formError && (
                  <p className="font-body text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-deep hover:bg-emerald-dark text-cream font-body text-sm font-bold uppercase tracking-wider px-6 py-3.5 transition-colors cursor-pointer shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                  Simpan &amp; Tampilkan Sekarang
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
