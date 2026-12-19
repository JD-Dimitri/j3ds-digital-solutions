import { motion } from 'framer-motion'

const icons = { 'Développement Web':'🌐','Application Mobile':'📱','API & Backend':'⚡','UI/UX Design':'🎨','Consulting':'💡','Maintenance TMA':'🛡️', default:'💎' }

export default function ServiceCard({ service, index }) {
  const icon = icons[service.title] || icons.default
  return (
    <motion.div
      initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }} transition={{ delay:index*0.1, duration:0.5 }}
      whileHover={{ y:-4 }}
      className="group relative rounded-2xl p-6 overflow-hidden transition-all duration-300"
      style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}
      onMouseEnter={e=>e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.25)'}
      onMouseLeave={e=>e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.08)'}>
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background:'radial-gradient(circle, rgb(var(--gold-rgb) / 0.06) 0%, transparent 70%)' }} />
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ background:'rgb(var(--gold-rgb) / 0.08)', border:'1px solid rgb(var(--gold-rgb) / 0.18)' }}>
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-[var(--gold)]" style={{ color:'var(--white)' }}>
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color:'var(--slate)' }}>{service.description}</p>
      {service.price && (
        <div className="flex items-end gap-1">
          <span className="font-black text-xl gradient-text">{service.price}€</span>
          <span className="text-xs mb-0.5" style={{ color:'rgb(var(--slate-rgb) / 0.4)' }}>/projet</span>
        </div>
      )}
    </motion.div>
  )
}
