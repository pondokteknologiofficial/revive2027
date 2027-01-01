import { ARTICLES, type Article } from './articles'
import { FAQ_ITEMS } from './faq'
import { EVENT_MC, SPEAKERS } from './homeData'
import { SITE_CONFIG } from './siteConfig'

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_CONFIG.siteUrl}${normalized}`
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Shafiyah Preneur',
    url: SITE_CONFIG.siteUrl,
    logo: absoluteUrl('/images/shafiyah-preneur-ig.png'),
    email: SITE_CONFIG.contactEmail,
    parentOrganization: {
      '@type': 'Organization',
      name: "Majelis Ta'lim Shafiyah Shalehah",
    },
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.communityUrl],
  }
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'REVIVE #3 — Bertahan, Berbenah, Bertumbuh | Shafiyah Preneur',
    url: SITE_CONFIG.siteUrl,
    inLanguage: 'id-ID',
    publisher: {
      '@type': 'Organization',
      name: 'Shafiyah Preneur',
    },
  }
}

export function buildEventSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BusinessEvent',
    name: 'REVIVE #3 — Bertahan, Berbenah, Bertumbuh',
    description:
      'Workshop Pengusaha Muslim & Muslimah: Strategi Pengusaha Muslim Menghadapi Tekanan Ekonomi dan Menguatkan Usaha melalui evaluasi kondisi usaha, prinsip muamalah, literasi keuangan syariah, dan penyusunan 30-Day Action Plan.',
    startDate: '2027-01-30T08:00:00+07:00',
    endDate: '2027-01-30T17:00:00+07:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: 'id-ID',
    image: [absoluteUrl('/images/hero-bg.jpg')],
    url: SITE_CONFIG.siteUrl,
    offers: [
      {
        '@type': 'Offer',
        name: 'Special Price Awal Tahun 2027 — Tiket Regular REVIVE #3 (25 Tiket Pertama)',
        price: '500000',
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
        url: SITE_CONFIG.ticketSpecialPriceUrl,
      },
      {
        '@type': 'Offer',
        name: 'Tiket Regular REVIVE #3 (Harga Normal)',
        price: '950000',
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
        url: SITE_CONFIG.ticketRegulerUrl,
      },
      {
        '@type': 'Offer',
        name: 'Tiket VIP REVIVE #3 (Harga Normal)',
        price: '1100000',
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
        url: SITE_CONFIG.ticketVipUrl,
      },
    ],
    location: {
      '@type': 'Place',
      name: SITE_CONFIG.venue,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Laksda Adisucipto No.81',
        addressLocality: 'Yogyakarta',
        addressRegion: 'DI Yogyakarta',
        addressCountry: 'ID',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Shafiyah Preneur, by Shafiyah Shalehah',
      url: SITE_CONFIG.siteUrl,
    },
    sponsor: [
      {
        '@type': 'Organization',
        name: 'Bank Syariah Indonesia (BSI)',
      },
    ],
    performer: [
      ...SPEAKERS.map((speaker) => ({
        '@type': 'Person',
        name: speaker.name,
        description: speaker.role,
      })),
      {
        '@type': 'Person',
        name: EVENT_MC.name,
        description: EVENT_MC.role,
      },
    ],
  }
}

export function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildArticleSchema(article: Article) {
  const articleUrl = absoluteUrl(`/informasi/${article.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [absoluteUrl(article.image)],
    articleSection: article.category,
    inLanguage: 'id-ID',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Shafiyah Preneur',
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Shafiyah Preneur',
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/images/shafiyah-preneur-ig.png'),
      },
    },
    url: articleUrl,
  }
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function buildArticleListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'REVIVE Insights & Updates — Informasi Resmi REVIVE #3',
    description:
      'Kumpulan artikel edukasi bisnis, prinsip muamalah, keuangan syariah, serta pengumuman resmi rangkaian Road to REVIVE dan REVIVE #3.',
    url: absoluteUrl('/informasi'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ARTICLES.map((article, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: absoluteUrl(`/informasi/${article.slug}`),
        name: article.title,
      })),
    },
  }
}
