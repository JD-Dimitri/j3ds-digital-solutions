// ─────────────────────────────────────────────────────────────────────────────
// COMPOSANT À AJOUTER dans /frontend/src/pages/Home.jsx du projet initial J3DS
// Insérez <LuxuryEntryButton /> juste avant la section Stats dans Home.jsx
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from 'framer-motion'

export default function LuxuryEntryButton() {
  // URL de l'expérience 3D (même domaine sous-chemin, ou domaine séparé)
  const LUXURY_URL = import.meta.env.VITE_LUXURY_URL || '/experience'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.8 }}
      className="flex flex-col items-center gap-3 mt-12"
    >
      {/* Séparateur doré */}
      <div className="flex items-center gap-4 w-full max-w-xs">
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.3))' }} />
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(201,168,76,0.5)', fontSize: '9px' }}>
          ou
        </span>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(201,168,76,0.3))' }} />
      </div>

      {/* Bouton entrée luxe */}
      <motion.a
        href={LUXURY_URL}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl overflow-hidden cursor-pointer"
        style={{
          background: 'rgba(201,168,76,0.04)',
          border: '1px solid rgba(201,168,76,0.25)',
        }}
      >
        {/* Glow animé au hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(201,168,76,0.12), transparent)' }}
        />

        {/* Icône cube 3D (SVG inline) */}
        <div className="relative w-10 h-10 flex-shrink-0">
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
            {/* Cube wireframe animé */}
            <motion.g
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              {/* Face avant */}
              <rect x="8" y="14" width="16" height="16" stroke="#C9A84C" strokeWidth="1" fill="rgba(201,168,76,0.05)"/>
              {/* Face dessus */}
              <path d="M8 14 L16 8 L32 8 L24 14 Z" stroke="#C9A84C" strokeWidth="1" fill="rgba(201,168,76,0.08)"/>
              {/* Face droite */}
              <path d="M24 14 L32 8 L32 24 L24 30 Z" stroke="#C9A84C" strokeWidth="1" fill="rgba(201,168,76,0.06)"/>
            </motion.g>
          </svg>
        </div>

        {/* Texte */}
        <div className="relative flex flex-col">
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'rgba(201,168,76,0.6)', fontSize: '9px', letterSpacing: '0.2em' }}
          >
            Nouvelle expérience
          </span>
          <span
            className="text-sm font-black tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #8B6914, #C9A84C, #E8C97A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.04em',
            }}
          >
            Entrer dans l'Univers 3D →
          </span>
        </div>

        {/* Badge "LUXE" */}
        <div
          className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-center"
          style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)' }}
        >
          <span style={{ fontSize: '7px', color: '#C9A84C', fontWeight: 700, letterSpacing: '0.1em' }}>LUXE</span>
        </div>
      </motion.a>

      <p className="text-center text-xs" style={{ color: 'rgba(138,155,184,0.35)' }}>
        Expérience WebGL · Three.js · Immersif · Réunion & Paris
      </p>
    </motion.div>
  )
}
