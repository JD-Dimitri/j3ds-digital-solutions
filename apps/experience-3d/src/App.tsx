import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { ModeProvider } from './context/ModeContext'
import './index.css'

// Lazy loading pour les pages lourdes (WebGL)
const LuxuryGateway = lazy(() => import('./components/gateway/LuxuryGateway'))
const CubeExperience = lazy(() => import('./pages/CubeExperience'))
const LuxuryHome     = lazy(() => import('./pages/LuxuryHome'))

// Loading screen luxe (affiché pendant chargement WebGL)
function LuxuryLoader() {
  return (
    <div className="lux-loader">
      <div className="flex flex-col items-center gap-8">
        {/* Logo animé */}
        <div style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '48px',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #8B6914, #C9A84C, #E8C97A)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em',
        }}>
          J3DS
        </div>

        {/* Barre de chargement or */}
        <div style={{
          width: '200px',
          height: '1px',
          background: 'rgba(201,168,76,0.1)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
            animation: 'shimmer 1.5s linear infinite',
          }} />
        </div>

        <p className="lux-label" style={{ color: 'rgba(201,168,76,0.4)' }}>
          Chargement de l'expérience
        </p>
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { transform: translateX(-200%) }
          100% { transform: translateX(400%) }
        }
      `}</style>
    </div>
  )
}

export default function App() {
  return (
    <ModeProvider>
      <BrowserRouter>
        <Suspense fallback={<LuxuryLoader />}>
          <Routes>
            {/* Gateway : écran de choix Réunion / Paris */}
            <Route path="/"          element={<LuxuryGateway />} />
            {/* Page d'accueil luxe (après choix de mode) */}
            <Route path="/home"      element={<LuxuryHome />} />
            {/* Expérience cube 3D immersive */}
            <Route path="/cube"      element={<CubeExperience />} />
            {/* Redirection par défaut */}
            <Route path="*"          element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ModeProvider>
  )
}
