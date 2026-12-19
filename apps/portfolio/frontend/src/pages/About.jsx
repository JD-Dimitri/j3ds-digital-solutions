import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo'

const infos = [
  { label:'Localisation', value:'La Réunion · Paris' },
  { label:'Disponibilité', value:'Freelance' },
  { label:'Langues', value:'FR / EN' },
  { label:'Certification', value:'DWWM' },
]

export default function About() {
  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background:'var(--navy)' }}>
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">À propos</div>
          <h2 className="text-4xl md:text-6xl font-black mt-2" style={{ color:'var(--white)' }}>
            Qui sommes-<span className="gradient-text">nous ?</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <motion.div initial={{ opacity:0, x:-40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.8 }}
            className="flex justify-center">
            <div className="relative">
              <motion.div
                animate={{ boxShadow:[
                  '0 0 40px rgb(var(--gold-rgb) / 0.1)',
                  '0 0 80px rgb(var(--gold-rgb) / 0.25)',
                  '0 0 40px rgb(var(--gold-rgb) / 0.1)',
                ]}}
                transition={{ duration:4, repeat:Infinity }}
                className="w-72 h-72 rounded-3xl flex items-center justify-center"
                style={{ background:'linear-gradient(135deg, var(--navy-surface), var(--navy-card))', border:'1px solid rgb(var(--gold-rgb) / 0.2)' }}>
                <Logo size="xl" showSlogan />
              </motion.div>
              {/* Badge flottant */}
              <motion.div animate={{ y:[0,-8,0] }} transition={{ duration:3, repeat:Infinity }}
                className="absolute -bottom-4 -right-4 rounded-xl px-4 py-2"
                style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.3)', boxShadow:'0 8px 32px rgba(0,0,0,0.4)' }}>
                <p className="text-sm font-bold gradient-text">5 ans XP</p>
              </motion.div>
              <motion.div animate={{ y:[0,8,0] }} transition={{ duration:3.5, repeat:Infinity }}
                className="absolute -top-4 -left-4 rounded-xl px-4 py-2"
                style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.2)' }}>
                <p className="text-xs font-semibold" style={{ color:'var(--slate-light)' }}>La Réunion · Paris</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.8, delay:0.1 }}
            className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold" style={{ color:'var(--white)' }}>
              Agence digitale spécialisée, basée à La Réunion et à Paris
            </h3>

            <div className="gold-line" />

            <p className="text-sm leading-relaxed" style={{ color:'var(--slate)' }}>
              <strong style={{ color:'var(--white)' }}>J3DS Digital Solutions</strong> conçoit et développe des applications
              web modernes et performantes. React, Symfony, TypeScript — nous maîtrisons
              l'ensemble de la stack pour vous offrir une solution complète, de la conception
              au déploiement.
            </p>
            <p className="text-sm leading-relaxed" style={{ color:'var(--slate)' }}>
              Certifiés DWWM, nous accompagnons startups, PME et agences dans la
              transformation digitale de leurs produits avec une exigence de qualité premium.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3">
              {infos.map(item => (
                <div key={item.label} className="rounded-xl p-4"
                  style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
                  <p className="text-xs mb-1" style={{ color:'var(--slate)' }}>{item.label}</p>
                  <p className="text-sm font-semibold" style={{ color:'var(--white)' }}>{item.value}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-2">
              <a href="/uploads/cv.pdf" target="_blank"
                className="px-6 py-3 text-sm font-bold rounded-xl btn-gold">
                Télécharger CV
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer"
                className="px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300"
                style={{ border:'1px solid rgb(var(--gold-rgb) / 0.2)', color:'var(--slate-light)' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.4)'; e.currentTarget.style.color='var(--gold)' }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.2)'; e.currentTarget.style.color='var(--slate-light)' }}>
                GitHub →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          transition={{ duration:0.7 }} className="mt-24">
          <div className="gold-line mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon:'🎯', title:'Précision', desc:'Chaque ligne de code est pensée pour la performance, la sécurité et la maintenabilité.' },
              { icon:'💎', title:'Excellence', desc:'Des interfaces premium qui reflètent l\'image de marque de nos clients et convertissent.' },
              { icon:'🚀', title:'Innovation', desc:'Veille technologique permanente pour proposer les meilleures solutions du marché.' },
            ].map((v, i) => (
              <motion.div key={v.title}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*0.1 }}
                whileHover={{ y:-4 }}
                className="rounded-2xl p-6 transition-all duration-300"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}
                onMouseEnter={e=>e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.25)'}
                onMouseLeave={e=>e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.08)'}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h4 className="font-bold text-lg mb-2 gradient-text">{v.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color:'var(--slate)' }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
