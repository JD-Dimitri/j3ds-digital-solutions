import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import Logo from '../components/ui/Logo'

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      toast.success('Connexion réussie !')
      navigate(user.roles?.includes('ROLE_ADMIN') ? '/admin' : '/')
    } catch {
      toast.error('Email ou mot de passe incorrect.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative" style={{ background:'var(--navy)' }}>
      <div className="absolute inset-0 grid-overlay" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:'radial-gradient(ellipse at 50% 40%, rgb(var(--gold-rgb) / 0.04) 0%, transparent 65%)' }} />

      <div className="w-full max-w-md relative">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}>
          <div className="flex flex-col items-center mb-10">
            <Link to="/"><Logo size="lg" showSlogan /></Link>
            <div className="gold-line w-32 my-6" />
            <h1 className="font-black text-2xl" style={{ color:'var(--white)' }}>Espace personnel</h1>
            <p className="text-sm mt-1" style={{ color:'var(--slate)' }}>Connectez-vous à votre compte</p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl p-8 flex flex-col gap-5"
            style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.12)' }}>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Adresse email</label>
              <input type="email" required className="input-field" placeholder="vous@exemple.com"
                value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Mot de passe</label>
              <input type="password" required className="input-field" placeholder="••••••••"
                value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
            </div>

            {/* Roles info */}
            <div className="rounded-xl p-3 text-xs" style={{ background:'rgb(var(--gold-rgb) / 0.05)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
              <p className="font-semibold mb-1.5" style={{ color:'var(--gold)' }}>Accès selon votre rôle :</p>
              <div className="flex flex-col gap-1" style={{ color:'var(--slate)' }}>
                <span>🛡️ <strong style={{ color:'var(--white)' }}>Admin</strong> — Gestion complète (projets, services, uploads, dashboard)</span>
                <span>👤 <strong style={{ color:'var(--white)' }}>Utilisateur</strong> — Consultation du portfolio</span>
              </div>
            </div>

            <motion.button type="submit" disabled={loading}
              whileHover={{ scale:1.01 }} whileTap={{ scale:0.99 }}
              className="w-full py-4 text-sm font-bold rounded-xl btn-gold disabled:opacity-50 flex items-center justify-center gap-2 mt-1">
              {loading ? <div className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" /> : 'Se connecter →'}
            </motion.button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color:'var(--slate)' }}>
            Pas encore de compte ?{' '}
            <Link to="/register" className="font-semibold transition-colors" style={{ color:'var(--gold)' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--gold-light)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--gold)'}>
              Créer un compte
            </Link>
          </p>
          <p className="text-center mt-4">
            <Link to="/" className="text-xs transition-colors" style={{ color:'rgb(var(--slate-rgb) / 0.3)' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--slate)'}
              onMouseLeave={e=>e.currentTarget.style.color='rgb(var(--slate-rgb) / 0.3)'}>
              ← Retour au site
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
