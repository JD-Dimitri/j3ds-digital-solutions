import { motion } from 'framer-motion'

export default function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }}
      viewport={{ once:true }} transition={{ delay:index*0.05, duration:0.4 }}
      whileHover={{ scale:1.04, y:-3 }}
      className="group relative rounded-xl p-4 flex flex-col items-center gap-3 transition-all duration-300"
      style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}
      onMouseEnter={e=>e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.3)'}
      onMouseLeave={e=>e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.08)'}>
      <div className="text-3xl">{skill.icon}</div>
      <div className="text-center">
        <p className="font-semibold text-sm" style={{ color:'var(--white)' }}>{skill.name}</p>
        <p className="text-xs mt-0.5" style={{ color:'var(--slate)' }}>{skill.level}</p>
      </div>
      <div className="w-full h-0.5 rounded-full overflow-hidden" style={{ background:'rgb(var(--gold-rgb) / 0.1)' }}>
        <motion.div
          initial={{ width:0 }} whileInView={{ width:`${skill.percent}%` }}
          viewport={{ once:true }} transition={{ duration:1.1, delay:index*0.05+0.3 }}
          className="h-full rounded-full"
          style={{ background:'linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light))' }}
        />
      </div>
    </motion.div>
  )
}
