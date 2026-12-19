import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo'
import SpaceLink from '../components/ui/SpaceLink'

/*
 * Accueil — base : portfolio bleu local (portfolio-jd3s), style Monograph disponible par le thème.
 * Les deux espaces passent par SpaceLink : fermés dans /admin, ils affichent « En cours de développement ».
 */

const stack = ['React', 'Symfony', 'TypeScript', 'MySQL', 'Docker', 'Tailwind CSS', 'Three.js']

// Chiffres à fournir par Dimitri : « X » en attendant (décision du 19/12/2026).
// Ne jamais remplacer X par une valeur non vérifiée.
const stats = [
  { value: 'X',   label: 'Projets livrés' },
  { value: 'X',   label: 'Clients satisfaits' },
  { value: 'X ans', label: 'D’expérience' },
  { value: 'X %', label: 'Satisfaction' },
]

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

const spaces = [
  {
    space: 'experience_3d', kicker: 'Développeur web, explorateur 3D',
    title: 'Expérience 3D',
    text: 'Le globe des mots du web, l’ordinateur assemblé de l’atome de silicium au bureau, et le cube vidéo.',
    cta: 'Entrer dans l’expérience 3D →',
  },
  {
    space: 'agency_ai', kicker: 'Nouvelle offre',
    title: 'J3DS Agency AI',
    text: 'Votre communication produite par une assistante IA et relue par un référent humain, plus des projets sur mesure.',
    cta: 'Découvrir l’offre →',
  },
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

export default function Home() {
  return (
    <div className="relative overflow-hidden" style={{ background: 'var(--navy)' }}>
      {/* Fond : grille + halo */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgb(var(--gold-rgb) / 0.07) 0%, transparent 65%)' }} />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pt-36 pb-24 min-h-screen flex flex-col justify-center">
        <div className="flex flex-col items-center text-center gap-8">
          <motion.div {...fade(0)}>
            <div className="badge-gold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Disponible pour missions freelance
            </div>
          </motion.div>

          <motion.div {...fade(0.05)}><Logo size="xl" showSlogan /></motion.div>

          <motion.h1 {...fade(0.12)} className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">
            <span style={{ color: 'var(--white)' }}>Jean Dimitri</span><br />
            <span className="gradient-text glow-text">DAMOUR</span><br />
            <span style={{ color: 'var(--slate)' }}>Développeur fullstack</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--slate-light)' }}>
            Je conçois et développe des sites internet <span style={{ color: 'var(--gold)' }}>premium</span> avec
            Symfony et React, avec une spécialisation dans le domaine du luxe, à l’image de{' '}
            <a href="https://www.mayalabdel.com" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-4" style={{ color: 'var(--white)', textDecorationColor: 'rgb(var(--gold-rgb) / 0.4)' }}>
              mayalabdel.com
            </a>.
          </motion.p>

          <motion.div {...fade(0.28)} className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/projects" className="btn-gold px-8 py-4 text-sm rounded-xl">Voir mes projets →</Link>
            <Link to="/contact" className="px-8 py-4 text-sm font-semibold rounded-xl transition-colors"
              style={{ border: '1px solid rgb(var(--gold-rgb) / 0.25)', color: 'var(--slate-light)' }}>
              Travailler ensemble
            </Link>
          </motion.div>

          <motion.ul {...fade(0.36)} className="flex flex-wrap justify-center gap-2" aria-label="Technologies">
            {stack.map(t => (
              <li key={t} className="px-3 py-1 text-xs font-medium rounded-full"
                style={{ background: 'rgb(var(--navy-mid-rgb) / 0.8)', border: '1px solid rgb(var(--gold-rgb) / 0.15)', color: 'var(--slate)' }}>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ── CHIFFRES (X = à remplir) ────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-16">
        <div className="gold-line mb-14" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((st, i) => (
            <motion.div key={st.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="text-center rounded-2xl p-6" style={{ background: 'var(--navy-surface)', border: '1px solid rgb(var(--gold-rgb) / 0.1)' }}>
              <p className="text-4xl font-black gradient-text">{st.value}</p>
              <p className="text-xs uppercase tracking-widest mt-2" style={{ color: 'var(--slate)' }}>{st.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FAITS ──────────────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-28">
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

      {/* ── LES DEUX ESPACES ───────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-32 grid grid-cols-1 md:grid-cols-2 gap-5">
        {spaces.map((s, i) => (
          <motion.div key={s.space} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
            <SpaceLink space={s.space}
              className="group relative block h-full rounded-3xl overflow-hidden p-10"
              style={{ background: 'linear-gradient(160deg, var(--navy-mid), var(--navy))', border: '1px solid rgb(var(--gold-rgb) / 0.25)' }}>
              <div className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 120%, rgb(var(--gold-rgb) / 0.18), transparent 60%)' }} />
              <p className="relative text-xs tracking-[0.25em] uppercase mb-4" style={{ color: 'rgb(var(--gold-rgb) / 0.8)' }}>{s.kicker}</p>
              <h2 className="relative text-3xl md:text-4xl font-black mb-4" style={{ color: 'var(--white)' }}>{s.title}</h2>
              <p className="relative mb-8" style={{ color: 'var(--slate-light)' }}>{s.text}</p>
              <span className="relative btn-gold inline-block px-7 py-3 text-sm rounded-xl">{s.cta}</span>
            </SpaceLink>
          </motion.div>
        ))}
      </section>
    </div>
  )
}
