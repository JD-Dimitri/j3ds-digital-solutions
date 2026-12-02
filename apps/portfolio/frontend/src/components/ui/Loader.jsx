import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background:'var(--navy)' }}>
      <div className="flex flex-col items-center gap-6">
        <motion.div
          animate={{ boxShadow:['0 0 0 0 rgba(201,168,76,0)', '0 0 0 20px rgba(201,168,76,0.08)', '0 0 0 40px rgba(201,168,76,0)'] }}
          transition={{ duration:2, repeat:Infinity }}>
          <Logo size="lg" />
        </motion.div>
        <div className="w-48 h-0.5 rounded-full overflow-hidden" style={{ background:'rgba(201,168,76,0.1)' }}>
          <motion.div
            initial={{ x:'-100%' }} animate={{ x:'100%' }}
            transition={{ duration:1.4, repeat:Infinity, ease:'easeInOut' }}
            className="h-full w-1/2 rounded-full"
            style={{ background:'linear-gradient(90deg, transparent, var(--gold), transparent)' }}
          />
        </div>
        <p className="text-xs tracking-widest uppercase" style={{ color:'rgba(201,168,76,0.4)' }}>Chargement</p>
      </div>
    </div>
  )
}
