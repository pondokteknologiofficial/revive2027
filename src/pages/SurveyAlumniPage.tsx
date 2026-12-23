import { Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { SurveyShell } from '../components/SurveyShell'
import { submitSurveyToSheets } from '../data/surveys'

const PRA_EVENTS = [
  'Webinar Series Road to REVIVE',
  'Entrepreneur Gathering #1 (11 Des · Sekar Kedhaton)',
  'Entrepreneur Gathering #2 (18 Des · Bisnis Berkah, Rezeki Berlimpah)',
  'Dauroh Barakah in Business',
  'Lebih dari 1 Acara Pra-Event',
]

const UNDERSTANDING_LEVELS = [
  'Sudah sangat paham konsep & tujuannya',
  'Sudah cukup paham garis besarnya',
  'Baru tahu sekilas, ingin mendalami',
  'Belum memahami secara utuh',
]

const CHALLENGE_TAGS = [
  'Penjualan & Pemasaran',
  'Arus Kas & Piutang',
  'Stok & Biaya Operasional',
  'Tata Kelola & Tim/SDM',
  'Permodalan & Prinsip Muamalah',
]

const INTEREST_LEVELS = [
  'Sangat Berminat Hadir (30 Jan 2027)',
  'Tertarik, Perlu Info Detail & Benefit',
  'Masih Mempertimbangkan',
  'Belum Berkesempatan Kali Ini',
]

export function SurveyAlumniPage() {
  const [name, setName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [attendedEvent, setAttendedEvent] = useState(PRA_EVENTS[0])
  const [testimonial, setTestimonial] = useState('')
  const [understanding, setUnderstanding] = useState(UNDERSTANDING_LEVELS[0])
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([])
  const [challengeDetail, setChallengeDetail] = useState('')
  const [hopes, setHopes] = useState('')
  const [interest, setInterest] = useState(INTEREST_LEVELS[0])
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
    if (!name.trim() || !businessName.trim() || !whatsapp.trim() || !testimonial.trim() || !hopes.trim()) {
      setError('Mohon lengkapi seluruh kolom bertanda wajib terlebih dahulu.')
      return
    }
    if (selectedChallenges.length === 0 && !challengeDetail.trim()) {
      setError('Mohon pilih minimal 1 tantangan bisnis atau tuliskan keresahan usaha Anda.')
      return
    }

    setError('')
    setSubmitting(true)
    const timestamp = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
    const challengeSummary = [
      selectedChallenges.join(', '),
      challengeDetail.trim() ? `Catatan: ${challengeDetail.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ')

    try {
      await submitSurveyToSheets({
        sheetName: 'Alumni Pra-Event',
        timestamp,
        headers: [
          'Waktu Isi',
          'Nama Lengkap',
          'Bisnis / Organisasi',
          'No. WhatsApp',
          'Pra-Event Diikuti',
          'Testimoni & Kesan',
          'Pemahaman REVIVE',
          'Tantangan & Keresahan Bisnis',
          'Harapan untuk REVIVE',
          'Ketertarikan Ikut REVIVE #3',
        ],
        row: [
          timestamp,
          name.trim(),
          businessName.trim(),
          whatsapp.trim(),
          attendedEvent,
          testimonial.trim(),
          understanding,
          challengeSummary || '-',
          hopes.trim(),
          interest,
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
      badge="Khusus Alumni Pra-Event REVIVE"
      title="Refleksi, Masukan & Harapan Anda untuk REVIVE #3"
      subtitle="Jazakumullahu khairan telah membersamai rangkaian Road to REVIVE (Webinar & Gathering). Masukan berharga dari Bapak/Ibu membantu kami menghadirkan REVIVE #3 yang semakin berdampak bagi pertumbuhan bisnis Anda."
      submitted={submitted}
      thankYouTitle="Jazakumullahu Khairan atas Masukannya!"
      thankYouParagraphs={[
        `Terima kasih, ${name || 'Bapak/Ibu'}. Testimoni, tantangan bisnis, dan harapan Anda telah tercatat oleh tim Shafiyah Preneur.`,
        'Semoga setiap langkah pembenahan usaha yang kita ikhtiarkan senantiasa diberkahi dan menjadi bagian dari pertemuan penuh nilai di REVIVE #3 nanti.',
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
              placeholder="Contoh: Bpk. Ahmad / Ibu Sari"
              required
              className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
              Nama Bisnis / Organisasi <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Contoh: PT Berkah Jaya / Kuliner Jogja"
              required
              className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
            No. WhatsApp Aktif <span className="text-red-500">*</span>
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

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-2">
            1. Rangkaian Pra-Event yang Pernah Diikuti <span className="text-red-500">*</span>
          </label>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {PRA_EVENTS.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() => setAttendedEvent(item)}
                className={`text-left rounded-xl px-4 py-3 font-body text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  idx === PRA_EVENTS.length - 1 ? 'sm:col-span-2' : ''
                } ${
                  attendedEvent === item
                    ? 'bg-emerald-deep text-gold border-emerald-deep shadow-sm font-semibold'
                    : 'bg-white text-emerald-deep/85 border-emerald-deep/15 hover:border-gold'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
            2. Testimoni &amp; Insight Paling Berkesan <span className="text-red-500">*</span>
          </label>
          <p className="font-body text-xs text-emerald-deep/60 mb-2">
            Apa hal paling bermanfaat atau berkesan yang Bapak/Ibu dapatkan dari acara pra-event
            kemarin?
          </p>
          <textarea
            rows={3}
            value={testimonial}
            onChange={(e) => setTestimonial(e.target.value)}
            placeholder="Tuliskan kesan atau pembelajaran paling relevan bagi bisnis Anda..."
            required
            className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-2">
            3. Sejauh Mana Memahami Konsep REVIVE #3? <span className="text-red-500">*</span>
          </label>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {UNDERSTANDING_LEVELS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setUnderstanding(item)}
                className={`text-left rounded-xl px-4 py-3 font-body text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  understanding === item
                    ? 'bg-emerald-deep text-gold border-emerald-deep shadow-sm font-semibold'
                    : 'bg-white text-emerald-deep/85 border-emerald-deep/15 hover:border-gold'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
            4. Tantangan &amp; Keresahan Bisnis Saat Ini <span className="text-red-500">*</span>
          </label>
          <p className="font-body text-xs text-emerald-deep/60 mb-2.5">
            Pilih satu atau beberapa kendala utama yang paling dirasakan saat ini:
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
            placeholder="Ceritakan singkat tantangan spesifik di bisnis Anda (opsional bila sudah memilih di atas)..."
            className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-2.5 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-1.5">
            5. Harapan Anda untuk Acara REVIVE #3 <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            value={hopes}
            onChange={(e) => setHopes(e.target.value)}
            placeholder="Materi, solusi, atau relasi seperti apa yang paling Anda harapkan dari REVIVE #3?"
            required
            className="w-full rounded-xl bg-white border border-emerald-deep/20 px-4 py-3 text-sm font-body text-emerald-deep focus:outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="block font-body text-xs font-bold uppercase tracking-wider text-emerald-deep/80 mb-2">
            6. Ketertarikan Mengikuti Puncak REVIVE #3 <span className="text-red-500">*</span>
          </label>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {INTEREST_LEVELS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setInterest(item)}
                className={`text-left rounded-xl px-4 py-3 font-body text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  interest === item
                    ? 'bg-emerald-deep text-gold border-emerald-deep shadow-sm font-semibold'
                    : 'bg-white text-emerald-deep/85 border-emerald-deep/15 hover:border-gold'
                }`}
              >
                {item}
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
              Kirim Testimoni &amp; Masukan
            </>
          )}
        </button>
      </form>
    </SurveyShell>
  )
}
