import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const plans = [
  {
    name:'Starter',
    price:499,
    description:'Idéal pour les landing pages et sites vitrines',
    features:[
      'Site vitrine (5 pages)',
      'Design responsive premium',
      'Formulaire de contact',
      'SEO de base',
      'Hébergement 1 an inclus',
      'Délai : 1–2 semaines',
    ],
    cta:'Choisir Starter',
    popular:false,
  },
  {
    name:'Pro',
    price:1999,
    description:'Application web complète avec backend',
    features:[
      'Application fullstack React + Symfony',
      'Dashboard admin sécurisé',
      'API REST + authentification JWT',
      'Base de données MySQL',
      'Upload fichiers (PDF, images)',
      'Déploiement VPS inclus',
      'Support 3 mois',
      'Délai : 3–4 semaines',
    ],
    cta:'Choisir Pro',
    popular:true,
  },
  {
    name:'Enterprise',
    price:null,
    description:'Projets complexes sur mesure',
    features:[
      'Architecture micro-services',
      'Docker + CI/CD complet',
      'Tests automatisés',
      'Performance & monitoring',
      'SLA garanti',
      'Support 12 mois dédié',
      'Formation équipe',
      'Délai : selon cahier des charges',
    ],
    cta:'Demander un devis',
    popular:false,
  },
]

const faqs = [
  { q:'Les prix sont-ils TTC ou HT ?', a:'Tous les prix affichés sont HT. La TVA applicable sera précisée sur le devis.' },
  { q:'Est-il possible de financer le projet ?', a:'Oui, nous proposons un paiement en 3 fois sans frais sur demande.' },
  { q:'Que comprend le support ?', a:'Correction de bugs, mises à jour mineures et accompagnement par email et visio.' },
  { q:'Avez-vous des références ?', a:'Oui, nous pouvons partager des études de cas sur demande lors d\'un premier appel.' },
]

export default function Pricing() {
  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background:'var(--navy)' }}>
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Tarifs</div>
          <h2 className="text-4xl md:text-6xl font-black mt-2" style={{ color:'var(--white)' }}>
            Prix <span className="gradient-text">transparents</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm" style={{ color:'var(--slate)' }}>
            Pas de surprise. Des forfaits clairs adaptés à chaque projet.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div key={plan.name}
              initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:i*0.1 }} whileHover={{ y:-4 }}
              className="relative rounded-2xl p-8 transition-all duration-300"
              style={plan.popular ? {
                background:'linear-gradient(160deg, rgb(var(--navy-card-rgb) / 0.95), rgb(var(--navy-mid-rgb) / 0.95))',
                border:'1px solid rgb(var(--gold-rgb) / 0.4)',
                boxShadow:'0 0 60px rgb(var(--gold-rgb) / 0.1), 0 24px 60px rgba(0,0,0,0.4)',
              } : {
                background:'var(--navy-card)',
                border:'1px solid rgb(var(--gold-rgb) / 0.08)',
              }}>

              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1 text-xs font-black rounded-full"
                  style={{ background:'linear-gradient(135deg,var(--gold-dark),var(--gold))', color:'var(--navy)', letterSpacing:'0.08em' }}>
                  ★ POPULAIRE
                </div>
              )}

              <h3 className="font-black text-2xl mb-1" style={{ color:'var(--white)' }}>{plan.name}</h3>
              <p className="text-sm mb-6" style={{ color:'var(--slate)' }}>{plan.description}</p>

              <div className="mb-8">
                {plan.price ? (
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black gradient-text">{plan.price}€</span>
                    <span className="text-xs mb-2" style={{ color:'rgb(var(--slate-rgb) / 0.5)' }}>/projet HT</span>
                  </div>
                ) : (
                  <span className="text-3xl font-black" style={{ color:'var(--white)' }}>Sur devis</span>
                )}
              </div>

              <ul className="flex flex-col gap-2.5 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs"
                      style={{ background:'rgb(var(--gold-rgb) / 0.12)', border:'1px solid rgb(var(--gold-rgb) / 0.25)', color:'var(--gold)' }}>
                      ✓
                    </span>
                    <span style={{ color:'var(--slate-light)' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact"
                className={`block w-full text-center py-3.5 rounded-xl text-sm font-bold transition-all duration-300 ${plan.popular ? 'btn-gold' : ''}`}
                style={!plan.popular ? {
                  border:'1px solid rgb(var(--gold-rgb) / 0.2)',
                  color:'var(--slate-light)',
                } : {}}
                onMouseEnter={e => !plan.popular && (e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.5)')}
                onMouseLeave={e => !plan.popular && (e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.2)')}>
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs mt-8" style={{ color:'rgb(var(--slate-rgb) / 0.3)' }}>
          Prix HT — Devis gratuit et sans engagement sous 24h — Paiement en 3× disponible
        </p>

        {/* FAQ */}
        <motion.div initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="mt-20">
          <div className="gold-line mb-14" />
          <h3 className="text-center font-black text-2xl mb-10" style={{ color:'var(--white)' }}>
            Questions <span className="gradient-text">fréquentes</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {faqs.map((faq, i) => (
              <motion.div key={i}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*0.08 }}
                className="rounded-xl p-5"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
                <p className="font-semibold text-sm mb-2" style={{ color:'var(--gold)' }}>{faq.q}</p>
                <p className="text-sm leading-relaxed" style={{ color:'var(--slate)' }}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
