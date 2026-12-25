import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth'
import Logo from '../ui/Logo'
import ThemeSwitcher from '../ui/ThemeSwitcher'
import SpaceLink from '../ui/SpaceLink'

const publicLinks = [
  { to: '/',          label: 'Accueil' },
  { to: '/a-propos',     label: 'À propos' },
  { to: '/competences',    label: 'Compétences' },
  { to: '/projets',  label: 'Projets' },
  { to: '/services',  label: 'Services' },
  { to: '/tarifs',   label: 'Tarifs' },
  { to: '/contact',   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const isAdmin = user?.roles?.includes('ROLE_ADMIN')

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => setMenuOpen(false), [location.pathname])

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={scrolled ? {
        background: 'rgb(var(--navy-rgb) / 0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgb(var(--gold-rgb) / 0.1)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
      } : { background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <Logo size="md" />
        </Link>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-0.5">
          {publicLinks.map(({ to, label }) => {
            const active = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className="relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg"
                style={{ color: active ? 'var(--gold)' : 'rgb(var(--slate-light-rgb) / 0.7)' }}
                onMouseEnter={e => !active && (e.currentTarget.style.color = 'var(--white)')}
                onMouseLeave={e => !active && (e.currentTarget.style.color = 'rgb(var(--slate-light-rgb) / 0.7)')}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'rgb(var(--gold-rgb) / 0.08)', border: '1px solid rgb(var(--gold-rgb) / 0.18)' }}
                  />
                )}
              </Link>
            )
          })}
          {/* Les deux espaces, activables depuis /admin */}
          <SpaceLink space="experience_3d"
            className="ml-2 px-3.5 py-2 text-sm font-semibold rounded-lg whitespace-nowrap transition-all duration-200"
            style={{ color:'var(--gold)', border:'1px solid rgb(var(--gold-rgb) / 0.3)' }}>
            Expérience 3D
          </SpaceLink>
          <SpaceLink space="agency_ai"
            className="ml-2 px-3.5 py-2 text-sm font-semibold rounded-lg whitespace-nowrap btn-gold">
            J3DS Agency AI
          </SpaceLink>
        </div>

        {/* CTA zone */}
        <div className="hidden xl:flex items-center gap-3">
          <ThemeSwitcher />
          {user ? (
            <>
              {/* User badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                style={{ background: 'rgb(var(--gold-rgb) / 0.06)', border: '1px solid rgb(var(--gold-rgb) / 0.15)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium" style={{ color: 'var(--slate-light)' }}>
                  {isAdmin ? 'Admin' : 'Utilisateur'}
                </span>
              </div>
              {isAdmin && (
                <Link to="/admin" className="btn-gold px-4 py-2 text-sm rounded-xl">
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200"
                style={{ color: 'rgb(var(--slate-rgb) / 0.7)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login"
                className="px-4 py-2 text-sm font-medium transition-colors rounded-xl"
                style={{ color: 'rgb(var(--slate-light-rgb) / 0.7)' }}>
                Connexion
              </Link>
              <Link to="/contact" className="btn-gold px-5 py-2 text-sm rounded-xl">
                Nous contacter
              </Link>
            </>
          )}
        </div>

        {/* Mobile burger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="xl:hidden p-2 flex flex-col gap-1.5">
          {[0,1,2].map(i => (
            <motion.span key={i}
              animate={menuOpen
                ? i===0 ? { rotate:45, y:7 } : i===1 ? { opacity:0 } : { rotate:-45, y:-7 }
                : { rotate:0, y:0, opacity:1 }}
              className="block w-5 h-0.5"
              style={{ background: 'var(--gold)' }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity:0, height:0 }}
            animate={{ opacity:1, height:'auto' }}
            exit={{ opacity:0, height:0 }}
            style={{ background:'rgb(var(--navy-rgb) / 0.97)', backdropFilter:'blur(20px)', borderBottom:'1px solid rgb(var(--gold-rgb) / 0.1)' }}
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {publicLinks.map(({ to, label }) => (
                <Link key={to} to={to}
                  className="py-2.5 text-sm font-medium"
                  style={{ color: location.pathname===to ? 'var(--gold)' : 'var(--slate-light)' }}>
                  {label}
                </Link>
              ))}
              <SpaceLink space="experience_3d" className="py-2.5 text-sm font-semibold" style={{ color:'var(--gold)' }}>Expérience 3D →</SpaceLink>
              <SpaceLink space="agency_ai" className="py-2.5 text-sm font-semibold" style={{ color:'var(--gold)' }}>J3DS Agency AI →</SpaceLink>
              <div className="py-2"><ThemeSwitcher align="left" /></div>
              <div className="pt-3 mt-1 flex gap-3" style={{ borderTop:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                {user ? (
                  <>
                    {isAdmin && <Link to="/admin" className="flex-1 text-center py-2.5 text-sm font-semibold rounded-xl btn-gold">Admin</Link>}
                    <button onClick={handleLogout} className="text-sm px-4 py-2.5 rounded-xl" style={{ color:'var(--slate)', border:'1px solid rgba(255,255,255,0.06)' }}>Déconnexion</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="flex-1 text-center py-2.5 text-sm rounded-xl" style={{ border:'1px solid rgb(var(--gold-rgb) / 0.2)', color:'var(--slate-light)' }}>Connexion</Link>
                    <Link to="/contact" className="flex-1 text-center py-2.5 text-sm font-semibold rounded-xl btn-gold">Contact</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
