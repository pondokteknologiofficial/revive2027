import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const distDir = path.join(rootDir, 'dist')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function safeJsonLdScript(schemas) {
  return schemas
    .map((schema) => {
      const json = JSON.stringify(schema).replace(/</g, '\\u003c')
      return `<script type="application/ld+json" data-revive-seo="true">${json}</script>`
    })
    .join('\n    ')
}

function replaceOrInsertHeadMeta(html, { title, description, canonicalUrl, ogType, ogImageUrl, schemas }) {
  let out = html

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  )
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
  )

  out = out.replace(/<script type="application\/ld\+json"[\s\S]*?<\/script>/gi, '')
  if (schemas && schemas.length > 0) {
    out = out.replace('</head>', `    ${safeJsonLdScript(schemas)}\n  </head>`)
  }

  return out
}

const PRERENDER_CSS = `<style id="revive-prerender-style">
      .revive-ssr-shell, .revive-ssr-shell * { box-sizing: border-box; }
      .revive-ssr-shell { background: #f4f1ea; color: #0a1b33; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
      .revive-ssr-hero {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 5.5rem 1.5rem 4rem;
        color: #f4f1ea;
        background:
          linear-gradient(to bottom, rgba(5, 17, 33, 0.72), rgba(8, 26, 51, 0.58), rgba(5, 17, 33, 0.88)),
          url('/images/hero-bg.webp') center/cover no-repeat,
          #0a1b33;
      }
      @media (max-width: 767px) {
        .revive-ssr-hero {
          background:
            linear-gradient(to bottom, rgba(5, 17, 33, 0.72), rgba(8, 26, 51, 0.58), rgba(5, 17, 33, 0.88)),
            url('/images/hero-bg-mobile.webp') center/cover no-repeat,
            #0a1b33;
        }
      }
      .revive-ssr-hero .eyebrow {
        font-size: 0.75rem;
        letter-spacing: 0.25em;
        text-transform: uppercase;
        color: #ddb042;
        font-weight: 600;
        margin-bottom: 1rem;
      }
      .revive-ssr-hero h1 {
        font-family: 'Fraunces', Georgia, serif;
        font-size: clamp(2.4rem, 6vw, 4.5rem);
        font-weight: 700;
        line-height: 1.08;
        margin: 0 0 0.75rem;
        color: #f4f1ea;
      }
      .revive-ssr-hero .tagline {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.35rem, 3vw, 2.25rem);
        color: #ddb042;
        margin: 0 0 1.25rem;
      }
      .revive-ssr-hero .meta {
        max-width: 38rem;
        font-size: 0.95rem;
        line-height: 1.65;
        color: rgba(244, 241, 234, 0.85);
        margin: 0 auto 1.5rem;
      }
      .revive-ssr-hero .pill {
        display: inline-block;
        padding: 0.65rem 1.5rem;
        border-radius: 0.5rem;
        background: #ddb042;
        color: #0a1b33;
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        text-decoration: none;
      }
      .revive-ssr-page {
        min-height: 100vh;
        max-width: 52rem;
        margin: 0 auto;
        padding: 6.5rem 1.5rem 4rem;
        line-height: 1.7;
      }
      .revive-ssr-section {
        max-width: 56rem;
        margin: 0 auto;
        padding: 2.5rem 1.5rem;
        line-height: 1.7;
      }
      .revive-ssr-shell h2 {
        font-family: 'Fraunces', Georgia, serif;
        font-size: 1.55rem;
        font-weight: 700;
        color: #0a1b33;
        margin: 0 0 0.75rem;
      }
      .revive-ssr-page h1 {
        font-family: 'Fraunces', Georgia, serif;
        font-size: clamp(1.8rem, 4vw, 2.75rem);
        font-weight: 700;
        color: #0a1b33;
        margin: 0.5rem 0 1rem;
        line-height: 1.2;
      }
      .revive-ssr-shell ul, .revive-ssr-shell ol { padding-left: 1.25rem; margin: 0.75rem 0; }
      .revive-ssr-shell li { margin-bottom: 0.45rem; }
      .revive-ssr-shell p { margin: 0 0 0.85rem; }
      .revive-ssr-shell nav { font-size: 0.85rem; opacity: 0.75; margin-bottom: 1rem; }
      .revive-ssr-shell nav a { color: inherit; text-decoration: none; }
    </style>`

function injectRootSnapshot(html, bodyHtml) {
  const withStyle = html.replace('</head>', `    ${PRERENDER_CSS}\n  </head>`)
  return withStyle.replace(/<div id="root"><\/div>/i, `<div id="root"><div class="revive-ssr-shell">${bodyHtml}</div></div>`)
}

async function writeRouteHtml(routePath, htmlContent) {
  const cleanRoute = routePath.replace(/^\/+|\/+$/g, '')
  const targetDir = cleanRoute ? path.join(distDir, cleanRoute) : distDir
  await mkdir(targetDir, { recursive: true })
  await writeFile(path.join(targetDir, 'index.html'), htmlContent, 'utf8')
}

async function main() {
  const vite = await createServer({
    root: rootDir,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  })

  try {
    const [
      { ARTICLES },
      { FAQ_ITEMS },
      { EVENT_MC, LEARNING_SESSIONS, PHILOSOPHY_PILLARS, SPEAKERS, TAKE_HOME_ITEMS, WHO_SHOULD_JOIN },
      { SITE_CONFIG },
      { TERMS_SECTIONS },
      {
        absoluteUrl,
        buildArticleListSchema,
        buildArticleSchema,
        buildBreadcrumbSchema,
        buildEventSchema,
        buildFaqSchema,
        buildOrganizationSchema,
        buildWebsiteSchema,
      },
    ] = await Promise.all([
      vite.ssrLoadModule('/src/data/articles.ts'),
      vite.ssrLoadModule('/src/data/faq.ts'),
      vite.ssrLoadModule('/src/data/homeData.ts'),
      vite.ssrLoadModule('/src/data/siteConfig.ts'),
      vite.ssrLoadModule('/src/data/termsData.ts'),
      vite.ssrLoadModule('/src/data/seoSchemas.ts'),
    ])

    const baseUrl = SITE_CONFIG.siteUrl
    const todayIso = new Date().toISOString().slice(0, 10)

    // 1. robots.txt — explicitly allow search engines & AI crawlers, exclude hidden paths
    const robotsTxt = `# Official robots.txt for ${SITE_CONFIG.siteUrl}
User-agent: *
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: Googlebot
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: Bingbot
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: OAI-SearchBot
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: GPTBot
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: ChatGPT-User
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: PerplexityBot
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: ClaudeBot
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

User-agent: Google-Extended
Allow: /
Disallow: /e-invitation
Disallow: /e-invitation/
Disallow: /survei
Disallow: /survei/

Sitemap: ${baseUrl}/sitemap.xml
`

    // 2. sitemap.xml
    const staticUrls = [
      { loc: `${baseUrl}/`, changefreq: 'daily', priority: '1.0' },
      { loc: `${baseUrl}/landingpage`, changefreq: 'daily', priority: '0.95' },
      { loc: `${baseUrl}/informasi`, changefreq: 'daily', priority: '0.9' },
      { loc: `${baseUrl}/syarat-ketentuan`, changefreq: 'monthly', priority: '0.4' },
    ]
    const articleUrls = ARTICLES.map((article) => ({
      loc: `${baseUrl}/informasi/${article.slug}`,
      changefreq: 'weekly',
      priority: '0.8',
    }))

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticUrls, ...articleUrls]
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

    // 3. llms.txt — structured summary for Generative Engine Optimization (AI Search & Answer Engines)
    const llmsTxt = `# ${SITE_CONFIG.eventName} — ${SITE_CONFIG.tagline}

> ${SITE_CONFIG.subtitle}: ${SITE_CONFIG.pillarsLine}. Strategi Pengusaha Muslim Menghadapi Tekanan Ekonomi dan Menguatkan Usaha.

## Ringkasan Event Utama
- **Nama Acara:** ${SITE_CONFIG.eventName} — ${SITE_CONFIG.tagline} (${SITE_CONFIG.pillarsLine})
- **Penyelenggara:** ${SITE_CONFIG.organizer} (bagian dari Majelis Ta'lim Shafiyah Shalehah)
- **Mitra Resmi:** Bank Syariah Indonesia (BSI)
- **Tanggal & Waktu:** ${SITE_CONFIG.dayDisplay}, ${SITE_CONFIG.dateDisplay}, ${SITE_CONFIG.timeDisplay}
- **Lokasi:** ${SITE_CONFIG.fullVenue}
- **Target Peserta:** ${SITE_CONFIG.targetParticipants}
- **Status Website:** ${SITE_CONFIG.phase}
- **Special Price Regular (Special Awal Tahun 2027 · Khusus 25 Tiket Pertama · Rp500.000):** ${SITE_CONFIG.ticketSpecialPriceUrl}
- **Link Pembelian Tiket Regular (Harga Normal Rp950.000):** ${SITE_CONFIG.ticketRegulerUrl}
- **Link Pembelian Tiket VIP (Harga Normal Rp1.100.000):** ${SITE_CONFIG.ticketVipUrl}
- **Kontak Reservasi & Admin:** ${SITE_CONFIG.contactPhoneDisplay}
- **Instagram & Facebook:** ${SITE_CONFIG.instagramUrl} (${SITE_CONFIG.instagramHandle}) / FB: ${SITE_CONFIG.facebookHandle}
- **Program Community Partner:** Open Call for Association & Community Partner (Connected to Grow) — Reguler Special Price Rp749.000, VIP Special Price Rp899.000 (Admin WhatsApp: +62 857-2522-6455)

## Tiga Pilar Filosofi REVIVE
${PHILOSOPHY_PILLARS.map((p) => `- **${p.number}. ${p.english} (${p.indonesian}):** ${p.description}`).join('\n')}

## Empat Sesi Pembelajaran
${LEARNING_SESSIONS.map((s) => `- **${s.code} — ${s.pillar}: ${s.title}** — ${s.subtitle} ${s.paragraphs.join(' ')}`).join('\n')}

## Narasumber & MC
${SPEAKERS.map((sp) => `- **${sp.name}** (${sp.pillar}): ${sp.role}${sp.credentials ? ` | ${sp.credentials.join('; ')}` : ''}`).join('\n')}
- **${EVENT_MC.name}** (${EVENT_MC.pillar}): ${EVENT_MC.role}

## Hasil yang Dibawa Pulang Peserta
${TAKE_HOME_ITEMS.map((item) => `- **${item.number}. ${item.title}:** ${item.description}`).join('\n')}

## Pertanyaan Umum (FAQ)
${FAQ_ITEMS.map((faq) => `### ${faq.question}\n${faq.answer}`).join('\n\n')}

## Halaman Resmi Website
- [Beranda (${SITE_CONFIG.eventName})](${baseUrl}/): Pengenalan event, filosofi, materi workshop, profil narasumber, detail jadwal & lokasi, harga tiket Reguler & VIP, kemitraan, dan FAQ.
- [Informasi & Edukasi](${baseUrl}/informasi): Kumpulan artikel edukasi bisnis syariah, muamalah, detail tiket Reguler vs VIP, program community partner, webinar, dauroh, dan pengumuman resmi.
- [Syarat & Ketentuan](${baseUrl}/syarat-ketentuan): Ketentuan penggunaan website dan acara REVIVE.

## Daftar Artikel & Pengumuman Resmi
${ARTICLES.map((a) => `- [${a.title}](${baseUrl}/informasi/${a.slug}) (${a.category} — ${a.date}): ${a.excerpt}`).join('\n')}
`

    // Write robots.txt, sitemap.xml, llms.txt to both public/ and dist/
    await mkdir(publicDir, { recursive: true })
    await mkdir(distDir, { recursive: true })
    await Promise.all([
      writeFile(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8'),
      writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8'),
      writeFile(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8'),
      writeFile(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8'),
      writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8'),
      writeFile(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8'),
    ])

    // 4. Generate static semantic HTML snapshots for each public route inside dist/
    const templateHtml = await readFile(path.join(distDir, 'index.html'), 'utf8')

    // Home page snapshot (styled Hero above-the-fold + clean semantic sections below for crawlers)
    const homeBody = `<main>
      <header class="revive-ssr-hero">
        <p class="eyebrow">${escapeHtml(SITE_CONFIG.pillarsLine)}</p>
        <h1>${escapeHtml(SITE_CONFIG.eventName)}</h1>
        <p class="tagline">${escapeHtml(SITE_CONFIG.tagline)}</p>
        <p class="meta">${escapeHtml(SITE_CONFIG.subtitle)} · ${escapeHtml(SITE_CONFIG.dayDisplay)}, ${escapeHtml(SITE_CONFIG.dateDisplay)} (${escapeHtml(SITE_CONFIG.timeDisplay)}) · ${escapeHtml(SITE_CONFIG.fullVenue)}</p>
        <a class="pill" href="${escapeHtml(SITE_CONFIG.ticketSalesUrl)}">Beli Tiket Sekarang</a>
      </header>
      <div class="revive-ssr-section">
        <section>
          <h2>Bertahan. Berbenah. Bertumbuh.</h2>
          <ul>${PHILOSOPHY_PILLARS.map((p) => `<li><strong>${escapeHtml(p.english)} — ${escapeHtml(p.indonesian)}:</strong> ${escapeHtml(p.description)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Empat Tahap Pembelajaran REVIVE</h2>
          <ul>${LEARNING_SESSIONS.map((s) => `<li><strong>${escapeHtml(s.pillar)}: ${escapeHtml(s.title)}</strong> — ${escapeHtml(s.subtitle)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Narasumber &amp; MC</h2>
          <ul>${SPEAKERS.map((sp) => `<li><strong>${escapeHtml(sp.name)}</strong> (${escapeHtml(sp.pillar)}): ${escapeHtml(sp.role)}</li>`).join('')}<li><strong>${escapeHtml(EVENT_MC.name)}</strong> (${escapeHtml(EVENT_MC.pillar)}): ${escapeHtml(EVENT_MC.role)}</li></ul>
        </section>
        <section>
          <h2>Untuk Siapa REVIVE Dihadirkan?</h2>
          <ul>${WHO_SHOULD_JOIN.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Pertanyaan Seputar REVIVE #3</h2>
          ${FAQ_ITEMS.map((faq) => `<article><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></article>`).join('')}
        </section>
      </div>
    </main>`

    const homeHtml = injectRootSnapshot(
      replaceOrInsertHeadMeta(templateHtml, {
        title: 'REVIVE #3 — Bertahan, Berbenah, Bertumbuh | Shafiyah Preneur',
        description:
          'REVIVE #3 — Bertahan, Berbenah, Bertumbuh. Workshop Pengusaha Muslim & Muslimah pada 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta. Diselenggarakan oleh Shafiyah Preneur, presented with Bank Syariah Indonesia.',
        canonicalUrl: absoluteUrl('/'),
        ogType: 'website',
        ogImageUrl: absoluteUrl('/images/hero-bg.jpg'),
        schemas: [
          buildOrganizationSchema(),
          buildWebsiteSchema(),
          buildEventSchema(),
          buildFaqSchema(),
        ],
      }),
      homeBody,
    )
    await writeRouteHtml('/', homeHtml)

    // Informasi list page snapshot
    const infoBody = `<main class="revive-ssr-page">
      <h1>REVIVE Insights &amp; Updates</h1>
      <p>Kumpulan artikel edukasi bisnis, prinsip muamalah, keuangan syariah, serta pengumuman resmi menjelang REVIVE #3.</p>
      <ul>${ARTICLES.map((a) => `<li><a href="/informasi/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.category)} (${escapeHtml(a.date)}): ${escapeHtml(a.excerpt)}</li>`).join('')}</ul>
    </main>`

    const infoHtml = injectRootSnapshot(
      replaceOrInsertHeadMeta(templateHtml, {
        title: 'Informasi & Edukasi — REVIVE #3 | Shafiyah Preneur',
        description:
          'Kumpulan artikel edukasi bisnis, prinsip muamalah, keuangan syariah, open call partner, serta pengumuman resmi menjelang REVIVE #3.',
        canonicalUrl: absoluteUrl('/informasi'),
        ogType: 'website',
        ogImageUrl: absoluteUrl(ARTICLES[0]?.image ?? '/images/hero-bg.jpg'),
        schemas: [
          buildArticleListSchema(),
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Informasi', path: '/informasi' },
          ]),
        ],
      }),
      infoBody,
    )
    await writeRouteHtml('/informasi', infoHtml)

    // Syarat & Ketentuan page snapshot
    const termsBody = `<main class="revive-ssr-page">
      <h1>Syarat &amp; Ketentuan REVIVE Community</h1>
      <p>Ketentuan penggunaan website resmi dan interaksi komunitas REVIVE #3 oleh Shafiyah Preneur.</p>
      ${TERMS_SECTIONS.map((sec) => `<section><h2>${escapeHtml(sec.title)}</h2><ul>${sec.items.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul></section>`).join('')}
    </main>`

    const termsHtml = injectRootSnapshot(
      replaceOrInsertHeadMeta(templateHtml, {
        title: 'Syarat & Ketentuan — REVIVE #3 | Shafiyah Preneur',
        description:
          'Syarat dan ketentuan penggunaan website resmi serta aturan interaksi komunitas REVIVE #3 oleh Shafiyah Preneur.',
        canonicalUrl: absoluteUrl('/syarat-ketentuan'),
        ogType: 'website',
        ogImageUrl: absoluteUrl('/images/hero-bg.jpg'),
        schemas: [
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Syarat & Ketentuan', path: '/syarat-ketentuan' },
          ]),
        ],
      }),
      termsBody,
    )
    await writeRouteHtml('/syarat-ketentuan', termsHtml)

    // Dedicated Conversion Landing Page (/landingpage)
    const lpBody = `<main class="revive-ssr-page">
      <h1>REVIVE #3 — Belajar 1 hari. Optimasi 30 hari.</h1>
      <p>Sabtu, 30 Januari 2027 (08.00–17.00 WIB) di Royal Ambarrukmo Hotel, Yogyakarta. Seminar pengusaha Muslim &amp; 30 hari pendampingan bersama Coach Arifin, Coach Wulan, Mas Rizky, dan Coach Ella.</p>
      <p>Special Price Regular (Special Awal Tahun 2027): Rp500.000 untuk 25 tiket pertama | Harga Normal: Regular Rp950.000 / peserta | VIP Rp1.100.000 / peserta.</p>
    </main>`

    const lpHtml = injectRootSnapshot(
      replaceOrInsertHeadMeta(templateHtml, {
        title: 'REVIVE #3 — Belajar 1 Hari, Optimasi 30 Hari | Shafiyah Preneur',
        description:
          'Belajar 1 hari, optimasi 30 hari di REVIVE #3 — Bertahan, Berbenah, Bertumbuh. Sabtu, 30 Januari 2027 di Royal Ambarrukmo Hotel, Yogyakarta.',
        canonicalUrl: absoluteUrl('/landingpage'),
        ogType: 'website',
        ogImageUrl: absoluteUrl('/images/hero-bg.jpg'),
        schemas: [buildEventSchema()],
      }),
      lpBody,
    )
    await writeRouteHtml('/landingpage', lpHtml)

    // Individual article detail snapshots
    for (const article of ARTICLES) {
      const articleBody = `<main class="revive-ssr-page">
        <nav><a href="/">Beranda</a> / <a href="/informasi">Informasi</a></nav>
        <article>
          <p>${escapeHtml(article.category)} • ${escapeHtml(article.date)}</p>
          <h1>${escapeHtml(article.title)}</h1>
          ${article.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          ${
            article.highlights
              ? `<section><h2>${escapeHtml(article.highlights.title)}</h2><ul>${article.highlights.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>`
              : ''
          }
          ${article.ctaUrl ? `<p><a href="${escapeHtml(article.ctaUrl)}">${escapeHtml(article.ctaLabel ?? 'Daftar Sekarang')}</a></p>` : ''}
        </article>
      </main>`

      const articleHtml = injectRootSnapshot(
        replaceOrInsertHeadMeta(templateHtml, {
          title: `${article.title} — REVIVE #3 | Shafiyah Preneur`,
          description: article.excerpt,
          canonicalUrl: absoluteUrl(`/informasi/${article.slug}`),
          ogType: 'article',
          ogImageUrl: absoluteUrl(article.image),
          schemas: [
            buildArticleSchema(article),
            buildBreadcrumbSchema([
              { name: 'Beranda', path: '/' },
              { name: 'Informasi', path: '/informasi' },
              { name: article.title, path: `/informasi/${article.slug}` },
            ]),
          ],
        }),
        articleBody,
      )
      await writeRouteHtml(`/informasi/${article.slug}`, articleHtml)
    }

    console.log(
      `[SEO/GEO] Generated robots.txt, sitemap.xml (${staticUrls.length + articleUrls.length} URLs), llms.txt, and ${3 + ARTICLES.length} static route HTML pages.`,
    )
  } finally {
    await vite.close()
  }
}

main().catch((err) => {
  console.error('[SEO/GEO] Generation failed:', err)
  process.exit(1)
})
