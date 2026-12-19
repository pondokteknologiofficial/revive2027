import QRCode from 'qrcode'
import { decodeHiddenPhone, formatGuestFromSlug, type InvitationConfig } from '../data/invitations'

export interface AttendanceGuest {
  id: string
  code: string
  name: string
  org: string
  wa?: string
}

export interface ParsedScanGuest {
  code: string
  name: string
  org: string
  wa?: string
  raw: string
}

/**
 * Compact ASCII-safe payload embedded inside the 2D QR Code.
 * Contains ticket code + guest name + org + (hidden) WhatsApp number
 * so the scanner reads all 3 fields instantaneously.
 */
export function buildAttendanceQrPayload(
  guest: Pick<AttendanceGuest, 'code' | 'name' | 'org' | 'wa'>,
): string {
  const cleanCode = guest.code.trim() || 'RV001'
  const cleanName = guest.name.replace(/\|/g, ' ').trim() || 'Tamu Undangan'
  const cleanOrg = guest.org.replace(/\|/g, ' ').trim()
  const cleanWa = (guest.wa || '').replace(/\|/g, ' ').trim()
  if (cleanWa) {
    return `RV|${cleanCode}|${cleanName}|${cleanOrg}|${cleanWa}`
  }
  return cleanOrg ? `RV|${cleanCode}|${cleanName}|${cleanOrg}` : `RV|${cleanCode}|${cleanName}`
}

/**
 * Parses text typed by a 2D USB Cashier Scanner (or pasted manually).
 * Supports:
 * 1) `RV|RV001|Nama Tamu|Organisasi`
 * 2) Full e-invitation URL (`/e-invitation/slug?to=...&org=...`)
 * 3) Plain name / ticket code
 */
export function parseScannedQrInput(rawInput: string): ParsedScanGuest | null {
  const trimmed = rawInput.trim()
  if (!trimmed) return null

  if (trimmed.startsWith('RV|')) {
    const parts = trimmed.split('|')
    const code = (parts[1] || 'TAMU').trim()
    const name = (parts[2] || '').trim()
    const org = (parts[3] || '').trim()
    const wa = (parts[4] || '').trim()
    if (name) {
      return { code, name, org, wa, raw: trimmed }
    }
  }

  if (trimmed.includes('|')) {
    const parts = trimmed.split('|').map((p) => p.trim())
    if (parts.length >= 2 && parts[0]) {
      const looksLikeCode = /^RV[-_]?\d+$/i.test(parts[0])
      if (looksLikeCode) {
        return {
          code: parts[0].toUpperCase(),
          name: parts[1] || parts[0],
          org: parts[2] || '',
          raw: trimmed,
        }
      }
      return {
        code: 'SCAN',
        name: parts[0],
        org: parts[1] || '',
        raw: trimmed,
      }
    }
  }

  if (/^https?:\/\//i.test(trimmed) || trimmed.includes('/e-invitation')) {
    try {
      const url = new URL(trimmed.startsWith('http') ? trimmed : `https://shafiyahpreneur.com${trimmed}`)
      const toParam = url.searchParams.get('to')?.trim()
      const orgParam =
        url.searchParams.get('org')?.trim() ||
        url.searchParams.get('divisi')?.trim() ||
        url.searchParams.get('instansi')?.trim() ||
        ''
      const waParam =
        decodeHiddenPhone(url.searchParams.get('k')) ||
        url.searchParams.get('wa')?.trim() ||
        ''
      const slugMatch = url.pathname.match(/\/e-invitation\/([^/]+)/i)
      const slugName = slugMatch?.[1] && slugMatch[1] !== 'checkin' && slugMatch[1] !== 'scanner'
        ? formatGuestFromSlug(slugMatch[1])
        : ''
      const name = toParam || slugName
      if (name) {
        return {
          code: url.searchParams.get('code')?.trim() || 'LINK',
          name,
          org: orgParam,
          wa: waParam,
          raw: trimmed,
        }
      }
    } catch {
      // fall through to plain text
    }
  }

  return {
    code: /^RV[-_]?\d+$/i.test(trimmed) ? trimmed.toUpperCase() : 'TAMU',
    name: trimmed,
    org: '',
    raw: trimmed,
  }
}

let cachedLogoPromise: Promise<HTMLImageElement | null> | null = null

function loadBrandLogo(): Promise<HTMLImageElement | null> {
  if (cachedLogoPromise) return cachedLogoPromise
  cachedLogoPromise = new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = '/images/logo-shafiyah-preneur-gold.png'
  })
  return cachedLogoPromise
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function drawCornerFloral(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  flipX: number,
  flipY: number,
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.scale(flipX, flipY)

  ctx.strokeStyle = 'rgba(221, 176, 66, 0.32)'
  ctx.lineWidth = 2

  ctx.beginPath()
  ctx.moveTo(0, 18)
  ctx.quadraticCurveTo(60, 48, 128, 118)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(22, 0)
  ctx.quadraticCurveTo(58, 52, 95, 132)
  ctx.stroke()

  // Stylized delicate petals matching REVIVE botanical outline
  const petals = [
    { x: 54, y: 46, r: 22, rot: -0.5 },
    { x: 96, y: 88, r: 16, rot: 0.4 },
    { x: 118, y: 40, r: 14, rot: 0.9 },
  ]
  petals.forEach((p) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.fillStyle = 'rgba(221, 176, 66, 0.08)'
    ctx.strokeStyle = 'rgba(221, 176, 66, 0.34)'
    ctx.lineWidth = 1.6
    for (let i = 0; i < 5; i++) {
      ctx.rotate((Math.PI * 2) / 5)
      ctx.beginPath()
      ctx.ellipse(p.r * 0.55, 0, p.r * 0.52, p.r * 0.24, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(0, 0, 4, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(221, 176, 66, 0.45)'
    ctx.fill()
    ctx.restore()
  })

  ctx.restore()
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/)
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
      if (lines.length === maxLines - 1) break
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, maxLines)
}

export async function renderAttendanceCardCanvas(
  guest: AttendanceGuest,
  invitation: InvitationConfig,
): Promise<HTMLCanvasElement> {
  try {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      await document.fonts.ready
    }
  } catch {
    // proceed with system fonts fallback
  }

  const width = 1080
  const height = 1440
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable')
  }

  // 1. Deep Midnight Navy vertical luxury gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height)
  bgGrad.addColorStop(0, '#071529')
  bgGrad.addColorStop(0.45, '#0b1e39')
  bgGrad.addColorStop(1, '#051121')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, width, height)

  // Subtle warm gold radial ambient glow behind center QR stage
  const radial = ctx.createRadialGradient(width / 2, 740, 40, width / 2, 740, 560)
  radial.addColorStop(0, 'rgba(221, 176, 66, 0.14)')
  radial.addColorStop(0.6, 'rgba(21, 54, 97, 0.18)')
  radial.addColorStop(1, 'rgba(5, 17, 33, 0)')
  ctx.fillStyle = radial
  ctx.fillRect(0, 0, width, height)

  // 2. Corner Botanicals
  drawCornerFloral(ctx, 36, 36, 1, 1)
  drawCornerFloral(ctx, width - 36, 36, -1, 1)
  drawCornerFloral(ctx, 36, height - 36, 1, -1)
  drawCornerFloral(ctx, width - 36, height - 36, -1, -1)

  // 3. Double Ornamental Gold Border Frame
  ctx.strokeStyle = 'rgba(221, 176, 66, 0.5)'
  ctx.lineWidth = 2.5
  roundRectPath(ctx, 42, 42, width - 84, height - 84, 34)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(221, 176, 66, 0.2)'
  ctx.lineWidth = 1.2
  roundRectPath(ctx, 56, 56, width - 112, height - 112, 26)
  ctx.stroke()

  // 4. Top Brand Logo + Badge
  const logoImg = await loadBrandLogo()
  let cursorY = 110
  if (logoImg) {
    const logoH = 68
    const logoW = (logoImg.width / Math.max(logoImg.height, 1)) * logoH
    ctx.drawImage(logoImg, (width - logoW) / 2, cursorY, logoW, logoH)
    cursorY += logoH + 28
  } else {
    cursorY += 20
  }

  // Pill Tag: OFFICIAL ATTENDANCE PASS
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif'
  const passLabel = 'KARTU TANDA KEHADIRAN  ·  ATTENDANCE PASS'
  const pillW = Math.min(ctx.measureText(passLabel).width + 64, 720)
  roundRectPath(ctx, (width - pillW) / 2, cursorY, pillW, 46, 23)
  ctx.fillStyle = 'rgba(221, 176, 66, 0.14)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(221, 176, 66, 0.45)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.fillStyle = '#ddb042'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(passLabel, width / 2, cursorY + 24)
  cursorY += 86

  // 5. Event Eyebrow & Title
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = '#ddb042'
  ctx.fillText(invitation.eyebrow.toUpperCase(), width / 2, cursorY)
  cursorY += 48

  ctx.font = '700 46px "Fraunces", Georgia, serif'
  ctx.fillStyle = '#f4f1ea'
  const titleLines = wrapTextLines(ctx, invitation.title, 860, 2)
  titleLines.forEach((line) => {
    ctx.fillText(line, width / 2, cursorY)
    cursorY += 54
  })

  // Divider ornament
  cursorY += 10
  ctx.strokeStyle = 'rgba(221, 176, 66, 0.45)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(width / 2 - 140, cursorY)
  ctx.lineTo(width / 2 - 22, cursorY)
  ctx.moveTo(width / 2 + 22, cursorY)
  ctx.lineTo(width / 2 + 140, cursorY)
  ctx.stroke()
  ctx.font = '600 20px Georgia, serif'
  ctx.fillStyle = '#ddb042'
  ctx.fillText('✦', width / 2, cursorY + 1)
  cursorY += 44

  // 6. Guest Name Card Box
  const guestBoxW = 860
  const guestBoxH = guest.org ? 190 : 155
  const guestBoxX = (width - guestBoxW) / 2
  roundRectPath(ctx, guestBoxX, cursorY, guestBoxW, guestBoxH, 26)
  ctx.fillStyle = 'rgba(244, 241, 234, 0.06)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(221, 176, 66, 0.38)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = 'rgba(221, 176, 66, 0.9)'
  ctx.fillText('KEPADA YTH. TAMU UNDANGAN', width / 2, cursorY + 38)

  // Dynamic font scaling for guest name
  let nameFontSize = 48
  ctx.font = `700 ${nameFontSize}px "Fraunces", Georgia, serif`
  while (ctx.measureText(guest.name).width > 780 && nameFontSize > 32) {
    nameFontSize -= 2
    ctx.font = `700 ${nameFontSize}px "Fraunces", Georgia, serif`
  }
  const nameLines = wrapTextLines(ctx, guest.name, 780, 2)
  ctx.fillStyle = '#f4f1ea'
  const nameStartY = cursorY + (nameLines.length > 1 ? 82 : 95)
  nameLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, nameStartY + idx * 46)
  })

  if (guest.org) {
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif'
    ctx.fillStyle = '#ddb042'
    const orgY = cursorY + guestBoxH - 36
    ctx.fillText(guest.org, width / 2, orgY)
  }

  cursorY += guestBoxH + 38

  // 7. Crisp Pure-White QR Container (Optimized for 2D USB Cashier Scanner)
  const qrPayload = buildAttendanceQrPayload(guest)
  const qrCanvas = document.createElement('canvas')
  await QRCode.toCanvas(qrCanvas, qrPayload, {
    width: 390,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#071529',
      light: '#ffffff',
    },
  })

  const qrCardSize = 468
  const qrCardX = (width - qrCardSize) / 2
  const qrCardY = cursorY
  ctx.save()
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 12
  roundRectPath(ctx, qrCardX, qrCardY, qrCardSize, qrCardSize + 44, 30)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.restore()

  ctx.strokeStyle = '#ddb042'
  ctx.lineWidth = 3
  roundRectPath(ctx, qrCardX, qrCardY, qrCardSize, qrCardSize + 44, 30)
  ctx.stroke()

  ctx.drawImage(qrCanvas, qrCardX + (qrCardSize - 390) / 2, qrCardY + 24, 390, 390)

  ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillStyle = '#0a1b33'
  ctx.fillText(`ID: ${guest.code}`, width / 2, qrCardY + qrCardSize + 8)

  cursorY = qrCardY + qrCardSize + 82

  // 8. Venue & Instruction Footer
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = '#f4f1ea'
  ctx.fillText(`${invitation.dateDisplay}  ·  ${invitation.timeDisplay}`, width / 2, cursorY)
  cursorY += 36

  ctx.font = '600 24px "Fraunces", Georgia, serif'
  ctx.fillStyle = '#ddb042'
  ctx.fillText(invitation.venue, width / 2, cursorY)
  cursorY += 44

  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = 'rgba(244, 241, 234, 0.72)'
  ctx.fillText(
    'Silakan tunjukkan QR Code ini untuk di-scan di Meja Among Tamu',
    width / 2,
    cursorY,
  )

  // Bottom Partner Caption
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = 'rgba(221, 176, 66, 0.65)'
  ctx.fillText(
    'SHAFIYAH PRENEUR  ·  SHAFIYAH SHALEHAH  ·  RUMAYSHO.COM  ·  BSI',
    width / 2,
    height - 92,
  )

  return canvas
}

export async function renderAttendanceCardDataUrl(
  guest: AttendanceGuest,
  invitation: InvitationConfig,
): Promise<string> {
  const canvas = await renderAttendanceCardCanvas(guest, invitation)
  return canvas.toDataURL('image/png')
}

export async function renderAttendanceCardBlob(
  guest: AttendanceGuest,
  invitation: InvitationConfig,
): Promise<Blob> {
  const canvas = await renderAttendanceCardCanvas(guest, invitation)
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('Failed to export PNG blob'))
    }, 'image/png')
  })
}
