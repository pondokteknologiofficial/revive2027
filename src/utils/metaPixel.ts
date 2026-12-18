export const META_PIXEL_ID = '1164142315898235'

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
