import { motion } from 'framer-motion'
import { getUploadUrl } from '../../services/api'

export default function ProjectCard({ project, onDelete, isAdmin }) {
  const imageUrl = project.image ? getUploadUrl(project.image) : null
  return (
    <motion.div
      initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }} whileHover={{ y:-6 }}
      transition={{ duration:0.5, ease:[0.22,1,0.36,1] }}
      className="group relative rounded-2xl overflow-hidden card-hover"
      style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden" style={{ background:'var(--navy-surface)' }}>
        {imageUrl ? (
          <img src={imageUrl} alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl opacity-10">💎</div>
        )}
        <div className="absolute inset-0" style={{ background:'linear-gradient(to top, rgb(var(--navy-rgb) / 0.8) 0%, transparent 60%)' }} />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {project.tech_stack?.slice(0,3).map(t => (
            <span key={t} className="px-2 py-0.5 text-xs font-medium rounded-md"
              style={{ background:'rgb(var(--gold-rgb) / 0.12)', border:'1px solid rgb(var(--gold-rgb) / 0.2)', color:'var(--gold)', backdropFilter:'blur(4px)' }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-[var(--gold)]"
          style={{ color:'var(--white)' }}>
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed line-clamp-2 mb-4" style={{ color:'var(--slate)' }}>
          {project.description}
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          {project.github_link && (
            <a href={project.github_link} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium transition-colors duration-200"
              style={{ color:'var(--slate)' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--white)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--slate)'}>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          )}
          {project.demo_link && (
            <a href={project.demo_link} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold transition-colors duration-200"
              style={{ color:'var(--gold)' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--gold-light)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--gold)'}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
              Démo live
            </a>
          )}
          {project.pdf_file && (
            <a href={getUploadUrl(project.pdf_file)} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium ml-auto transition-colors duration-200"
              style={{ color:'var(--slate)' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--white)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--slate)'}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              PDF
            </a>
          )}
        </div>
        {isAdmin && onDelete && (
          <button onClick={() => onDelete(project.id)}
            className="mt-4 w-full py-2 text-xs font-medium rounded-lg transition-colors duration-200"
            style={{ color:'rgba(248,113,113,0.7)', border:'1px solid rgba(248,113,113,0.15)' }}
            onMouseEnter={e=>{ e.currentTarget.style.color='rgb(248,113,113)'; e.currentTarget.style.background='rgba(248,113,113,0.07)' }}
            onMouseLeave={e=>{ e.currentTarget.style.color='rgba(248,113,113,0.7)'; e.currentTarget.style.background='transparent' }}>
            Supprimer
          </button>
        )}
      </div>
    </motion.div>
  )
}
