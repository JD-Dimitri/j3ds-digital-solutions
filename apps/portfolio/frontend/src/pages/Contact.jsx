import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../services/api'

const inputClass = "input-field"

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', budget:'', message:'' })
  const [sending, setSending] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      await api.post('/api/contact', form)
      toast.success('Message envoyé ! Nous revenons vers vous sous 24h.')
      setForm({ name:'', email:'', phone:'', subject:'', budget:'', message:'' })
    } catch {
      toast.error('Erreur d\'envoi. Réessayez ou écrivez directement à contact@j3ds.fr')
    } finally {
      setSending(false)
    }
  }

  const infos = [
    { icon:'✉️', label:'Email', value:'contact@j3ds.fr', href:'mailto:contact@j3ds.fr' },
    { icon:'📍', label:'Localisation', value:'La Réunion · Paris — Remote OK', href:null },
    { icon:'⏱️', label:'Réponse', value:'Sous 24h ouvrées', href:null },
    { icon:'💼', label:'Disponibilité', value:'Freelance — Missions ouvertes', href:null },
  ]

  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background:'var(--navy)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Contact</div>
          <h2 className="text-4xl md:text-6xl font-black mt-2" style={{ color:'var(--white)' }}>
            Travaillons <span className="gradient-text">ensemble</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto" style={{ color:'var(--slate)' }}>
            Un projet ambitieux ? Décrivez-nous vos besoins — devis gratuit sous 24h.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7 }}
            className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <h3 className="font-bold text-xl mb-3" style={{ color:'var(--white)' }}>Parlons de votre projet</h3>
              <p className="text-sm leading-relaxed" style={{ color:'var(--slate)' }}>
                Que vous ayez besoin d'une application web, d'une API robuste ou d'un
                accompagnement technique, J3DS Digital Solutions est là pour vous.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {infos.map(info => (
                <div key={info.label} className="flex items-center gap-4 rounded-xl p-4 transition-all duration-200"
                  style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
                  <span className="text-xl flex-shrink-0">{info.icon}</span>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color:'var(--slate)' }}>{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-sm font-medium transition-colors" style={{ color:'var(--white)' }}
                        onMouseEnter={e=>e.currentTarget.style.color='var(--gold)'}
                        onMouseLeave={e=>e.currentTarget.style.color='var(--white)'}>
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium" style={{ color:'var(--white)' }}>{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Process */}
            <div className="rounded-2xl p-5" style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
              <h4 className="text-sm font-bold mb-4" style={{ color:'var(--gold)' }}>Notre processus</h4>
              {[['01','Consultation','Analyse de vos besoins et objectifs'],
                ['02','Devis','Proposition détaillée sous 24h'],
                ['03','Développement','Sprints agiles avec points réguliers'],
                ['04','Livraison','Déploiement + formation + support']
              ].map(([n, title, desc]) => (
                <div key={n} className="flex gap-3 mb-3 last:mb-0">
                  <span className="text-xs font-black w-6 flex-shrink-0 mt-0.5" style={{ color:'var(--gold)' }}>{n}</span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color:'var(--white)' }}>{title}</p>
                    <p className="text-xs" style={{ color:'var(--slate)' }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl p-8 flex flex-col gap-5"
            style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Nom complet *</label>
                <input required className={inputClass} placeholder="Jean Dupont" value={form.name} onChange={set('name')} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Email *</label>
                <input required type="email" className={inputClass} placeholder="jean@example.com" value={form.email} onChange={set('email')} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Téléphone</label>
                <input className={inputClass} placeholder="+33 6 XX XX XX XX" value={form.phone} onChange={set('phone')} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Budget estimé</label>
                <select className={inputClass} value={form.budget} onChange={set('budget')}
                  style={{ background:'rgb(var(--navy-rgb) / 0.7)', color: form.budget ? 'var(--white)' : 'rgb(var(--slate-rgb) / 0.45)' }}>
                  <option value="">Sélectionnez</option>
                  <option value="< 500€">Moins de 500€</option>
                  <option value="500€ - 2000€">500€ — 2 000€</option>
                  <option value="2000€ - 5000€">2 000€ — 5 000€</option>
                  <option value="5000€ - 15000€">5 000€ — 15 000€</option>
                  <option value="> 15000€">Plus de 15 000€</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Sujet *</label>
              <input required className={inputClass} placeholder="Création d'une application web e-commerce" value={form.subject} onChange={set('subject')} />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>Message *</label>
              <textarea required rows={5} className={inputClass} style={{ resize:'none' }}
                placeholder="Décrivez votre projet : fonctionnalités souhaitées, délai, contraintes techniques..."
                value={form.message} onChange={set('message')} />
            </div>

            <motion.button type="submit" disabled={sending}
              whileHover={{ scale:1.01 }} whileTap={{ scale:0.99 }}
              className="w-full py-4 text-sm font-bold rounded-xl btn-gold disabled:opacity-50 flex items-center justify-center gap-2 mt-1">
              {sending ? (
                <>
                  <div className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                  Envoi en cours...
                </>
              ) : 'Envoyer le message →'}
            </motion.button>

            <p className="text-center text-xs" style={{ color:'rgb(var(--slate-rgb) / 0.4)' }}>
              Vos données sont confidentielles et ne seront jamais partagées.
            </p>
          </motion.form>
        </div>
      </div>
    </div>
  )
}
