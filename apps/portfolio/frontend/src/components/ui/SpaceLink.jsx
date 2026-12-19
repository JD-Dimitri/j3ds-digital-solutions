import { Link } from 'react-router-dom'
import { SPACES, notReadyMessage, useSiteSettings } from '../../hooks/useSiteSettings'

/**
 * Lien vers un espace (« experience_3d » ou « agency_ai »).
 * Espace désactivé dans /admin : le lien reste visible mais grisé,
 * et un clic affiche « En cours de développement » au lieu d'ouvrir la page.
 */
export default function SpaceLink({ space, className = '', style, children }) {
  const { settings } = useSiteSettings()
  const enabled = settings[space]

  return (
    <Link to={SPACES[space].path} className={className}
      aria-disabled={!enabled}
      style={{ ...style, opacity: enabled ? 1 : 0.55 }}
      onClick={e => { if (!enabled) { e.preventDefault(); notReadyMessage(space) } }}>
      {children}
    </Link>
  )
}
