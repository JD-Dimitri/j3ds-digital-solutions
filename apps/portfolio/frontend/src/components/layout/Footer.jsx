import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from '../ui/Logo'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{ borderTop:'1px solid rgb(var(--gold-rgb) / 0.1)', background:'var(--navy-mid)' }}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Logo size="md" showSlogan />
            <p className="mt-4 text-sm leading-relaxed" style={{ color:'var(--slate)' }}>
              Agence digitale spécialisée dans le développement d'applications web premium.
              Qualité, performance, innovation.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color:'var(--white)' }}>Navigation</h4>
            <div className="flex flex-col gap-2">
              {[['Accueil','/'],['Projets','/projects'],['Services','/services'],['Tarifs','/pricing'],['Contact','/contact']].map(([l,to]) => (
                <Link key={l} to={to} className="text-sm transition-colors duration-200"
                  style={{ color:'var(--slate)' }}
                  onMouseEnter={e=>e.currentTarget.style.color='var(--gold)'}
                  onMouseLeave={e=>e.currentTarget.style.color='var(--slate)'}>
                  {l}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color:'var(--white)' }}>Contact</h4>
            <div className="flex flex-col gap-2 text-sm" style={{ color:'var(--slate)' }}>
              <span>contact@j3ds.fr</span>
              <span>La Réunion · Paris</span>
              <span>+33 (0)6 XX XX XX XX</span>
            </div>
            <div className="flex gap-4 mt-5">
              {['GitHub','LinkedIn','Twitter'].map(s => (
                <motion.a key={s} href="#" whileHover={{ y:-2 }}
                  className="text-xs font-medium transition-colors duration-200"
                  style={{ color:'rgb(var(--slate-rgb) / 0.5)' }}
                  onMouseEnter={e=>e.currentTarget.style.color='var(--gold)'}
                  onMouseLeave={e=>e.currentTarget.style.color='rgb(var(--slate-rgb) / 0.5)'}>
                  {s}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="gold-line my-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color:'rgb(var(--slate-rgb) / 0.35)' }}>© {year} J3DS Digital Solutions. Tous droits réservés.</p>
          <p className="text-xs" style={{ color:'rgb(var(--gold-rgb) / 0.4)' }}>Crafting Digital Excellence</p>
        </div>
      </div>
    </footer>
  )
}
