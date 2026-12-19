import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getProjects } from '../services/api'
import ProjectCard from '../components/ui/ProjectCard'

const fallback = [
  { id:1, title:'E-commerce Premium', description:'Plateforme e-commerce avec React, panier Stripe, back-office Symfony complet.', tech_stack:['React','Symfony','MySQL'], github_link:'#', demo_link:'#' },
  { id:2, title:'SaaS Dashboard', description:'Tableau de bord analytique temps réel, graphiques interactifs, exports CSV/PDF.', tech_stack:['React','Chart.js','Node.js'], github_link:'#', demo_link:'#' },
  { id:3, title:'App RH', description:'Gestion congés, fiches de paie, organigramme interactif. Docker + CI/CD.', tech_stack:['Symfony','Vue.js','Docker'], github_link:'#', demo_link:null },
  { id:4, title:'API Immobilier', description:'API REST complète avec JWT, pagination, recherche géolocalisée, OpenAPI.', tech_stack:['Symfony','API Platform','MySQL'], github_link:'#', demo_link:'#' },
  { id:5, title:'App Mobile RDV', description:'Application React Native iOS/Android pour prise de rendez-vous en ligne.', tech_stack:['React Native','Node.js','MongoDB'], github_link:'#', demo_link:null },
  { id:6, title:'Site Vitrine Premium', description:'Site corporate avec animations Framer Motion, CMS headless, SEO optimisé.', tech_stack:['Next.js','Tailwind','Strapi'], github_link:'#', demo_link:'#' },
]

const allFilters = ['Tous','React','Symfony','TypeScript','Vue.js','Node.js','Next.js','Docker']

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState('Tous')

  useEffect(() => {
    getProjects()
      .then(r => setProjects(r.data.length ? r.data : fallback))
      .catch(() => setProjects(fallback))
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'Tous'
    ? projects
    : projects.filter(p => p.tech_stack?.includes(filter))

  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background:'var(--navy)' }}>
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="text-center mb-12">
          <div className="badge-gold mx-auto mb-4">Portfolio</div>
          <h2 className="text-4xl md:text-6xl font-black mt-2" style={{ color:'var(--white)' }}>
            Nos <span className="gradient-text">réalisations</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm" style={{ color:'var(--slate)' }}>
            Des applications concrètes, de la conception au déploiement.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12">
          {allFilters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={filter===f ? {
                background:'linear-gradient(135deg,var(--gold-dark),var(--gold))',
                color:'var(--navy)',
                boxShadow:'0 0 20px rgb(var(--gold-rgb) / 0.25)',
              } : {
                background:'rgb(var(--navy-mid-rgb) / 0.7)',
                border:'1px solid rgb(var(--gold-rgb) / 0.12)',
                color:'var(--slate)',
              }}
              onMouseEnter={e => filter!==f && (e.currentTarget.style.color='var(--white)')}
              onMouseLeave={e => filter!==f && (e.currentTarget.style.color='var(--slate)')}>
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="rounded-2xl h-72 animate-pulse"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.06)' }} />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-sm" style={{ color:'rgb(var(--slate-rgb) / 0.4)' }}>
            Aucun projet pour ce filtre.
          </div>
        )}
      </div>
    </div>
  )
}
