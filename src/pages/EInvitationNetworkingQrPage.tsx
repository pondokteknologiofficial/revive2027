import { Download, ExternalLink, QrCode, Sparkles } from 'lucide-react'
import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BloomingCornerFloral } from '../components/BloomingBotanicals'
import { DEFAULT_INVITATION } from '../data/invitations'

export function EInvitationNetworkingQrPage() {
  const [qrDataUrl, setQrDataUrl] = useState('')
  const targetUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/e-invitation/relasi`
      : 'https://shafiyahpreneur.com/e-invitation/relasi'

  useEffect(() => {
    void QRCode.toDataURL(targetUrl, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#071529',
        light: '#ffffff',
      },
    }).then(setQrDataUrl)
  }, [targetUrl])

  const downloadPosterQr = () => {
    if (!qrDataUrl) return
    const a = document.createElement('a')
    a.href = qrDataUrl
    a.download = 'qr-direktori-relasi-revive.png'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="relative min-h-screen bg-[#051121] text-cream flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(21, 54, 97, 0.55) 0%, rgba(10, 27, 51, 0.85) 55%, rgba(5, 17, 33, 1) 100%)',
        }}
      />
      <BloomingCornerFloral position="top-left" tone="gold" />
      <BloomingCornerFloral position="bottom-right" tone="gold" />

      <div className="relative z-10 w-full max-w-xl rounded-3xl border-2 border-gold/55 bg-[#081a33]/90 backdrop-blur-xl p-8 sm:p-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
        <div className="mb-5 flex justify-center">
          <img
            src="/images/logo-shafiyah-preneur-gold.png"
            alt="Shafiyah Preneur"
            className="h-11 w-auto object-contain"
          />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/40 px-4 py-1.5 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="font-body text-xs font-bold uppercase tracking-[0.22em] text-gold">
            Business Networking Directory
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-cream mb-2 leading-tight">
          Scan QR untuk Terhubung &amp; Berelasi
        </h1>
        <p className="font-body text-sm text-cream/75 max-w-md mx-auto mb-7">
          Arahkan kamera HP Anda untuk mengakses daftar peserta {DEFAULT_INVITATION.title} dan
          langsung terhubung via WhatsApp.
        </p>

        {/* High-Contrast QR Stage */}
        <div className="inline-block rounded-3xl bg-white p-5 sm:p-6 border-4 border-gold shadow-xl mb-6">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="QR Direktori Relasi Peserta REVIVE"
              className="w-60 h-60 sm:w-72 sm:h-72 block"
            />
          ) : (
            <div className="w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center text-emerald-deep/40">
              <QrCode className="w-16 h-16" />
            </div>
          )}
        </div>

        <p className="font-mono text-xs text-gold/90 break-all mb-7">
          {targetUrl}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={downloadPosterQr}
            className="inline-flex items-center gap-2 rounded-xl bg-gold text-emerald-deep font-body text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 hover:bg-gold/90 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Gambar QR (.PNG)
          </button>
          <Link
            to="/e-invitation/relasi"
            className="inline-flex items-center gap-2 rounded-xl border border-gold/40 text-cream font-body text-xs sm:text-sm font-semibold uppercase tracking-wider px-5 py-3 hover:bg-cream/10 transition-colors"
          >
            Buka Halaman Relasi
            <ExternalLink className="w-4 h-4 text-gold" />
          </Link>
        </div>
      </div>
    </div>
  )
}
