import { useState } from 'react'
import toast from 'react-hot-toast'
import { SPACES, useSiteSettings } from '../../hooks/useSiteSettings'

/**
 * /admin → « Accès espaces » : active ou désactive les liens
 * « Expérience 3D » et « J3DS Agency AI ».
 * Désactivé : le lien reste visible, un clic affiche « En cours de développement ».
 */
export default function SpacesAdmin() {
  const { settings, setEnabled } = useSiteSettings()
  const [busy, setBusy] = useState(null)

  const toggle = async (key) => {
    setBusy(key)
    try {
      await setEnabled(key, !settings[key])
      toast.success(`${SPACES[key].label} : ${settings[key] ? 'désactivé' : 'activé'}`)
    } catch {
      toast.error('Le réglage n’a pas pu être enregistré')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="max-w-2xl space-y-4">
      <div>
        <h2 className="text-xl font-bold" style={{ color: 'var(--white)' }}>Accès aux espaces</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--slate)' }}>
          Un espace désactivé reste visible dans le menu, mais un clic affiche « En cours de développement ».
        </p>
      </div>

      {Object.entries(SPACES).map(([key, space]) => (
        <div key={key} className="flex items-center justify-between gap-4 rounded-2xl p-5"
          style={{ background: 'var(--navy-surface)', border: '1px solid var(--navy-border)' }}>
          <div>
            <p className="font-semibold" style={{ color: 'var(--white)' }}>{space.label}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--slate)' }}>
              {space.path} · {settings[key] ? 'ouvert aux visiteurs' : 'en cours de développement'}
            </p>
          </div>
          <button type="button" role="switch" aria-checked={!!settings[key]} aria-label={`Activer ${space.label}`}
            disabled={busy === key} onClick={() => toggle(key)}
            className="relative w-14 h-8 rounded-full transition-colors flex-none disabled:opacity-50"
            style={{ background: settings[key] ? 'var(--gold)' : 'var(--navy-card)', border: '1px solid var(--navy-border)' }}>
            <span className="absolute top-1 w-6 h-6 rounded-full transition-all"
              style={{ left: settings[key] ? '28px' : '4px', background: settings[key] ? 'var(--on-gold)' : 'var(--slate)' }} />
          </button>
        </div>
      ))}
    </div>
  )
}
