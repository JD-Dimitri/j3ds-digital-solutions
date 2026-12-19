import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import Logo from '../components/ui/Logo'

export default function Register() {
  const [form, setForm] = useState({ email:'', password:'', confirm:'' })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) { toast.error('Les mots de passe ne correspondent pas.'); return }
    if (form.password.length < 8) { toast.error('Minimum 8 caractères.'); return }
    setLoading(true)
    try {
      await register({ email:form.email, password:form.password })
      toast.success('Compte créé ! Connectez-vous.')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de l\'inscription.')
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
            <h1 className="font-black text-2xl" style={{ color:'var(--white)' }}>Créer un compte</h1>
            <p className="text-sm mt-1" style={{ color:'var(--slate)' }}>Rejoignez J3DS Digital Solutions</p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl p-8 flex flex-col gap-5"
            style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.12)' }}>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Adresse email *</label>
              <input type="email" required className="input-field" placeholder="vous@exemple.com"
                value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Mot de passe * <span style={{ color:'rgb(var(--slate-rgb) / 0.5)' }}>(min. 8 caractères)</span></label>
              <input type="password" required minLength={8} className="input-field" placeholder="••••••••"
                value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Confirmer le mot de passe *</label>
              <input type="password" required className="input-field" placeholder="••••••••"
                value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} />
            </div>

            <div className="rounded-xl p-3 text-xs" style={{ background:'rgb(var(--gold-rgb) / 0.04)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
              <p style={{ color:'var(--slate)' }}>
                Le premier compte créé reçoit automatiquement les droits <strong style={{ color:'var(--gold)' }}>Admin</strong>.
                Les suivants ont un rôle <strong style={{ color:'var(--white)' }}>Utilisateur</strong> (lecture seule).
              </p>
            </div>

            <motion.button type="submit" disabled={loading}
              whileHover={{ scale:1.01 }} whileTap={{ scale:0.99 }}
              className="w-full py-4 text-sm font-bold rounded-xl btn-gold disabled:opacity-50 flex items-center justify-center gap-2 mt-1">
              {loading ? <div className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" /> : 'Créer mon compte →'}
            </motion.button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color:'var(--slate)' }}>
            Déjà un compte ?{' '}
            <Link to="/login" className="font-semibold" style={{ color:'var(--gold)' }}>Se connecter</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
