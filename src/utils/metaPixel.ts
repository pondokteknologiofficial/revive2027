export const META_PIXEL_ID = '2074781809829882'

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

export function isHiddenPixelRoute(pathname: string): boolean {
  return pathname.startsWith('/e-invitation') || pathname.startsWith('/survei')
}

export function trackMetaEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return
  if (params) {
    window.fbq('track', eventName, params)
  } else {
    window.fbq('track', eventName)
  }
}

export function trackPixelPageView() {
  trackMetaEvent('PageView')
}

export function handlePublicAnchorPixelClick(target: EventTarget | null) {
  if (!(target instanceof Element)) return
  const anchor = target.closest('a[href]')
  if (!anchor) return
  const href = anchor.getAttribute('href') || ''

  if (href.includes('berbagi.link/shafiyahpreneur')) {
    const customName = anchor.getAttribute('data-pixel-name')?.trim()
    const customValueAttr = anchor.getAttribute('data-pixel-value')
    const customValue = customValueAttr ? Number(customValueAttr) : Number.NaN

    if (customName && Number.isFinite(customValue)) {
      trackMetaEvent('AddToCart', {
        content_name: customName,
        content_category: 'Event Ticket',
        content_ids: [href.includes('4748baad') ? 'revive-3-vip' : 'revive-3-reguler'],
        content_type: 'product',
        currency: 'IDR',
        value: customValue,
      })
      return
    }

    if (href.includes('4748baad-719f-48d0-9e97-6a181ecce67e')) {
      trackMetaEvent('AddToCart', {
        content_name: 'Tiket VIP Early Bird REVIVE #3',
        content_category: 'Event Ticket',
        content_ids: ['revive-3-vip'],
        content_type: 'product',
        currency: 'IDR',
        value: 899000,
      })
    } else if (href.includes('fb34bdfb-1036-4618-967c-e6828959b2f7')) {
      trackMetaEvent('AddToCart', {
        content_name: 'Tiket Reguler Early Bird REVIVE #3',
        content_category: 'Event Ticket',
        content_ids: ['revive-3-reguler'],
        content_type: 'product',
        currency: 'IDR',
        value: 749000,
      })
    } else {
      trackMetaEvent('AddToCart', {
        content_name: 'Tiket REVIVE #3 — Scale with Soul',
        content_category: 'Event Ticket',
        content_ids: ['revive-3-ticket'],
        content_type: 'product',
        currency: 'IDR',
        value: 749000,
      })
    }
    return
  }

  if (/wa\.me\/6285725226455/i.test(href)) {
    trackMetaEvent('Contact', {
      content_name: 'WhatsApp Admin REVIVE #3',
      content_category: 'Customer Support',
    })
  }
}
