import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { getSettings, updateSetting } from '../services/api'

/**
 * Accès aux espaces « Expérience 3D » et « J3DS Agency AI », réglé dans /admin.
 * Tant que l'API n'a pas répondu, ou si elle échoue, les espaces sont considérés
 * comme désactivés : on n'ouvre jamais un espace non finalisé par erreur.
 */
export const SPACES = {
  experience_3d: { label: 'Expérience 3D',  path: '/experience' },
  agency_ai:     { label: 'J3DS Agency AI', path: '/agency' },
}

const SettingsContext = createContext(null)

export const SiteSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({ experience_3d: false, agency_ai: false })
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    getSettings()
      .then(res => setSettings(s => ({ ...s, ...res.data })))
      .catch(() => { /* API absente : espaces fermés */ })
      .finally(() => setLoaded(true))
  }, [])

  const setEnabled = useCallback(async (key, enabled) => {
    const res = await updateSetting(key, enabled)
    setSettings(s => ({ ...s, ...res.data }))
  }, [])

  return (
    <SettingsContext.Provider value={{ settings, loaded, setEnabled }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSiteSettings = () => useContext(SettingsContext)

export const notReadyMessage = (key) =>
  toast(`${SPACES[key].label} : en cours de développement`, { icon: '🚧', id: `not-ready-${key}` })
