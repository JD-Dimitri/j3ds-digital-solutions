import { motion } from 'framer-motion'
import SkillCard from '../components/ui/SkillCard'

const groups = [
  {
    category:'Frontend',
    skills:[
      { name:'React',         icon:'⚛️', level:'Expert',        percent:92 },
      { name:'TypeScript',    icon:'🔷', level:'Avancé',         percent:85 },
      { name:'Tailwind CSS',  icon:'🎨', level:'Expert',         percent:95 },
      { name:'Framer Motion', icon:'🎞️', level:'Avancé',         percent:80 },
      { name:'Next.js',       icon:'▲',  level:'Avancé',         percent:82 },
      { name:'Vue.js',        icon:'💚', level:'Intermédiaire',  percent:70 },
    ],
  },
  {
    category:'Backend',
    skills:[
      { name:'Symfony',  icon:'🎵', level:'Expert',       percent:92 },
      { name:'PHP 8',    icon:'🐘', level:'Expert',       percent:90 },
      { name:'Node.js',  icon:'🟩', level:'Avancé',       percent:78 },
      { name:'Laravel',  icon:'🔴', level:'Avancé',       percent:75 },
      { name:'GraphQL',  icon:'◈',  level:'Intermédiaire',percent:65 },
      { name:'REST API', icon:'🔌', level:'Expert',       percent:95 },
    ],
  },
  {
    category:'DevOps & Outils',
    skills:[
      { name:'MySQL',  icon:'🗄️', level:'Expert',        percent:88 },
      { name:'Docker', icon:'🐳', level:'Avancé',         percent:80 },
      { name:'Git',    icon:'🌿', level:'Expert',         percent:95 },
      { name:'Linux',  icon:'🐧', level:'Avancé',         percent:82 },
      { name:'CI/CD',  icon:'🚀', level:'Intermédiaire',  percent:70 },
      { name:'Figma',  icon:'🎭', level:'Avancé',         percent:78 },
    ],
  },
]

export default function Skills() {
  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background:'var(--navy)' }}>
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Compétences</div>
          <h2 className="text-4xl md:text-6xl font-black mt-2" style={{ color:'var(--white)' }}>
            Stack <span className="gradient-text">technique</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm" style={{ color:'var(--slate)' }}>
            Des technologies modernes, maîtrisées en profondeur pour des livrables de qualité premium.
          </p>
        </motion.div>

        <div className="flex flex-col gap-14">
          {groups.map((g, gi) => (
            <div key={g.category}>
              <motion.h3
                initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }}
                className="font-bold text-lg mb-6 flex items-center gap-3"
                style={{ color:'var(--white)' }}>
                <span className="w-6 h-0.5 rounded-full" style={{ background:'var(--gold)' }} />
                {g.category}
                <span className="w-24 h-px opacity-30" style={{ background:'var(--gold)' }} />
              </motion.h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {g.skills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={gi*6+i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="mt-20">
          <div className="gold-line mb-12" />
          <h3 className="text-center font-bold text-xl mb-8" style={{ color:'var(--white)' }}>
            Certifications & Formations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title:'DWWM', org:'Titre RNCP Niv.5 — Développeur Web & Web Mobile', year:'2022' },
              { title:'Symfony Certified', org:'Symfony Best Practices & Architecture', year:'2023' },
              { title:'React Advanced', org:'Patterns avancés, Performance, Testing', year:'2024' },
            ].map((cert, i) => (
              <motion.div key={cert.title}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*0.1 }}
                className="rounded-xl p-5 flex items-start gap-4"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.12)' }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ background:'rgb(var(--gold-rgb) / 0.1)', border:'1px solid rgb(var(--gold-rgb) / 0.2)' }}>
                  🏆
                </div>
                <div>
                  <p className="font-bold text-sm gradient-text">{cert.title}</p>
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color:'var(--slate)' }}>{cert.org}</p>
                  <p className="text-xs mt-1.5 font-semibold" style={{ color:'rgb(var(--gold-rgb) / 0.5)' }}>{cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
