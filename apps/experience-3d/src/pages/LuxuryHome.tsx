/**
 * LuxuryHome.tsx — Page d'accueil luxe post-gateway
 *
 * Design : Rolex.com + Maya Abdel + IWC
 * - Grand espace vide · Typographie majestueuse
 * - Révélation progressive au scroll (Framer Motion)
 * - Séparateurs dorés fins · Coordonnées GPS dans les coins
 * - Accès au cube 3D via le logo
 */

import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useMode } from '../context/ModeContext'
import PointillismSphere from '../components/sections/PointillismSphere'

// ── Données par mode ──────────────────────────────────────────────────────────
const MODE_DATA = {
  reunion: {
    headline1: 'Développeur',
    headline2: 'de l\'Extrême',
    subline:   'Né dans la lave. Forgé dans le code.',
    desc:      'Depuis La Réunion, île de tous les contrastes, je développe des applications web qui allient précision technique et créativité débordante.',
    collection:'Collection Réunion',
    geo:       '21°07\'S · 55°32\'E',
    accent:    '#0ea5e9',
    bg:        '/videos/reunion/ocean-aerial.mp4',
  },
  paris: {
    headline1: 'Architecte',
    headline2: 'du Digital',
    subline:   'Précision parisienne. Code d\'ingénieur.',
    desc:      'De La Défense aux Champs-Élysées, j\'architecture des solutions fullstack avec la rigueur d\'un ingénieur et l\'élégance d\'un designer.',
    collection:'Collection Paris Tech',
    geo:       '48°51\'N · 02°21\'E',
    accent:    '#C9A84C',
    bg:        '/videos/paris/paris-aerial-defense.mp4',
  },
}

// ── Composant numéro section (style montre de luxe) ──────────────────────────
function SectionNum({ n }: { n: string }) {
  return (
    <span className="lux-label mr-8" style={{ color: 'rgba(201,168,76,0.35)', fontSize: '11px' }}>
      {n}
    </span>
  )
}

// ── Ligne de données techniques ───────────────────────────────────────────────
function TechRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-4 border-b"
      style={{ borderColor: 'rgba(201,168,76,0.07)' }}>
      <span className="lux-label">{label}</span>
      <span style={{ fontSize: '13px', color: 'rgba(184,197,214,0.8)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>
        {value}
      </span>
    </div>
  )
}

// ── Hero section ──────────────────────────────────────────────────────────────
function HeroSection() {
  const { mode } = useMode()
  const navigate  = useNavigate()
  const data      = MODE_DATA[mode]
  const ref       = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const y  = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const op = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'var(--obsidian)' }}>

      {/* Vidéo de fond très sombre */}
      <video
        src={data.bg} autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.07, filter: 'saturate(0.3)' }}
      />

      <div className="absolute inset-0 grid-luxury" />

      {/* Contenu centré */}
      <motion.div style={{ y, opacity: op }}
        className="relative z-10 flex-1 flex flex-col items-start justify-center px-12 md:px-24 pt-32 pb-24 max-w-6xl mx-auto w-full">

        {/* Collection label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center gap-6 mb-12"
        >
          <div className="line-gold-left w-16" />
          <p className="lux-collection">{data.collection}</p>
        </motion.div>

        {/* Headline — deux lignes massives */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lux-title"
            style={{ fontSize: 'clamp(52px, 10vw, 120px)', lineHeight: 0.88 }}
          >
            {data.headline1}
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.65, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lux-gold"
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(52px, 10vw, 120px)',
              fontWeight: 800,
              lineHeight: 0.88,
            }}
          >
            {data.headline2}
          </motion.h1>
        </div>

        {/* Sous-titre italique */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{
            fontStyle: 'italic',
            fontSize: '20px',
            color: 'rgba(184,197,214,0.5)',
            letterSpacing: '0.02em',
            marginBottom: '32px',
          }}
        >
          {data.subline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          style={{
            fontSize: '15px',
            color: 'rgba(138,155,184,0.6)',
            lineHeight: 1.8,
            maxWidth: '480px',
            marginBottom: '48px',
          }}
        >
          {data.desc}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex items-center gap-6"
        >
          {/* CTA principal — entrer dans le cube */}
          <button
            onClick={() => navigate('/cube')}
            className="btn-lux-primary"
          >
            <span>Entrer dans le cube 3D</span>
          </button>

          {/* CTA secondaire — portfolio standard */}
          <a
            href={import.meta.env.VITE_PORTFOLIO_URL || 'https://j3ds.fr'}
            className="lux-label"
            style={{ color: 'rgba(138,155,184,0.4)', textDecoration: 'none', letterSpacing: '0.15em' }}
          >
            ← Version standard
          </a>
        </motion.div>
      </motion.div>

      {/* Coordonnées GPS — coin bas droit */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 right-12 text-right"
      >
        <p className="lux-label" style={{ color: 'rgba(201,168,76,0.3)' }}>{data.geo}</p>
        <p className="lux-label" style={{ color: 'rgba(138,155,184,0.2)', fontSize: '9px', marginTop: '3px' }}>
          JEAN DIMITRI DAMOUR
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="lux-label" style={{ color: 'rgba(201,168,76,0.3)' }}>Défiler</span>
        <motion.div
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)',
            transformOrigin: 'top',
          }}
        />
      </motion.div>
    </section>
  )
}

// ── Savoir-faire section ──────────────────────────────────────────────────────
function ExpertiseSection() {
  const items = [
    { num: '01', title: 'Symfony & PHP',   desc: 'API REST robustes · JWT · Doctrine · Architecture hexagonale' },
    { num: '02', title: 'React & TS',      desc: 'SPA premium · Hooks · Context · Performance · Three.js' },
    { num: '03', title: 'WordPress',       desc: 'Thèmes custom · ACF · WooCommerce · Performance' },
    { num: '04', title: 'DevOps',          desc: 'Docker · CI/CD · Nginx · VPS · SSL · Monitoring' },
  ]

  return (
    <section className="py-32 px-12 md:px-24 max-w-6xl mx-auto">
      <div className="flex items-center gap-8 mb-20">
        <SectionNum n="02" />
        <div>
          <p className="lux-collection mb-1">Expertise</p>
          <h2 className="lux-title text-4xl md:text-5xl">
            Savoir-<span className="lux-gold">faire</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {items.map((item, i) => (
          <motion.div
            key={item.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            className="lux-card lux-corners p-10 group"
            style={{ borderRadius: 0 }}
          >
            <p className="lux-label mb-4" style={{ color: 'rgba(201,168,76,0.4)' }}>{item.num}</p>
            <h3 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '26px',
              fontWeight: 700,
              color: 'rgba(240,244,250,0.9)',
              marginBottom: '12px',
              transition: 'color 0.3s',
            }}
              className="group-hover:text-[#C9A84C]"
            >
              {item.title}
            </h3>
            <p style={{ fontSize: '13px', color: 'rgba(138,155,184,0.6)', lineHeight: 1.7 }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ── Stack technique (style fiche technique montre) ───────────────────────────
function SpecsSection() {
  return (
    <section className="py-24 px-12 md:px-24 max-w-3xl mx-auto">
      <div className="flex items-center gap-8 mb-16">
        <SectionNum n="03" />
        <div>
          <p className="lux-collection mb-1">Spécifications</p>
          <h2 className="lux-title text-3xl">Stack technique</h2>
        </div>
      </div>

      <div className="glass-dark p-8 rounded-none" style={{ borderRadius: 0 }}>
        <TechRow label="Backend"    value="Symfony 7 · PHP 8.3 · REST API" />
        <TechRow label="Frontend"   value="React 18 · TypeScript · Vite" />
        <TechRow label="3D / WebGL" value="Three.js r160 · React Three Fiber" />
        <TechRow label="Styling"    value="Tailwind CSS · Framer Motion" />
        <TechRow label="Base de données" value="MySQL 8 · Doctrine ORM" />
        <TechRow label="Auth"       value="JWT · ROLE_ADMIN · ROLE_USER" />
        <TechRow label="Deploy"     value="Vercel · VPS Ubuntu · Nginx" />
        <TechRow label="CMS"        value="WordPress · ACF · WooCommerce" />
      </div>
    </section>
  )
}

// ── Page assemblée ────────────────────────────────────────────────────────────
export default function LuxuryHome() {
  return (
    <div style={{ background: 'var(--obsidian)' }}>
      <HeroSection />
      <ExpertiseSection />
      <PointillismSphere />
      <SpecsSection />

      {/* Footer minimal */}
      <footer className="py-16 px-12 text-center border-t"
        style={{ borderColor: 'rgba(201,168,76,0.08)' }}>
        <p className="lux-gold" style={{ fontFamily: 'Space Grotesk', fontSize: '24px', fontWeight: 700 }}>
          J3DS
        </p>
        <p className="lux-label mt-3" style={{ color: 'rgba(138,155,184,0.3)' }}>
          Jean Dimitri DAMOUR · Développeur Fullstack Premium
        </p>
        <p className="lux-label mt-1" style={{ color: 'rgba(201,168,76,0.25)' }}>
          © {new Date().getFullYear()} · Crafting Digital Excellence
        </p>
      </footer>
    </div>
  )
}
