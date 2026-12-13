import {
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { formatWhatsappNumberForLink } from '../data/networkingGuests'

interface CsTemplate {
  id: string
  label: string
  text: string
}

interface CsContact {
  id: string
  name: string
  org: string
  whatsapp: string
  contactedAt?: string
}

const CONTACTS_STORAGE_KEY = 'revive-cs-contacts-v2'
const TEMPLATES_STORAGE_KEY = 'revive-cs-templates-v2'
const ACTIVE_TEMPLATE_KEY = 'revive-cs-active-template-v2'
const WA_MODE_STORAGE_KEY = 'revive-cs-wamode-v1'

const INITIAL_TEMPLATES: CsTemplate[] = [
  {
    id: 'tpl-default',
    label: 'Template Utama',
    text: `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\n[Silakan tulis teks global Anda di sini...]`,
  },
]

function parseContactsText(raw: string): CsContact[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  const results: CsContact[] = []

  lines.forEach((line, idx) => {
    let parts: string[] = []
    if (line.includes('\t')) {
      parts = line.split('\t').map((p) => p.trim())
    } else if (line.includes('|')) {
      parts = line.split('|').map((p) => p.trim())
    } else if (line.includes(';')) {
      parts = line.split(';').map((p) => p.trim())
    } else if (line.includes(',')) {
      parts = line.split(',').map((p) => p.trim())
    } else {
      parts = [line]
    }

    // Skip likely spreadsheet header row on first line
    if (
      idx === 0 &&
      /^(nama|name|no\.?\s*wa|whatsapp|hp|nomor)/i.test(parts[0] || '') &&
      !/\d{7,}/.test(parts.join(' '))
    ) {
      return
    }

    let name = ''
    let org = ''
    let whatsapp = ''

    if (parts.length >= 3) {
      name = parts[0] || ''
      org = parts[1] || ''
      whatsapp = parts[2] || ''
    } else if (parts.length === 2) {
      const firstDigits = (parts[0] || '').replace(/\D/g, '')
      const secondDigits = (parts[1] || '').replace(/\D/g, '')
      if (secondDigits.length >= 8) {
        name = parts[0] || ''
        whatsapp = parts[1] || ''
      } else if (firstDigits.length >= 8) {
        whatsapp = parts[0] || ''
        name = parts[1] || ''
      } else {
        name = parts[0] || ''
        org = parts[1] || ''
      }
    } else if (parts.length === 1) {
      const digits = parts[0].replace(/\D/g, '')
      if (digits.length >= 8) {
        whatsapp = parts[0]
      } else {
        name = parts[0]
      }
    }

    if (!name && !whatsapp) return

    results.push({
      id: `cs-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      org,
      whatsapp,
    })
  })

  return results
}

export function EInvitationCsPage() {
  const [waOpenMode, setWaOpenMode] = useState<'web' | 'app'>(() => {
    try {
      const saved = window.localStorage.getItem(WA_MODE_STORAGE_KEY)
      return saved === 'app' ? 'app' : 'web'
    } catch {
      return 'web'
    }
  })

  const [templates, setTemplates] = useState<CsTemplate[]>(() => {
    try {
      const saved = window.localStorage.getItem(TEMPLATES_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as CsTemplate[]
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore
    }
    return INITIAL_TEMPLATES
  })

  const [activeTemplateId, setActiveTemplateId] = useState<string>(() => {
    try {
      return window.localStorage.getItem(ACTIVE_TEMPLATE_KEY) || INITIAL_TEMPLATES[0].id
    } catch {
      return INITIAL_TEMPLATES[0].id
    }
  })

  const [creatingTemplate, setCreatingTemplate] = useState(false)
  const [newTemplateTitle, setNewTemplateTitle] = useState('')
  const [newTemplateBody, setNewTemplateBody] = useState('')
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameText, setRenameText] = useState('')

  const [contacts, setContacts] = useState<CsContact[]>(() => {
    try {
      const saved = window.localStorage.getItem(CONTACTS_STORAGE_KEY)
      if (saved) {
        return JSON.parse(saved) as CsContact[]
      }
    } catch {
      // ignore
    }
    return []
  })

  const [bulkText, setBulkText] = useState('')
  const [singleWa, setSingleWa] = useState('')
  const [singleName, setSingleName] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const activeTemplate = useMemo(
    () => templates.find((t) => t.id === activeTemplateId) || templates[0],
    [templates, activeTemplateId],
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(contacts))
    } catch {
      // ignore
    }
  }, [contacts])

  useEffect(() => {
    try {
      window.localStorage.setItem(TEMPLATES_STORAGE_KEY, JSON.stringify(templates))
    } catch {
      // ignore
    }
  }, [templates])

  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_TEMPLATE_KEY, activeTemplateId)
    } catch {
      // ignore
    }
  }, [activeTemplateId])

  useEffect(() => {
    try {
      window.localStorage.setItem(WA_MODE_STORAGE_KEY, waOpenMode)
    } catch {
      // ignore
    }
  }, [waOpenMode])

  const getMessageText = (contact: CsContact) => {
    const raw = activeTemplate?.text || ''
    // If user writes global text without variables, it stays 100% verbatim; optional placeholders still work if used.
    return raw
      .replace(/\{nama\}/gi, contact.name.trim() || 'Bapak/Ibu')
      .replace(/\{bisnis\}/gi, contact.org.trim() || 'usaha Bapak/Ibu')
  }

  const buildWhatsappHref = (contact: CsContact) => {
    const phone = formatWhatsappNumberForLink(contact.whatsapp)
    if (!phone) return ''
    const message = getMessageText(contact)
    const encoded = encodeURIComponent(message)
    if (waOpenMode === 'web') {
      return `https://web.whatsapp.com/send?phone=${phone}&text=${encoded}`
    }
    return `https://wa.me/${phone}?text=${encoded}`
  }

  const handleCreateTemplate = (e: FormEvent) => {
    e.preventDefault()
    const label = newTemplateTitle.trim()
    const text = newTemplateBody.trim()
    if (!label) return
    const id = `tpl-${Date.now()}`
    setTemplates((prev) => [...prev, { id, label, text }])
    setActiveTemplateId(id)
    setNewTemplateTitle('')
    setNewTemplateBody('')
    setCreatingTemplate(false)
  }

  const handleDeleteTemplate = (id: string) => {
    if (templates.length <= 1) return
    const remaining = templates.filter((t) => t.id !== id)
    setTemplates(remaining)
    if (activeTemplateId === id && remaining[0]) {
      setActiveTemplateId(remaining[0].id)
    }
  }

  const handleSaveRename = (id: string) => {
    const trimmed = renameText.trim()
    if (trimmed) {
      setTemplates((prev) => prev.map((t) => (t.id === id ? { ...t, label: trimmed } : t)))
    }
    setRenamingId(null)
  }

  const markAsContacted = (id: string) => {
    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
    })
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, contactedAt: nowTime } : c)),
    )
  }

  const toggleContacted = (id: string) => {
    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
    })
    setContacts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, contactedAt: c.contactedAt ? undefined : nowTime } : c,
      ),
    )
  }

  const handleImportReplace = () => {
    const parsed = parseContactsText(bulkText)
    if (!parsed.length) return
    setContacts(parsed)
    setBulkText('')
  }

  const handleImportAppend = () => {
    const parsed = parseContactsText(bulkText)
    if (!parsed.length) return
    setContacts((prev) => [...parsed, ...prev])
    setBulkText('')
  }

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    setBulkText(text)
    const parsed = parseContactsText(text)
    if (parsed.length) {
      setContacts(parsed)
    }
    e.target.value = ''
  }

  const handleAddSingle = () => {
    if (!singleWa.trim() && !singleName.trim()) return
    const newItem: CsContact = {
      id: `cs-${Date.now()}`,
      name: singleName.trim(),
      org: '',
      whatsapp: singleWa.trim(),
    }
    setContacts((prev) => [newItem, ...prev])
    setSingleWa('')
    setSingleName('')
  }

  const handleCopyText = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800)
  }

  const downloadStatusCsv = () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
    const header = ['No. WhatsApp', 'Nama (Opsional)', 'Bisnis/Org (Opsional)', 'Status', 'Jam Klik']
      .map(esc)
      .join(',')
    const rows = contacts.map((c) =>
      [
        c.whatsapp || '-',
        c.name || '-',
        c.org || '-',
        c.contactedAt ? 'Sudah Dichat' : 'Belum Dichat',
        c.contactedAt || '-',
      ]
        .map(esc)
        .join(','),
    )
    const csv = `\uFEFF${[header, ...rows].join('\r\n')}`
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rekap-followup-cs-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const stats = useMemo(() => {
    const done = contacts.filter((c) => Boolean(c.contactedAt)).length
    return {
      total: contacts.length,
      done,
      pending: contacts.length - done,
    }
  }, [contacts])

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return contacts.filter((c) => {
      if (statusFilter === 'pending' && c.contactedAt) return false
      if (statusFilter === 'done' && !c.contactedAt) return false
      if (!q) return true
      return (
        c.whatsapp.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.org.toLowerCase().includes(q)
      )
    })
  }, [contacts, searchQuery, statusFilter])

  return (
    <div className="min-h-screen bg-cream text-emerald-deep py-8 px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-4 flex justify-center">
            <img
              src="/images/logo-shafiyah-preneur-gold.png"
              alt="Shafiyah Preneur"
              className="h-10 w-auto object-contain"
            />
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-deep text-gold border border-gold/40 px-4 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-body text-xs font-semibold uppercase tracking-wider">
              Private CS Follow-Up Workspace
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-emerald-deep mb-2">
            Dashboard Follow-Up WhatsApp CS
          </h1>
          <p className="font-body text-sm text-emerald-deep/70 max-w-2xl mx-auto">
            Buat template pesan global (follow up, undangan, atau chat baru), paste daftar nomor WA,
            lalu klik satu per satu untuk langsung buka chat dan jadwalkan di WhatsApp.
          </p>
        </div>

        {/* Step 1: Buat & Pilih Template Pesan */}
        <div className="bg-white/85 border border-emerald-deep/15 rounded-2xl p-5 sm:p-7 shadow-sm mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-emerald-deep">
                1. Template Pesan Global
              </h2>
              <p className="font-body text-xs text-emerald-deep/65">
                Buat dan pilih template Anda sendiri—isi pesan langsung masuk ke tombol WA setiap nomor.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setNewTemplateTitle('')
                setNewTemplateBody('')
                setCreatingTemplate((prev) => !prev)
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-xs font-bold uppercase tracking-wider px-4 py-2.5 hover:bg-gold/90 transition-colors cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Buat Template Baru
            </button>
          </div>

          {/* Inline New Template Creator */}
          {creatingTemplate && (
            <form
              onSubmit={handleCreateTemplate}
              className="mb-5 rounded-2xl bg-emerald-deep/[0.04] border border-gold/45 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-bold text-emerald-deep">
                  Tambah Template Baru
                </p>
                <button
                  type="button"
                  onClick={() => setCreatingTemplate(false)}
                  className="text-emerald-deep/50 hover:text-emerald-deep cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={newTemplateTitle}
                onChange={(e) => setNewTemplateTitle(e.target.value)}
                placeholder="Nama Template (misal: Follow Up Gathering / Chat Baru / Undangan)"
                required
                autoFocus
                className="w-full rounded-xl border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body"
              />
              <textarea
                rows={5}
                value={newTemplateBody}
                onChange={(e) => setNewTemplateBody(e.target.value)}
                placeholder="Tulis isi pesan global Anda di sini..."
                required
                className="w-full rounded-xl border border-emerald-deep/20 bg-white px-3.5 py-2.5 text-sm font-body leading-relaxed"
              />
              <div className="flex items-center gap-2.5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold uppercase tracking-wider px-5 py-2.5 hover:bg-emerald-dark cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5 text-gold" />
                  Simpan Template
                </button>
                <button
                  type="button"
                  onClick={() => setCreatingTemplate(false)}
                  className="rounded-lg border border-emerald-deep/20 px-4 py-2.5 font-body text-xs font-semibold text-emerald-deep/75 hover:bg-white cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {/* Template Selector Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {templates.map((tpl) => {
              const isActive = tpl.id === activeTemplate?.id
              const isRenaming = renamingId === tpl.id

              if (isRenaming) {
                return (
                  <div
                    key={tpl.id}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-gold px-2 py-1"
                  >
                    <input
                      type="text"
                      value={renameText}
                      onChange={(e) => setRenameText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveRename(tpl.id)
                        if (e.key === 'Escape') setRenamingId(null)
                      }}
                      autoFocus
                      className="text-xs font-body px-1.5 py-0.5 w-36 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveRename(tpl.id)}
                      className="text-emerald-700 hover:text-emerald-900 p-0.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )
              }

              return (
                <div
                  key={tpl.id}
                  className={`inline-flex items-center rounded-xl border transition-all ${
                    isActive
                      ? 'bg-emerald-deep text-gold border-gold/60 shadow-sm'
                      : 'bg-cream/80 text-emerald-deep/85 border-emerald-deep/15 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTemplateId(tpl.id)}
                    className="px-3.5 py-2 font-body text-xs font-semibold cursor-pointer"
                  >
                    {tpl.label}
                  </button>
                  <button
                    type="button"
                    title="Ubah nama template"
                    onClick={() => {
                      setRenamingId(tpl.id)
                      setRenameText(tpl.label)
                    }}
                    className={`pr-1.5 py-2 opacity-65 hover:opacity-100 cursor-pointer ${
                      isActive ? 'text-gold' : 'text-emerald-deep'
                    }`}
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  {templates.length > 1 && (
                    <button
                      type="button"
                      title="Hapus template"
                      onClick={() => handleDeleteTemplate(tpl.id)}
                      className={`pr-2.5 py-2 opacity-60 hover:opacity-100 hover:text-red-400 cursor-pointer ${
                        isActive ? 'text-cream' : 'text-emerald-deep'
                      }`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Active Template Editor */}
          {activeTemplate && (
            <textarea
              rows={7}
              value={activeTemplate.text}
              onChange={(e) => {
                const newVal = e.target.value
                setTemplates((prev) =>
                  prev.map((t) => (t.id === activeTemplate.id ? { ...t, text: newVal } : t)),
                )
              }}
              placeholder="Tulis teks pesan global di sini... Seluruh tombol WA di bawah otomatis memakai isi pesan ini."
              className="w-full rounded-xl border border-emerald-deep/20 bg-white px-4 py-3 text-sm font-body leading-relaxed focus:outline-none focus:border-gold mb-4"
            />
          )}

          {/* Switch Mode WA */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-deep/10">
            <span className="font-body text-xs text-emerald-deep/65">
              Mode buka tautan WhatsApp:
            </span>
            <div className="inline-flex items-center rounded-xl bg-emerald-deep/10 p-1">
              <button
                type="button"
                onClick={() => setWaOpenMode('web')}
                className={`px-3 py-1.5 rounded-lg font-body text-xs font-semibold transition-colors cursor-pointer ${
                  waOpenMode === 'web'
                    ? 'bg-emerald-deep text-cream shadow-sm'
                    : 'text-emerald-deep/70 hover:text-emerald-deep'
                }`}
              >
                WA Web Laptop (Langsung Chat)
              </button>
              <button
                type="button"
                onClick={() => setWaOpenMode('app')}
                className={`px-3 py-1.5 rounded-lg font-body text-xs font-semibold transition-colors cursor-pointer ${
                  waOpenMode === 'app'
                    ? 'bg-emerald-deep text-cream shadow-sm'
                    : 'text-emerald-deep/70 hover:text-emerald-deep'
                }`}
              >
                Aplikasi WA / HP (wa.me)
              </button>
            </div>
          </div>
        </div>

        {/* Step 2: Paste Nomor WA / Database */}
        <div className="bg-white/85 border border-emerald-deep/15 rounded-2xl p-5 sm:p-7 shadow-sm mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-emerald-deep">
                2. Paste Daftar Nomor WhatsApp
              </h2>
              <p className="font-body text-xs text-emerald-deep/65">
                Cukup paste kolom <strong>Nomor WA saja</strong> (1 nomor per baris), atau paste
                beserta Nama/Bisnis dari Excel/Sheets.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 rounded-lg border border-emerald-deep/25 bg-cream/60 text-emerald-deep font-body text-xs font-semibold uppercase tracking-wider px-4 py-2 hover:bg-emerald-deep/5 transition-colors cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-gold" />
              Upload .CSV / .TXT
              <input
                type="file"
                accept=".csv,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          <textarea
            rows={4}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={
              'Paste daftar nomor WA langsung di sini:\n081234567890\n085711223344\n\nAtau pakai nama (opsional):\nBapak Ahmad | 081234567890'
            }
            className="w-full rounded-xl border border-emerald-deep/20 bg-white px-4 py-3 text-sm font-body mb-3 focus:outline-none focus:border-gold"
          />

          <div className="flex flex-wrap items-center gap-2.5 pb-5 border-b border-emerald-deep/10 mb-5">
            <button
              type="button"
              onClick={handleImportReplace}
              disabled={!bulkText.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-deep text-cream font-body text-xs font-semibold uppercase tracking-wider px-5 py-2.5 hover:bg-emerald-dark disabled:opacity-45 transition-colors cursor-pointer"
            >
              Muat &amp; Ganti Daftar ({parseContactsText(bulkText).length} Nomor)
            </button>
            <button
              type="button"
              onClick={handleImportAppend}
              disabled={!bulkText.trim()}
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-deep/25 text-emerald-deep font-body text-xs font-semibold uppercase tracking-wider px-4 py-2.5 hover:bg-emerald-deep/5 disabled:opacity-45 transition-colors cursor-pointer"
            >
              + Tambahkan ke Daftar Sekarang
            </button>
          </div>

          {/* Quick Single Add */}
          <div className="grid sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-5">
              <label className="block font-body text-[11px] font-semibold text-emerald-deep/70 mb-1">
                Tambah 1 Nomor WhatsApp
              </label>
              <input
                type="tel"
                value={singleWa}
                onChange={(e) => setSingleWa(e.target.value)}
                placeholder="081234567890"
                className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-body"
              />
            </div>
            <div className="sm:col-span-6">
              <label className="block font-body text-[11px] font-semibold text-emerald-deep/70 mb-1">
                Catatan / Nama (Opsional)
              </label>
              <input
                type="text"
                value={singleName}
                onChange={(e) => setSingleName(e.target.value)}
                placeholder="Opsional (misal: Alumni Webinar)"
                className="w-full rounded-lg border border-emerald-deep/20 bg-white px-3 py-2 text-sm font-body"
              />
            </div>
            <div className="sm:col-span-1">
              <button
                type="button"
                onClick={handleAddSingle}
                title="Tambah Nomor"
                className="w-full rounded-lg bg-gold text-emerald-deep font-body text-xs font-bold py-2.5 flex items-center justify-center hover:bg-gold/90 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Step 3: Filter, Progress & Contact Button Grid */}
        <div className="space-y-4">
          <div className="bg-[#091c36] text-cream rounded-2xl p-4 sm:p-5 border border-gold/40 flex flex-wrap items-center justify-between gap-4 shadow-md">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3.5 py-1.5 rounded-full font-body text-xs font-semibold cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-gold text-emerald-deep'
                    : 'bg-cream/10 text-cream/80 hover:bg-cream/20'
                }`}
              >
                Semua ({stats.total})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('pending')}
                className={`px-3.5 py-1.5 rounded-full font-body text-xs font-semibold cursor-pointer ${
                  statusFilter === 'pending'
                    ? 'bg-gold text-emerald-deep'
                    : 'bg-cream/10 text-cream/80 hover:bg-cream/20'
                }`}
              >
                Belum Dichat ({stats.pending})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('done')}
                className={`px-3.5 py-1.5 rounded-full font-body text-xs font-semibold cursor-pointer ${
                  statusFilter === 'done'
                    ? 'bg-gold text-emerald-deep'
                    : 'bg-cream/10 text-cream/80 hover:bg-cream/20'
                }`}
              >
                Sudah Diklik ({stats.done})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {contacts.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={downloadStatusCsv}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cream/10 hover:bg-cream/20 border border-gold/30 px-3 py-1.5 font-body text-xs font-semibold text-gold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export Rekap CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Reset semua tanda Sudah Diklik menjadi Belum Dichat?')) {
                        setContacts((prev) => prev.map((c) => ({ ...c, contactedAt: undefined })))
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cream/10 hover:bg-cream/20 px-3 py-1.5 font-body text-xs text-cream/80 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Centang
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-gold absolute left-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor WA, nama, atau catatan..."
              className="w-full rounded-xl bg-white border border-emerald-deep/15 pl-10 pr-4 py-2.5 text-sm font-body focus:outline-none focus:border-gold"
            />
          </div>

          {filteredContacts.length === 0 ? (
            <div className="rounded-2xl bg-white/80 border border-emerald-deep/15 p-8 text-center">
              <ClipboardList className="w-8 h-8 text-gold mx-auto mb-2" />
              <p className="font-display text-lg font-bold text-emerald-deep">
                Belum ada nomor di daftar
              </p>
              <p className="font-body text-xs text-emerald-deep/65 mt-1">
                Paste daftar nomor WhatsApp di kotak Langkah 2 di atas untuk memunculkan tombol
                chat.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredContacts.map((contact, idx) => {
                const waHref = buildWhatsappHref(contact)
                const renderedMsg = getMessageText(contact)
                const isDone = Boolean(contact.contactedAt)

                return (
                  <div
                    key={contact.id}
                    className={`rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3.5 shadow-sm ${
                      isDone
                        ? 'bg-emerald-50/75 border-emerald-500/40'
                        : 'bg-white border-emerald-deep/15'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-body text-[11px] font-semibold ${
                            isDone
                              ? 'bg-emerald-600/15 text-emerald-800'
                              : 'bg-gold/20 text-emerald-deep'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              Sudah Diklik · {contact.contactedAt}
                            </>
                          ) : (
                            `#${idx + 1} · Belum Dichat`
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            setContacts((prev) => prev.filter((c) => c.id !== contact.id))
                          }
                          aria-label="Hapus kontak"
                          className="text-emerald-deep/40 hover:text-red-600 p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="font-mono text-base font-bold text-emerald-deep break-all">
                        {contact.whatsapp || 'Nomor belum diisi'}
                      </p>
                      {(contact.name || contact.org) && (
                        <p className="font-body text-xs text-emerald-deep/70 mt-1 break-words">
                          {[contact.name, contact.org].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      {waHref ? (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => markAsContacted(contact.id)}
                          className={`w-full inline-flex items-center justify-center gap-2 rounded-xl font-body text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors ${
                            isDone
                              ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                              : 'bg-[#153661] hover:bg-[#0e2747] text-cream'
                          }`}
                        >
                          <MessageCircle className="w-4 h-4 text-gold" />
                          {isDone ? 'Buka Chat WA Lagi' : 'Buka Chat WhatsApp'}
                          <ExternalLink className="w-3 h-3 opacity-75" />
                        </a>
                      ) : (
                        <div className="w-full rounded-xl bg-red-50 text-red-600 font-body text-xs text-center py-2">
                          Nomor WA kosong / tidak valid
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(`msg-${contact.id}`, renderedMsg)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-deep/20 px-2.5 py-1.5 font-body text-[11px] font-semibold text-emerald-deep hover:bg-emerald-deep/5 transition-colors cursor-pointer"
                        >
                          {copiedId === `msg-${contact.id}` ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-700" />
                              Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-gold" />
                              Copy Pesan
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleContacted(contact.id)}
                          className="inline-flex items-center justify-center rounded-lg border border-emerald-deep/20 px-2.5 py-1.5 font-body text-[11px] font-semibold text-emerald-deep/75 hover:bg-emerald-deep/5 transition-colors cursor-pointer"
                        >
                          {isDone ? 'Tandai Belum' : 'Tandai Sudah'}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
