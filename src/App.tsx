import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { EarlyBirdPopup } from './components/EarlyBirdPopup'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { EInvitationPage } from './pages/EInvitationPage'
import { HomePage } from './pages/HomePage'
import { InformasiDetailPage } from './pages/InformasiDetailPage'
import { InformasiPage } from './pages/InformasiPage'
import { SyaratKetentuanPage } from './pages/SyaratKetentuanPage'

const EInvitationBuilderPage = lazy(() =>
  import('./pages/EInvitationBuilderPage').then((m) => ({ default: m.EInvitationBuilderPage })),
)
const EInvitationScannerPage = lazy(() =>
  import('./pages/EInvitationScannerPage').then((m) => ({ default: m.EInvitationScannerPage })),
)
const EInvitationNetworkingPage = lazy(() =>
  import('./pages/EInvitationNetworkingPage').then((m) => ({
    default: m.EInvitationNetworkingPage,
  })),
)
const EInvitationNetworkingQrPage = lazy(() =>
  import('./pages/EInvitationNetworkingQrPage').then((m) => ({
    default: m.EInvitationNetworkingQrPage,
  })),
)
const EInvitationCsPage = lazy(() =>
  import('./pages/EInvitationCsPage').then((m) => ({ default: m.EInvitationCsPage })),
)

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function DocumentMetaUpdater() {
  const { pathname } = useLocation()

  useEffect(() => {
    const isInvitationRoute = pathname.startsWith('/e-invitation')

    if (pathname === '/') {
      document.title = 'Shafiyah Preneur'
    } else if (pathname.startsWith('/informasi')) {
      document.title = 'Informasi | Shafiyah Preneur'
    } else if (pathname === '/cara-bergabung') {
      document.title = 'Cara Bergabung | Shafiyah Preneur'
    } else if (pathname === '/syarat-ketentuan') {
      document.title = 'Syarat & Ketentuan | Shafiyah Preneur'
    } else if (pathname === '/e-invitation/builder') {
      document.title = 'E-Invitation & Kartu Kehadiran Builder | Shafiyah Preneur'
    } else if (pathname === '/e-invitation/scanner') {
      document.title = 'Scanner Kehadiran Among Tamu | Shafiyah Preneur'
    } else if (pathname === '/e-invitation/relasi') {
      document.title = 'Direktori Relasi Peserta | Shafiyah Preneur'
    } else if (pathname === '/e-invitation/relasi-qr') {
      document.title = 'QR Direktori Relasi | Shafiyah Preneur'
    } else if (pathname === '/e-invitation/cs') {
      document.title = 'Dashboard Follow-Up CS | Shafiyah Preneur'
    } else if (isInvitationRoute) {
      document.title = 'Undangan | Shafiyah Preneur'
    }

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (isInvitationRoute) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta')
        robotsMeta.name = 'robots'
        document.head.appendChild(robotsMeta)
      }
      robotsMeta.content = 'noindex, nofollow'
    } else if (robotsMeta) {
      robotsMeta.remove()
    }
  }, [pathname])

  return null
}

function AppLayout() {
  const { pathname } = useLocation()
  const isStandaloneInvitation = pathname.startsWith('/e-invitation')
  const [earlyBirdOpen, setEarlyBirdOpen] = useState(false)

  useEffect(() => {
    if (isStandaloneInvitation) return
    const timer = window.setTimeout(() => {
      setEarlyBirdOpen(true)
    }, 350)
    return () => window.clearTimeout(timer)
  }, []) // Run once on initial website entry; never on /e-invitation routes

  if (isStandaloneInvitation) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0a1b33]" />}>
        <Routes>
          <Route path="/e-invitation/builder" element={<EInvitationBuilderPage />} />
          <Route path="/e-invitation/scanner" element={<EInvitationScannerPage />} />
          <Route path="/e-invitation/relasi" element={<EInvitationNetworkingPage />} />
          <Route path="/e-invitation/relasi-qr" element={<EInvitationNetworkingQrPage />} />
          <Route path="/e-invitation/cs" element={<EInvitationCsPage />} />
          <Route path="/e-invitation" element={<EInvitationPage />} />
          <Route path="/e-invitation/:guestSlug" element={<EInvitationPage />} />
          <Route path="*" element={<Navigate to="/e-invitation" replace />} />
        </Routes>
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/informasi" element={<InformasiPage />} />
          <Route path="/informasi/:slug" element={<InformasiDetailPage />} />
          <Route path="/cara-bergabung" element={<Navigate to="/" replace />} />
          <Route path="/syarat-ketentuan" element={<SyaratKetentuanPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <EarlyBirdPopup open={earlyBirdOpen} onClose={() => setEarlyBirdOpen(false)} />
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <DocumentMetaUpdater />
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
