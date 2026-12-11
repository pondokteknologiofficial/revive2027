export interface NetworkingGuest {
  id: string
  gender: 'male' | 'female'
  name: string
  org: string
  whatsapp: string
}

/**
 * Daftar peserta hadir untuk Direktori Relasi (Business Networking)
 * Road to REVIVE — Exclusive Entrepreneur Gathering (Sekar Kedhaton, 11 Desember 2026).
 * Urutan dikelompokkan: Peserta Putra (Bapak) terlebih dahulu, dilanjutkan Peserta Putri (Ibu).
 */
export const NETWORKING_GUESTS: NetworkingGuest[] = [
  // === PESERTA PUTRA (BAPAK) ===
  {
    id: 'ng-m-1',
    gender: 'male',
    name: 'Bapak Muhammad Luthfi',
    org: 'BSI',
    whatsapp: '0811267893',
  },
  {
    id: 'ng-m-2',
    gender: 'male',
    name: 'Bapak Taufiq Ainun',
    org: 'Hamroh',
    whatsapp: '081215096793',
  },
  {
    id: 'ng-m-3',
    gender: 'male',
    name: 'Bapak Riski Indriananta',
    org: 'Suzuki Mobil',
    whatsapp: '08122654586',
  },
  {
    id: 'ng-m-4',
    gender: 'male',
    name: 'Bapak Lugas Syllabus',
    org: 'Silabus Dunia',
    whatsapp: '081228952339',
  },
  {
    id: 'ng-m-5',
    gender: 'male',
    name: 'Bapak Edi Haryogya',
    org: 'BSI prioritas',
    whatsapp: '08125509594',
  },
  {
    id: 'ng-m-6',
    gender: 'male',
    name: 'Bapak Arifin',
    org: 'Arifin Masruri Counsulty',
    whatsapp: '081327660272',
  },
  {
    id: 'ng-m-7',
    gender: 'male',
    name: 'Bapak Zulkarnain',
    org: 'Percetakan - Astaga Ticket',
    whatsapp: '081339746946',
  },
  {
    id: 'ng-m-8',
    gender: 'male',
    name: 'Bapak Maulana',
    org: 'Pia Story',
    whatsapp: '081380115315',
  },
  {
    id: 'ng-m-9',
    gender: 'male',
    name: 'Bapak Taufiq',
    org: 'Dini Mediapro',
    whatsapp: '081904089999',
  },
  {
    id: 'ng-m-10',
    gender: 'male',
    name: 'Bapak Wildan Salim',
    org: 'Fadkhera',
    whatsapp: '082133351989',
  },
  {
    id: 'ng-m-11',
    gender: 'male',
    name: 'Bapak Anto Fitrah',
    org: 'Suplyer Kebab',
    whatsapp: '082244428180',
  },
  {
    id: 'ng-m-12',
    gender: 'male',
    name: 'Bapak Ahadian',
    org: 'Muslim Biker',
    whatsapp: '082323377775',
  },
  {
    id: 'ng-m-13',
    gender: 'male',
    name: 'Bapak Beni',
    org: 'Suzuki',
    whatsapp: '08562938002',
  },
  {
    id: 'ng-m-14',
    gender: 'male',
    name: 'Bapak Anggoro',
    org: 'Suzuki',
    whatsapp: '087845679131',
  },
  {
    id: 'ng-m-15',
    gender: 'male',
    name: 'Bapak Hanafi',
    org: 'UMKM Sleman',
    whatsapp: '08994538078',
  },

  // === PESERTA PUTRI (IBU) ===
  {
    id: 'ng-f-1',
    gender: 'female',
    name: 'Ibu Tini Pariyantini',
    org: 'Rumah Ayam Betutu Hj. Bu Tini',
    whatsapp: '0811387500',
  },
  {
    id: 'ng-f-2',
    gender: 'female',
    name: 'Ibu Pipit',
    org: 'Pizza Gaza',
    whatsapp: '0811967505',
  },
  {
    id: 'ng-f-3',
    gender: 'female',
    name: 'Ibu Aprilia',
    org: 'Hanbytte',
    whatsapp: '081212597116',
  },
  {
    id: 'ng-f-4',
    gender: 'female',
    name: 'Ibu Rismi',
    org: 'Percetakan - Jeeper Merchendice',
    whatsapp: '081228893698',
  },
  {
    id: 'ng-f-5',
    gender: 'female',
    name: 'Ibu Ika Yunitasari',
    org: 'Prioritas BSI',
    whatsapp: '08123753432',
  },
  {
    id: 'ng-f-6',
    gender: 'female',
    name: 'Ibu Leni',
    org: 'UMKM Sleman (Pempek)',
    whatsapp: '081271373777',
  },
  {
    id: 'ng-f-7',
    gender: 'female',
    name: 'Ibu Wiwiek',
    org: 'Nasabah BSI',
    whatsapp: '081351229193',
  },
  {
    id: 'ng-f-8',
    gender: 'female',
    name: 'Ibu Mina Rahmawati',
    org: 'Kos ndalem Syafana',
    whatsapp: '081370362442',
  },
  {
    id: 'ng-f-9',
    gender: 'female',
    name: 'Ibu Ana Sumara',
    org: 'Salimah',
    whatsapp: '08156168015',
  },
  {
    id: 'ng-f-10',
    gender: 'female',
    name: 'Ibu Oldyana',
    org: 'Arminareka',
    whatsapp: '081567744776',
  },
  {
    id: 'ng-f-11',
    gender: 'female',
    name: 'Ibu Wiwin',
    org: 'Puji Batik',
    whatsapp: '08175424480',
  },
  {
    id: 'ng-f-12',
    gender: 'female',
    name: 'Ibu Tini',
    org: 'Griya Pantas',
    whatsapp: '0818918822',
  },
  {
    id: 'ng-f-13',
    gender: 'female',
    name: 'Ibu Dessy Fajarrini',
    org: 'Kuliner',
    whatsapp: '082137467271',
  },
  {
    id: 'ng-f-14',
    gender: 'female',
    name: 'Ibu Eva',
    org: 'Guest House Al-Biru',
    whatsapp: '082312316100',
  },
  {
    id: 'ng-f-15',
    gender: 'female',
    name: 'Ibu Novelanda',
    org: 'Piastory',
    whatsapp: '085166462975',
  },
  {
    id: 'ng-f-16',
    gender: 'female',
    name: 'Ibu Ratna',
    org: 'Al-Madinah (Host Of Amira Sub Kolang kaling Mandu)',
    whatsapp: '085228139686',
  },
  {
    id: 'ng-f-17',
    gender: 'female',
    name: 'Ibu Septiana',
    org: 'Sekar Kedhaton',
    whatsapp: '085228974242',
  },
  {
    id: 'ng-f-18',
    gender: 'female',
    name: 'Ibu Sri Rejeki',
    org: 'GVI Tours',
    whatsapp: '085643110409',
  },
  {
    id: 'ng-f-19',
    gender: 'female',
    name: 'Ibu Alfa',
    org: 'Arminareka',
    whatsapp: '085866117963',
  },
  {
    id: 'ng-f-20',
    gender: 'female',
    name: 'Ibu Endah Nooryanti',
    org: 'Kuliner',
    whatsapp: '085878623415',
  },
  {
    id: 'ng-f-21',
    gender: 'female',
    name: 'Ibu Srimulat',
    org: 'BSI Prioritas (Soto)',
    whatsapp: '087838279220',
  },
  {
    id: 'ng-f-22',
    gender: 'female',
    name: 'Ibu Elly Farhanah',
    org: 'Kuliner',
    whatsapp: '08976239312',
  },
  {
    id: 'ng-f-23',
    gender: 'female',
    name: 'Ibu Wikan',
    org: 'Transportasi : Kak Jemput',
    whatsapp: '08112633035',
  },
  {
    id: 'ng-f-24',
    gender: 'female',
    name: 'Ibu Diana',
    org: 'Kayi Glamping',
    whatsapp: '',
  },
  {
    id: 'ng-f-25',
    gender: 'female',
    name: 'Ibu Zulfina',
    org: 'Camilan Danesh',
    whatsapp: '',
  },
  {
    id: 'ng-f-26',
    gender: 'female',
    name: 'Ibu Annisa',
    org: 'Camilan Danesh',
    whatsapp: '',
  },
  {
    id: 'ng-f-27',
    gender: 'female',
    name: 'Ibu Sari',
    org: 'Yukitako',
    whatsapp: '',
  },
  {
    id: 'ng-f-28',
    gender: 'female',
    name: 'Ibu Yuniati Anida',
    org: 'Bisnis Kecombrang',
    whatsapp: '',
  },
]

/**
 * Normalisasi nomor WhatsApp Indonesia ke format internasional `62...` untuk tautan wa.me.
 */
export function formatWhatsappNumberForLink(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('62')) return digits
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  if (digits.startsWith('8')) return `62${digits}`
  return digits
}

export function buildNetworkingWhatsappHref(guest: Pick<NetworkingGuest, 'name' | 'whatsapp'>): string {
  const phone = formatWhatsappNumberForLink(guest.whatsapp)
  if (!phone) return ''
  const message = `Assalamu'alaikum ${guest.name}, saya sesama peserta Exclusive Entrepreneur Gathering Road to REVIVE di Sekar Kedhaton hari ini. Senang sekali bisa bersilaturahmi dan berjejaring bersama!`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
