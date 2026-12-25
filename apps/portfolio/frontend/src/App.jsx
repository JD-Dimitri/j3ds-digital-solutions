import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './hooks/useAuth'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Loader from './components/ui/Loader'
import SpaceGate from './components/ui/SpaceGate'
import { ThemeProvider } from './hooks/useTheme'
import { SiteSettingsProvider } from './hooks/useSiteSettings'

import Home      from './pages/Home'
import Agency    from './pages/Agency'
import About     from './pages/About'
import Skills    from './pages/Skills'
import Projects  from './pages/Projects'
import Services  from './pages/Services'
import Pricing   from './pages/Pricing'
import Contact   from './pages/Contact'
import Login     from './pages/Login'
import Register  from './pages/Register'
import Dashboard from './pages/Dashboard'

/**
 * ProtectedRoute : réservé aux admins (ROLE_ADMIN)
 * Les users avec ROLE_USER peuvent consulter le site public
 * mais n'ont PAS accès au dashboard d'administration.
 */
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace />
  if (!user.roles?.includes('ROLE_ADMIN')) {
    return <Navigate to="/" replace />
  }
  return children
}

const Layout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
)

/* Remonte en haut de page à chaque changement d'adresse (sauf ancre #section) */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <ThemeProvider>
    <AuthProvider>
    <SiteSettingsProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--navy-surface)',
              color: 'var(--white)',
              border: '1px solid rgb(var(--gold-rgb) / 0.25)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: { iconTheme: { primary:'var(--gold)', secondary:'var(--navy)' } },
          }}
        />
        <Routes>
          {/* ── Pages publiques avec layout ── */}
          <Route path="/"         element={<Layout><Home /></Layout>} />
          <Route path="/a-propos"    element={<Layout><About /></Layout>} />
          <Route path="/competences" element={<Layout><Skills /></Layout>} />
          <Route path="/projets"     element={<Layout><Projects /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/tarifs"      element={<Layout><Pricing /></Layout>} />

          {/* Anciennes adresses anglaises : redirigées vers les adresses françaises */}
          <Route path="/about"    element={<Navigate to="/a-propos" replace />} />
          <Route path="/skills"   element={<Navigate to="/competences" replace />} />
          <Route path="/projects" element={<Navigate to="/projets" replace />} />
          <Route path="/pricing"  element={<Navigate to="/tarifs" replace />} />
          <Route path="/contact"  element={<Layout><Contact /></Layout>} />

          {/* ── Espaces activables depuis /admin (pages complètes : étape suivante) ── */}
          <Route path="/experience" element={<Layout><SpaceGate space="experience_3d"><Navigate to="/experience.html" replace /></SpaceGate></Layout>} />
          <Route path="/agency"     element={<Layout><SpaceGate space="agency_ai"><Agency /></SpaceGate></Layout>} />

          {/* ── Auth (sans layout) ── */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── Dashboard admin uniquement ── */}
          <Route path="/admin" element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          } />
          {/* Ancienne adresse : redirigée vers /admin */}
          <Route path="/dashboard" element={<Navigate to="/admin" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SiteSettingsProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}
