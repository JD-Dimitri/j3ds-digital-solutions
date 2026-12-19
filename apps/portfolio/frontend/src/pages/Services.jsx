import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getServices } from '../services/api'
import ServiceCard from '../components/ui/ServiceCard'

const fallback = [
  { id:1, title:'Développement Web',    description:'Applications web sur-mesure avec React et Symfony. Performantes, sécurisées, scalables.', price:1500 },
  { id:2, title:'Application Mobile',   description:'Apps React Native multiplateformes iOS/Android avec backend API REST.', price:2500 },
  { id:3, title:'API & Backend',        description:'API REST robustes, micro-services, authentification JWT, documentation OpenAPI.', price:800 },
  { id:4, title:'UI/UX Design',         description:'Interfaces premium type SaaS, design system, prototypes Figma interactifs.', price:600 },
  { id:5, title:'Consulting',           description:'Audit technique, revue de code, architecture logicielle, formation équipe.', price:150 },
  { id:6, title:'Maintenance TMA',      description:'Mises à jour, monitoring, optimisation performance et sécurité.', price:400 },
]

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    getServices()
      .then(r => setServices(r.data.length ? r.data : fallback))
      .catch(() => setServices(fallback))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background:'var(--navy)' }}>
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Services</div>
          <h2 className="text-4xl md:text-6xl font-black mt-2" style={{ color:'var(--white)' }}>
            Ce que nous <span className="gradient-text">proposons</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm" style={{ color:'var(--slate)' }}>
            Des solutions complètes, du design à la mise en production, adaptées à votre budget.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="rounded-2xl h-48 animate-pulse"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.06)' }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s,i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
        )}

        {/* Process */}
        <motion.div initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="mt-20">
          <div className="gold-line mb-16" />
          <h3 className="text-center font-black text-2xl mb-10" style={{ color:'var(--white)' }}>
            Notre <span className="gradient-text">processus</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { n:'01', title:'Consultation', desc:'Analyse de vos besoins, objectifs et contraintes.' },
              { n:'02', title:'Proposition', desc:'Devis détaillé et planning sous 24h ouvrées.' },
              { n:'03', title:'Développement', desc:'Sprints agiles avec points de suivi réguliers.' },
              { n:'04', title:'Livraison', desc:'Déploiement, formation et support inclus.' },
            ].map((step, i) => (
              <motion.div key={step.n}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*0.1 }}
                className="relative rounded-2xl p-6"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                <span className="text-3xl font-black gradient-text block mb-3">{step.n}</span>
                <h4 className="font-bold mb-2" style={{ color:'var(--white)' }}>{step.title}</h4>
                <p className="text-sm" style={{ color:'var(--slate)' }}>{step.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 z-10"
                    style={{ background:'var(--gold)', opacity:0.4 }} />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="mt-16 text-center rounded-3xl p-12 relative overflow-hidden"
          style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.15)' }}>
          <div className="absolute inset-0 pointer-events-none"
            style={{ background:'radial-gradient(ellipse at 50% 0%, rgb(var(--gold-rgb) / 0.07) 0%, transparent 60%)' }} />
          <h3 className="text-3xl font-black mb-4" style={{ color:'var(--white)' }}>
            Un projet en tête ?
          </h3>
          <p className="mb-8 max-w-md mx-auto text-sm" style={{ color:'var(--slate)' }}>
            Parlons-en. Devis gratuit et sans engagement sous 24h.
          </p>
          <Link to="/contact" className="inline-block px-8 py-4 text-sm font-bold rounded-xl btn-gold">
            Démarrer un projet →
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
