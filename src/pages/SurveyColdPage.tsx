import { Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { SurveyShell } from '../components/SurveyShell'
import { submitSurveyToSheets } from '../data/surveys'

const BUSINESS_FIELDS = [
  'Kuliner / F&B',
  'Fashion & Muslimah',
  'Jasa & Konsultan',
  'Perdagangan / Retail',
  'Properti / Konstruksi',
  'Pendidikan / Travel',
  'Lainnya',
]

const BUSINESS_STAGES = [
  'Baru Merintis (< 1 Tahun)',
  'UMKM Sedang Bertumbuh',
  'Usaha Stabil / Skala Menengah',
  'Usaha Besar / Multi-Cabang',
]

const REVENUE_LEVELS = [
  '< Rp10 Juta / bulan',
  'Rp10 Juta – Rp50 Juta / bulan',
  'Rp50 Juta – Rp250 Juta / bulan',
  '> Rp250 Juta / bulan',
  'Memilih tidak menyebutkan',
]

const CHALLENGE_TAGS = [
  'Stagnasi Penjualan & Persaingan Pasar',
  'Arus Kas, Stok & Piutang Macet',
  'Efisiensi Biaya & Operasional',
  'Tata Kelola Bisnis & SDM/Tim',
  'Pemahaman Muamalah & Permodalan Syariah',
]

const INVITATION_READINESS = [
  'Bersedia',
  'Boleh kirimkan info jadwalnya terlebih dahulu',
  'Belum dapat hadir dalam waktu dekat',
]

export function SurveyColdPage() {
  const [name, setName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [city, setCity] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [businessField, setBusinessField] = useState(BUSINESS_FIELDS[0])
  const [businessFieldCustom, setBusinessFieldCustom] = useState('')
  const [businessStage, setBusinessStage] = useState(BUSINESS_STAGES[1])
  const [revenueLevel, setRevenueLevel] = useState('') // Strictly optional
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([])
  const [challengeDetail, setChallengeDetail] = useState('')
  const [hopes, setHopes] = useState('')
  const [invitationReadiness, setInvitationReadiness] = useState(INVITATION_READINESS[0])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleChallenge = (tag: string) => {
    setSelectedChallenges((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    )
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !businessName.trim() || !city.trim() || !whatsapp.trim() || !hopes.trim()) {
      setError('Mohon lengkapi seluruh kolom bertanda wajib terlebih dahulu.')
      return
    }
    if (businessField === 'Lainnya' && !businessFieldCustom.trim()) {
      setError('Mohon tuliskan bidang usaha Anda pada kolom isian manual.')
      return
    }
    if (selectedChallenges.length === 0 && !challengeDetail.trim()) {
      setError('Mohon pilih minimal 1 tantangan bisnis atau tuliskan keresahan usaha Anda.')
      return
    }

    setError('')
    setSubmitting(true)
    const timestamp = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
    const submittedBusinessField = businessFieldCustom.trim()
      ? businessField === 'Lainnya'
        ? businessFieldCustom.trim()
        : `${businessField} (${businessFieldCustom.trim()})`
      : businessField
    const challengeSummary = [
      selectedChallenges.join(', '),
      challengeDetail.trim() ? `Catatan: ${challengeDetail.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ')

    try {
      await submitSurveyToSheets({
        sheetName: 'Riset Audiens Baru',
        timestamp,
        headers: [
          'Waktu Isi',
          'Nama Lengkap',
          'Nama Usaha / Bisnis',
          'Kota / Domisili',
          'No. WhatsApp',
          'Bidang Usaha',
          'Tahapan Bisnis',
          'Perkiraan Omzet (Opsional)',
          'Tantangan & Keresahan Bisnis',
          'Harapan Topik & Event',
          'Kesediaan Diundang Pra-Event',
        ],
        row: [
          timestamp,
          name.trim(),
          businessName.trim(),
          city.trim(),
          whatsapp.trim(),
          submittedBusinessField,
          businessStage,
          revenueLevel || 'Tidak diisi',
          challengeSummary || '-',
          hopes.trim(),
          invitationReadiness,
        ],
      })
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setError('Terjadi kendala jaringan. Silakan coba kirim ulang.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <SurveyShell
      badge="Dialog Pengusaha · Shafiyah Preneur"
      title="Berbagi Pandangan Seputar Perkembangan Usaha Anda"
      subtitle="Masukan singkat dari Bapak/Ibu membantu kami memahami tantangan nyata di lapangan, sehingga forum diskusi dan agenda REVIVE yang kami susun benar-benar menjawab kebutuhan pelaku usaha."
      submitted={submitted}
      thankYouTitle="Jazakumullahu Khairan, Terima Kasih!"
      thankYouParagraphs={[
        `Terima kasih, ${name || 'Bapak/Ibu'}. Masukan dan pandangan bisnis Anda telah tersimpan dengan aman.`,
        'Masukan Anda menjadi bahan berharga bagi kami dalam menyiapkan rangkaian forum diskusi, webinar, dan gathering pelaku usaha ke depan. Bila ingin mengenal agenda REVIVE #3 lebih dekat, silakan kunjungi halaman utama di bawah ini.',
      ]}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bpk. Fauzi / Ibu Nisa"
              required
              className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
              Nama Usaha / Bisnis <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Nama brand atau perusahaan Anda"
              required
              className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
              Kota / Domisili Usaha <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Contoh: Yogyakarta / Sleman"
              required
              className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
              No. WhatsApp (Untuk Undangan VIP) <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Contoh: 081234567890"
              required
              className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-2">
            1. Bidang Usaha Utama <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {BUSINESS_FIELDS.map((field) => (
              <button
                key={field}
                type="button"
                onClick={() => setBusinessField(field)}
                className={`rounded-xl px-3.5 py-2.5 font-body text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  businessField === field
                    ? 'bg-emerald-deep text-gold border-emerald-deep shadow-sm font-semibold'
                    : 'bg-white text-emerald-deep/85 border-emerald-deep/15 hover:border-gold'
                }`}
              >
                {field}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={businessFieldCustom}
            onChange={(e) => setBusinessFieldCustom(e.target.value)}
            placeholder={
              businessField === 'Lainnya'
                ? 'Tuliskan bidang usaha Anda secara spesifik...'
                : 'Atau tuliskan bidang usaha Anda secara manual (opsional)...'
            }
            required={businessField === 'Lainnya'}
            className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-2.5 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-2">
            2. Tahapan Bisnis Saat Ini <span className="text-red-500">*</span>
          </label>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {BUSINESS_STAGES.map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setBusinessStage(stage)}
                className={`text-left rounded-xl px-4 py-3 font-body text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  businessStage === stage
                    ? 'bg-emerald-deep text-gold border-emerald-deep shadow-sm font-semibold'
                    : 'bg-white text-emerald-deep/85 border-emerald-deep/15 hover:border-gold'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Revenue Level */}
        <div className="rounded-2xl bg-emerald-deep/[0.035] border border-emerald-deep/12 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label className="font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/85">
              3. Perkiraan Level Omzet Bulanan
            </label>
            <span className="px-2.5 py-0.5 rounded-full bg-gold/25 text-emerald-deep font-body text-[10px] font-bold uppercase tracking-wider">
              Opsional
            </span>
          </div>
          <p className="font-body text-xs text-emerald-deep/60 mb-3">
            Informasi ini hanya untuk pemetaan materi agar tepat sasaran (boleh dikosongkan bila
            kurang berkenan).
          </p>
          <div className="flex flex-wrap gap-2">
            {REVENUE_LEVELS.map((level) => {
              const active = revenueLevel === level
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setRevenueLevel(active ? '' : level)}
                  className={`rounded-xl px-3.5 py-2 font-body text-xs font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-deep text-gold border-emerald-deep font-semibold'
                      : 'bg-white text-emerald-deep/80 border-emerald-deep/15 hover:border-gold'
                  }`}
                >
                  {level}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
            4. Keresahan &amp; Tantangan Bisnis Saat Ini <span className="text-red-500">*</span>
          </label>
          <p className="font-body text-xs text-emerald-deep/60 mb-2.5">
            Pilih kendala yang paling ingin segera Anda temukan solusinya:
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {CHALLENGE_TAGS.map((tag) => {
              const active = selectedChallenges.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleChallenge(tag)}
                  className={`rounded-full px-3.5 py-2 font-body text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-deep text-gold border-emerald-deep'
                      : 'bg-white text-emerald-deep/80 border-emerald-deep/20 hover:border-gold'
                  }`}
                >
                  {active ? '✓ ' : '+ '}
                  {tag}
                </button>
              )
            })}
          </div>
          <textarea
            rows={2}
            value={challengeDetail}
            onChange={(e) => setChallengeDetail(e.target.value)}
            placeholder="Tambahkan detail kendala bisnis Anda bila ada (opsional)..."
            className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-2.5 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
            5. Harapan &amp; Topik Pembelajaran yang Dibutuhkan{' '}
            <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            value={hopes}
            onChange={(e) => setHopes(e.target.value)}
            placeholder="Jika menghadiri workshop/gathering pengusaha Muslim seperti REVIVE, ilmu atau solusi apa yang paling Anda harapkan?"
            required
            className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-2">
            6. Kesediaan Menerima Undangan Gathering / Webinar Selanjutnya{' '}
            <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            {INVITATION_READINESS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setInvitationReadiness(option)}
                className={`w-full text-left rounded-xl px-4 py-3 font-body text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  invitationReadiness === option
                    ? 'bg-emerald-deep text-gold border-emerald-deep shadow-sm font-semibold'
                    : 'bg-white text-emerald-deep/85 border-emerald-deep/15 hover:border-gold'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-body text-xs text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0a1b33] to-[#153661] text-cream font-body text-sm font-bold uppercase tracking-wider px-6 py-4 hover:brightness-110 disabled:opacity-60 transition-all shadow-lg cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 text-gold animate-spin" />
              Mengirim Masukan...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 text-gold" />
              Kirim Masukan
            </>
          )}
        </button>
      </form>
    </SurveyShell>
  )
}
