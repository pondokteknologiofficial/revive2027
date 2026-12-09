import { useEffect } from 'react'
import { SITE_CONFIG } from '../data/siteConfig'

export interface SeoHeadProps {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  robots?: string
  structuredData?: Record<string, unknown> | Record<string, unknown>[]
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function resolveAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_CONFIG.siteUrl}${normalized}`
}

export function SeoHead({
  title,
  description,
  path,
  image = '/images/hero-bg.jpg',
  type = 'website',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  structuredData,
}: SeoHeadProps) {
  const canonicalUrl = resolveAbsoluteUrl(path === '/' ? '/' : path)
  const imageUrl = resolveAbsoluteUrl(image)
  const structuredJson = structuredData ? JSON.stringify(structuredData) : ''

  useEffect(() => {
    document.title = title

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)
    upsertCanonical(canonicalUrl)

    upsertMeta('property', 'og:site_name', 'Shafiyah Preneur — REVIVE #3')
    upsertMeta('property', 'og:locale', 'id_ID')
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', imageUrl)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)

    const existingScripts = document.head.querySelectorAll('script[data-revive-seo="true"]')
    existingScripts.forEach((node) => node.remove())

    if (structuredJson) {
      const items = JSON.parse(structuredJson) as Record<string, unknown> | Record<string, unknown>[]
      const schemas = Array.isArray(items) ? items : [items]
      schemas.forEach((schema) => {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.setAttribute('data-revive-seo', 'true')
        script.textContent = JSON.stringify(schema)
        document.head.appendChild(script)
      })
    }
  }, [title, description, robots, canonicalUrl, type, imageUrl, structuredJson])

  return null
}
