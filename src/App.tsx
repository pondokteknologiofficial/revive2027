import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CommunityModalProvider } from './components/CommunityModal'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { CaraBergabungPage } from './pages/CaraBergabungPage'
import { EInvitationBuilderPage } from './pages/EInvitationBuilderPage'
import { EInvitationPage } from './pages/EInvitationPage'
import { HomePage } from './pages/HomePage'
import { InformasiDetailPage } from './pages/InformasiDetailPage'
import { InformasiPage } from './pages/InformasiPage'
import { SyaratKetentuanPage } from './pages/SyaratKetentuanPage'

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
      document.title = 'E-Invitation Builder | Shafiyah Preneur'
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

  if (isStandaloneInvitation) {
    return (
      <Routes>
        <Route path="/e-invitation/builder" element={<EInvitationBuilderPage />} />
        <Route path="/e-invitation" element={<EInvitationPage />} />
        <Route path="/e-invitation/:guestSlug" element={<EInvitationPage />} />
        <Route path="*" element={<Navigate to="/e-invitation" replace />} />
      </Routes>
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
          <Route path="/cara-bergabung" element={<CaraBergabungPage />} />
          <Route path="/syarat-ketentuan" element={<SyaratKetentuanPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <CommunityModalProvider>
        <ScrollToTop />
        <DocumentMetaUpdater />
        <AppLayout />
      </CommunityModalProvider>
    </BrowserRouter>
  )
}

export default App
