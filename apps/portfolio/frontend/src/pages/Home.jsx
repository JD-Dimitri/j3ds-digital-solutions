import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo'

// Adresse de l'expérience 3D (page statique servie avec le site)
const IMMERSIVE_URL = import.meta.env.VITE_IMMERSIVE_URL || '/experience.html'

// Faits vérifiables uniquement (pas de chiffres inventés)
const facts = [
  { value: 'Symfony · React', label: 'Fullstack, de la base de données à l’interface' },
  { value: 'DWWM', label: 'Titre RNCP niveau 5, Développeur Web et Web Mobile' },
  { value: 'Réunion ↔ Paris', label: 'Freelance, missions en remote' },
  { value: 'JWT · API REST', label: 'Applications sécurisées, administrables' },
]

// Réalisations : seuls les noms de domaine sont affichés. Titres, descriptions et visuels
// seront ajoutés quand ils auront été fournis.
const realisations = [
  { name: 'mayalabdel.com',   href: 'https://www.mayalabdel.com' },
  { name: 'mon-plombier.fr',  href: 'https://www.mon-plombier.fr' },
  { name: 'diditime.fr',      href: 'https://www.diditime.fr' },
  { name: 'jeuxcomplets.fr',  href: 'https://www.jeuxcomplets.fr' },
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})
const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
}

/** Bascule Standard ⇄ Expérience 3D (page statique immersive) */
function ModeSwitch() {
  return (
    <div role="group" aria-label="Choix de l’édition du portfolio"
      className="inline-flex items-center rounded-full p-1"
      style={{ background: 'rgb(var(--navy-mid-rgb) / 0.85)', border: '1px solid rgb(var(--gold-rgb) / 0.2)' }}>
      <span aria-current="true" className="px-5 py-2 text-xs font-semibold tracking-widest uppercase rounded-full"
        style={{ background: 'linear-gradient(135deg,var(--gold-dark),var(--gold))', color: 'var(--navy)' }}>
        Standard
      </span>
      <a href={IMMERSIVE_URL}
        className="px-5 py-2 text-xs font-semibold tracking-widest uppercase rounded-full transition-colors"
        style={{ color: 'var(--gold)' }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgb(var(--gold-rgb) / 0.12)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
        Expérience 3D
      </a>
    </div>
  )
}

export default function Home() {
  return (
    <div className="relative overflow-hidden" style={{ background: 'var(--navy)' }}>
      {/* Fond : grille + halos */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgb(var(--gold-rgb) / 0.07) 0%, transparent 65%)' }} />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pt-32 pb-24 min-h-screen flex flex-col justify-center">
        <motion.div {...fade(0)} className="flex justify-center mb-14"><ModeSwitch /></motion.div>

        <div className="flex flex-col items-center text-center gap-8">
          <motion.div {...fade(0.05)}><Logo size="xl" showSlogan /></motion.div>

          <motion.h1 {...fade(0.15)}
            className="font-black tracking-tight leading-[0.95] text-5xl sm:text-6xl md:text-8xl">
            <span style={{ color: 'var(--white)' }}>Des applications web</span><br />
            <span className="gradient-text glow-text">d’exception</span>
          </motion.h1>

          <motion.p {...fade(0.25)} className="max-w-2xl text-lg md:text-xl leading-relaxed" style={{ color: 'var(--slate-light)' }}>
            Jean Dimitri DAMOUR, développeur fullstack freelance. Je conçois des sites et des applications
            sur mesure avec <span style={{ color: 'var(--gold)' }}>Symfony</span> et{' '}
            <span style={{ color: 'var(--gold)' }}>React</span>, depuis La Réunion et Paris.
          </motion.p>

          <motion.div {...fade(0.35)} className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <Link to="/contact" className="btn-gold px-9 py-4 text-sm rounded-xl">Démarrer un projet →</Link>
            <a href={IMMERSIVE_URL}
              className="px-9 py-4 text-sm font-semibold rounded-xl transition-all duration-300"
              style={{ border: '1px solid rgb(var(--gold-rgb) / 0.3)', color: 'var(--gold)' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgb(var(--gold-rgb) / 0.08)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
              Entrer dans l’expérience 3D
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── FAITS ──────────────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-28">
        <div className="gold-line mb-14" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map((f, i) => (
            <motion.div key={f.value} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="glass rounded-2xl p-6 card-hover" style={{ border: '1px solid rgb(var(--gold-rgb) / 0.12)' }}>
              <p className="text-xl font-black gradient-text mb-2">{f.value}</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--slate)' }}>{f.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── RÉALISATIONS ───────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-28">
        <motion.div {...reveal} className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="badge-gold mb-4">Réalisations</div>
            <h2 className="text-3xl md:text-5xl font-black" style={{ color: 'var(--white)' }}>
              Sites <span className="gradient-text">en ligne</span>
            </h2>
          </div>
          <Link to="/projects" className="text-sm" style={{ color: 'var(--gold)' }}>Tous les projets →</Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {realisations.map((r, i) => (
            <motion.a key={r.name} href={r.href} target="_blank" rel="noreferrer"
              {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }}
              className="group flex items-center justify-between rounded-2xl p-6 card-hover"
              style={{ background: 'var(--navy-surface)', border: '1px solid rgb(var(--gold-rgb) / 0.1)' }}>
              <span className="text-lg font-bold" style={{ color: 'var(--white)' }}>{r.name}</span>
              <span className="text-sm transition-transform group-hover:translate-x-1" style={{ color: 'var(--gold)' }}>Visiter ↗</span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ── BASCULE VERS L'EXPÉRIENCE 3D ───────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-32">
        <motion.a href={IMMERSIVE_URL} {...reveal}
          className="group relative block rounded-3xl overflow-hidden p-10 md:p-16 text-center"
          style={{ background: 'linear-gradient(160deg, var(--navy-mid), var(--navy))', border: '1px solid rgb(var(--gold-rgb) / 0.25)' }}>
          <div className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 120%, rgb(var(--gold-rgb) / 0.18), transparent 60%)' }} />
          <p className="relative text-xs tracking-[0.3em] uppercase mb-5" style={{ color: 'rgb(var(--gold-rgb) / 0.7)' }}>
            Édition immersive
          </p>
          <h2 className="relative text-3xl md:text-5xl font-black mb-5">
            <span style={{ color: 'var(--white)' }}>Entrez dans le </span>
            <span className="gradient-text">cube</span>
          </h2>
          <p className="relative max-w-xl mx-auto mb-8" style={{ color: 'var(--slate-light)' }}>
            Un portfolio à regarder de l’intérieur : six vidéos autour de vous, la vue qui se recentre
            quand vous vous arrêtez, le son qui suit votre regard.
          </p>
          <span className="relative btn-gold inline-block px-9 py-4 text-sm rounded-xl">Passer à l’expérience 3D →</span>
        </motion.a>
      </section>
    </div>
  )
}
