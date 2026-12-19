import { Link } from 'react-router-dom'
import Loader from './Loader'
import { SPACES, useSiteSettings } from '../../hooks/useSiteSettings'

/**
 * Protège une page d'espace : si l'espace est désactivé dans /admin,
 * la page « En cours de développement » remplace son contenu,
 * y compris quand on tape l'adresse directement.
 */
export default function SpaceGate({ space, children }) {
  const { settings, loaded } = useSiteSettings()
  if (!loaded) return <Loader />
  if (settings[space]) return children

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 pt-24">
      <div className="text-center max-w-lg">
        <span className="badge-gold">En cours de développement</span>
        <h1 className="text-4xl md:text-5xl font-black mt-6" style={{ color: 'var(--white)' }}>
          {SPACES[space].label}
        </h1>
        <p className="mt-4" style={{ color: 'var(--slate-light)' }}>
          Cet espace est en préparation et ouvrira prochainement.
        </p>
        <Link to="/" className="btn-gold inline-block mt-8 px-6 py-3 text-sm">Retour au portfolio</Link>
      </div>
    </section>
  )
}
