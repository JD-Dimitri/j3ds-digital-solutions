/**
 * LuxuryGateway.tsx
 *
 * INSPIRATION DESIGN :
 *   - Rolex.com     : noir profond, or, typographie majestueuse, espace vide
 *   - Patek Philippe: sobriété extrême, chaque pixel justifié
 *   - Maya Abdel    : drame cinématographique, plein écran, révélation progressive
 *   - IWC           : précision technique, coordonnées, lignes fines
 *
 * EXPÉRIENCE :
 *   1. Écran noir total → logo J3DS se révèle lettre par lettre (or)
 *   2. Sous-titre apparaît : "Digital Solutions" (argent fin)
 *   3. Deux univers s'ouvrent : panneau RÉUNION | panneau PARIS
 *   4. Hover sur chaque panneau → vidéo de fond + texte contextuel
 *   5. Clic → transition plein écran → cube 3D
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useMode } from '../../context/ModeContext'
import type { SiteMode } from '../../types'

// ── Coordonnées géographiques (style montre de luxe) ─────────────────────────
const GEO = {
  reunion: { lat: '21°07\'S', lon: '55°32\'E', alt: '3070m', city: 'Saint-Denis' },
  paris:   { lat: '48°51\'N', lon: '02°21\'E', alt: '35m',   city: 'Paris' },
}

// ── Univers ───────────────────────────────────────────────────────────────────
const UNIVERSES: {
  mode: SiteMode
  label: string
  sublabel: string
  collection: string
  desc: string
  color: string
  video: string
}[] = [
  {
    mode:       'reunion',
    label:      'La Réunion',
    sublabel:   'Île Intense',
    collection: 'Collection No. 1',
    desc:       'Volcans · Océan Indien · Développement ancré dans la nature',
    color:      '#0ea5e9',
    video:      '/videos/reunion/ocean-aerial.mp4',
  },
  {
    mode:       'paris',
    label:      'Paris',
    sublabel:   'Tech & Ingénierie',
    collection: 'Collection No. 2',
    desc:       'La Défense · Code · Architecture digitale de précision',
    color:      '#C9A84C',
    video:      '/videos/paris/paris-aerial-defense.mp4',
  },
]

// ── Logo animé lettre par lettre ─────────────────────────────────────────────
const LOGO_CHARS = ['J', 'd', '³', 'S']

function AnimatedLogo() {
  return (
    <div className="flex items-baseline gap-0">
      {LOGO_CHARS.map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + i * 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'Space Grotesk, Inter, sans-serif',
            fontSize: ch === '³' ? '28px' : '56px',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #8B6914 0%, #C9A84C 40%, #E8C97A 70%, #C9A84C 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: ch === '³' ? 0.7 : 1,
            verticalAlign: ch === '³' ? 'super' : 'baseline',
          }}
        >
          {ch}
        </motion.span>
      ))}
    </div>
  )
}

// ── Panel d'univers ───────────────────────────────────────────────────────────
function UniversePanel({
  universe,
  index,
  onSelect,
}: {
  universe: typeof UNIVERSES[0]
  index: number
  onSelect: (mode: SiteMode) => void
}) {
  const [hovered, setHovered] = useState(false)
  const geo = GEO[universe.mode]

  return (
    <motion.div
      initial={{ opacity: 0, x: index === 0 ? -60 : 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.8 + index * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onSelect(universe.mode)}
      className="relative flex-1 flex flex-col justify-between cursor-pointer overflow-hidden"
      style={{ minHeight: '420px', maxWidth: '400px' }}
    >
      {/* Bordure latérale colorée */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        initial={{ scaleX: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute top-0 left-0 w-0.5 h-full origin-top"
        style={{ background: universe.color }}
      />

      {/* Fond vidéo (plein sur hover) */}
      <AnimatePresence>
        {hovered && (
          <motion.video
            key={universe.mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            src={universe.video}
            autoPlay loop muted playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'saturate(0.6)' }}
          />
        )}
      </AnimatePresence>

      {/* Contenu */}
      <div className="relative z-10 p-10 flex flex-col gap-6">
        {/* Collection label */}
        <motion.p
          animate={{ color: hovered ? universe.color : 'rgba(138,155,184,0.5)' }}
          transition={{ duration: 0.3 }}
          style={{
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          {universe.collection}
        </motion.p>

        {/* Titre principal */}
        <div>
          <motion.h2
            animate={{ color: hovered ? '#F0F4FA' : 'rgba(240,244,250,0.7)' }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '42px',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
            }}
          >
            {universe.label}
          </motion.h2>
          <motion.p
            animate={{ color: hovered ? universe.color : 'rgba(138,155,184,0.4)' }}
            transition={{ duration: 0.3 }}
            style={{
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginTop: '6px',
            }}
          >
            {universe.sublabel}
          </motion.p>
        </div>

        {/* Description */}
        <motion.p
          animate={{ opacity: hovered ? 1 : 0.4 }}
          transition={{ duration: 0.4 }}
          style={{ fontSize: '13px', color: '#B8C5D6', lineHeight: 1.7, maxWidth: '260px' }}
        >
          {universe.desc}
        </motion.p>
      </div>

      {/* Pied de panel : coordonnées + CTA */}
      <div className="relative z-10 p-10 flex items-end justify-between">
        {/* Coordonnées GPS (style montre de luxe) */}
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'rgba(138,155,184,0.35)' }}>
          <p>{geo.lat} · {geo.lon}</p>
          <p>ALT {geo.alt} · {geo.city}</p>
        </div>

        {/* Flèche entrée */}
        <motion.div
          animate={{
            x: hovered ? 6 : 0,
            color: hovered ? universe.color : 'rgba(138,155,184,0.3)',
          }}
          transition={{ duration: 0.3 }}
          style={{ fontSize: '20px', fontWeight: 300 }}
        >
          →
        </motion.div>
      </div>

      {/* Ligne séparatrice bas */}
      <div className="absolute bottom-0 left-10 right-10 h-px"
        style={{ background: 'rgba(201,168,76,0.1)' }} />
    </motion.div>
  )
}

// ── Curseur personnalisé ──────────────────────────────────────────────────────
function LuxuryCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isHover, setIsHover] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e: MouseEvent) => setIsHover((e.target as Element).closest('button, a, [data-hover]') !== null)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [])

  return (
    <>
      {/* Point central */}
      <motion.div
        animate={{ x: pos.x - 4, y: pos.y - 4 }}
        transition={{ type: 'spring', stiffness: 900, damping: 30 }}
        className="fixed w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{ background: '#C9A84C', top: 0, left: 0 }}
      />
      {/* Cercle orbital */}
      <motion.div
        animate={{
          x: pos.x - (isHover ? 22 : 16),
          y: pos.y - (isHover ? 22 : 16),
          width: isHover ? 44 : 32,
          height: isHover ? 44 : 32,
          opacity: isHover ? 0.6 : 0.25,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="fixed rounded-full border pointer-events-none z-[9998]"
        style={{ border: '1px solid #C9A84C', top: 0, left: 0 }}
      />
    </>
  )
}

// ── Composant principal ───────────────────────────────────────────────────────

export default function LuxuryGateway() {
  const { setMode } = useMode()
  const navigate = useNavigate()
  const [entered, setEntered] = useState(false)

  const handleSelect = (mode: SiteMode) => {
    setMode(mode)
    setEntered(true)
    // Petite pause pour l'animation de transition, puis navigation vers le cube
    setTimeout(() => navigate('/cube'), 800)
  }

  return (
    <>
      {/* Curseur luxe */}
      <LuxuryCursor />

      {/* Fond plein écran */}
      <AnimatePresence>
        {entered && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{}}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[9990] origin-bottom"
            style={{ background: '#030712' }}
          />
        )}
      </AnimatePresence>

      <div
        className="min-h-screen flex flex-col"
        style={{
          background: '#08060D',
          cursor: 'none', // curseur custom
        }}
      >
        {/* ── Header ────────────────────────────────────────────────────────── */}
        <header className="flex items-center justify-between px-12 py-8">
          {/* Lien retour portfolio standard */}
          <motion.a
            href="/"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            style={{
              fontSize: '10px',
              color: 'rgba(138,155,184,0.4)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            ← Portfolio standard
          </motion.a>

          {/* Timestamp (style instrument de précision) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            style={{
              fontSize: '10px',
              color: 'rgba(138,155,184,0.25)',
              letterSpacing: '0.15em',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {new Date().getFullYear()} · ÉDITION IMMERSIVE
          </motion.div>
        </header>

        {/* ── Hero central ──────────────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col items-center justify-center px-12 pt-4 pb-12">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4 mb-16"
          >
            <AnimatedLogo />

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.3em' }}
              transition={{ delay: 1.2, duration: 1 }}
              style={{
                fontSize: '11px',
                color: 'rgba(184,197,214,0.5)',
                textTransform: 'uppercase',
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 500,
              }}
            >
              Digital Solutions
            </motion.p>

            {/* Ligne dorée */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '120px' }}
              transition={{ delay: 1.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }}
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7 }}
              style={{
                fontSize: '12px',
                color: 'rgba(201,168,76,0.6)',
                fontStyle: 'italic',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Jean Dimitri DAMOUR · Développeur Fullstack
            </motion.p>
          </motion.div>

          {/* Invite choix */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="mb-12 text-center"
            style={{
              fontSize: '10px',
              color: 'rgba(138,155,184,0.4)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            — Choisissez votre univers —
          </motion.p>

          {/* ── Séparateur + Panels ─────────────────────────────────────────── */}
          <div className="w-full max-w-3xl flex relative">
            {/* Ligne verticale centrale */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 1.9, duration: 0.6 }}
              className="absolute left-1/2 top-0 bottom-0 w-px origin-top"
              style={{ background: 'linear-gradient(to bottom, rgba(201,168,76,0.3), rgba(201,168,76,0.05))' }}
            />

            {UNIVERSES.map((u, i) => (
              <UniversePanel key={u.mode} universe={u} index={i} onSelect={handleSelect} />
            ))}
          </div>

          {/* Slogan bas */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4 }}
            className="mt-16 text-center"
            style={{
              fontSize: '10px',
              color: 'rgba(138,155,184,0.2)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            Crafting Digital Excellence · WebGL · Three.js · React
          </motion.p>
        </div>
      </div>
    </>
  )
}
