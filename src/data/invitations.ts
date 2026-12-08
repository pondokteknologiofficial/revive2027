export interface InvitationConfig {
  organizerLabel: string
  eyebrow: string
  title: string
  subtitle: string
  dateISO: string
  dateDisplay: string
  timeDisplay: string
  venue: string
  venueRoom: string
  address: string
  mapsQuery: string
  mapsLink: string
  activities: string[]
  openingTitle: string
  openingText: string
  thanksTitle: string
  thanksText: string
  rsvpWhatsapp?: string
  rsvpEndpoint?: string
  coverImage?: string
  venueImage?: string
  revivePosterImage?: string
}

/**
 * Preset acara default untuk URL singkat:
 * contoh: https://shafiyahpreneur.com/e-invitation/ryan-firmansyah
 * atau dengan organisasi: ?org=Pondok+Teknologi
 */
export const DEFAULT_INVITATION: InvitationConfig = {
  organizerLabel: 'SHAFIYAH PRENEUR',
  eyebrow: 'ROAD TO REVIVE',
  title: 'Exclusive Entrepreneur Gathering',
  subtitle: 'Intimate Gathering, Sharing Session & Business Networking',
  dateISO: '2026-12-11T15:00:00+07:00',
  dateDisplay: 'Jumat, 11 Desember 2026',
  timeDisplay: '15.00–17.30 WIB',
  venue: 'Sekar Kedhaton Yogyakarta',
  venueRoom: 'Ballroom',
  address:
    'Jl. Tegal Gendu No.28, Prenggan, Kec. Kotagede, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55173',
  mapsQuery: 'Sekar Kedhaton Restaurant Yogyakarta',
  mapsLink: 'https://maps.google.com/?q=Sekar+Kedhaton+Restaurant+Yogyakarta',
  activities: ['Early Dinner', 'Sharing Session', 'Financing Insight', 'Networking'],
  openingTitle: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
  openingText:
    'Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta’ala, kami mengundang Bapak/Ibu/Saudara/i untuk berkenan hadir dalam rangkaian acara Road to REVIVE: Exclusive Entrepreneur Gathering. Sebuah ruang silaturahmi hangat untuk mempererat ukhuwah, berbagi wawasan bisnis, dan bertumbuh bersama ekosistem pengusaha Muslim.',
  thanksTitle: 'Terima Kasih & Harapan Kehadiran',
  thanksText:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu berkenan meluangkan waktu untuk hadir dan menjadi bagian dari pertemuan penuh keberkahan ini. Atas perhatian dan kehadirannya, kami ucapkan jazakumullahu khairan katsiran.',
  rsvpWhatsapp: '',
  /**
   * Tempel URL Web App Google Apps Script di sini agar seluruh konfirmasi Hadir / Tidak Hadir
   * masuk otomatis ke Google Sheets Anda.
   */
  rsvpEndpoint:
    'https://script.google.com/macros/s/AKfycbzYjAdRdE5AHhtoIKBuFOXygdy60X9tCJXPhzZEGwHaul2zM7spcXhyijMsghZppqM4/exec',
  coverImage: '/images/gathering-sekar-kedhaton.jpg',
  venueImage: '/images/sekar-kedhaton-venue.jpg',
  revivePosterImage: '/images/poster-revive-utama.jpg',
}

export function formatGuestFromSlug(slug?: string): string {
  if (!slug) return 'Tamu Undangan'
  const decoded = decodeURIComponent(slug).trim()
  if (!decoded) return 'Tamu Undangan'

  // Replace hyphens/underscores with spaces and title-case words while preserving short punctuation
  return decoded
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => {
      if (!word) return word
      // Keep uppercase abbreviations like PT, CV, SH, MA, Dr.
      if (word === word.toUpperCase() && word.length <= 4) return word
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')
}

export function encodeInvitationPayload(config: Partial<InvitationConfig>): string {
  const json = JSON.stringify(config)
  const bytes = new TextEncoder().encode(json)
  let binary = ''
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeInvitationPayload(encoded: string): Partial<InvitationConfig> | null {
  try {
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    while (base64.length % 4) {
      base64 += '='
    }
    const binary = atob(base64)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    const json = new TextDecoder().decode(bytes)
    const parsed = JSON.parse(json) as Partial<InvitationConfig>
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}
