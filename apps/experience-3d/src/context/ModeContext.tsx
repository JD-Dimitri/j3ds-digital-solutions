import {
  createContext, useContext, useState, useCallback,
  useRef, useEffect, type ReactNode,
} from 'react'
import type { SiteMode, CubeFaceConfig, VideoConfig } from '../types'
import {
  VIDEO_MAP,
  CUBE_FACES_REUNION,
  CUBE_FACES_PARIS,
} from '../constants/videos'

// ── Interface du contexte ─────────────────────────────────────────────────────

interface ModeContextValue {
  /** Mode actif : 'reunion' | 'paris' */
  mode: SiteMode

  /** Basculer vers l'autre mode */
  toggleMode: () => void

  /** Forcer un mode spécifique */
  setMode: (m: SiteMode) => void

  /** Catalogue vidéos du mode courant */
  videos: Record<string, VideoConfig>

  /** Config faces cube du mode courant */
  cubeFaces: CubeFaceConfig[]

  /** Vidéo par clé pour le mode courant */
  getVideo: (key: string) => VideoConfig | undefined

  /** Est-ce que le logo doit afficher le Globe (cooldown 10 min) */
  showGlobe: boolean

  /** Déclencher le cooldown Globe */
  triggerGlobe: () => void

  /** Timestamp dernier changement de mode */
  lastSwitchAt: number
}

// ── Création du contexte ──────────────────────────────────────────────────────

const ModeContext = createContext<ModeContextValue | null>(null)

// ── Provider ──────────────────────────────────────────────────────────────────

const GLOBE_COOLDOWN_MS = 10 * 60 * 1000 // 10 minutes

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState]    = useState<SiteMode>('reunion')
  const [showGlobe, setShowGlobe] = useState(false)
  const [lastSwitchAt, setLastSwitchAt] = useState(0)
  const globeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // ── Persistance localStorage ─────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem('j3ds-mode') as SiteMode | null
    if (saved === 'paris' || saved === 'reunion') setModeState(saved)
  }, [])

  // ── Setter avec sauvegarde ───────────────────────────────────────────────
  const setMode = useCallback((m: SiteMode) => {
    setModeState(m)
    setLastSwitchAt(Date.now())
    localStorage.setItem('j3ds-mode', m)
  }, [])

  const toggleMode = useCallback(() => {
    setMode(mode === 'reunion' ? 'paris' : 'reunion')
  }, [mode, setMode])

  // ── Globe cooldown ───────────────────────────────────────────────────────
  const triggerGlobe = useCallback(() => {
    setShowGlobe(true)
    if (globeTimerRef.current) clearTimeout(globeTimerRef.current)
    globeTimerRef.current = setTimeout(() => setShowGlobe(false), GLOBE_COOLDOWN_MS)
  }, [])

  useEffect(() => () => { if (globeTimerRef.current) clearTimeout(globeTimerRef.current) }, [])

  // ── Données dérivées du mode courant ────────────────────────────────────
  const videos    = VIDEO_MAP[mode]
  const cubeFaces = mode === 'reunion' ? CUBE_FACES_REUNION : CUBE_FACES_PARIS

  const getVideo = useCallback(
    (key: string) => videos[key],
    [videos]
  )

  // ── Valeur exposée ───────────────────────────────────────────────────────
  const value: ModeContextValue = {
    mode, toggleMode, setMode,
    videos, cubeFaces, getVideo,
    showGlobe, triggerGlobe,
    lastSwitchAt,
  }

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>
}

// ── Hook ─────────────────────────────────────────────────────────────────────

export function useMode(): ModeContextValue {
  const ctx = useContext(ModeContext)
  if (!ctx) throw new Error('useMode must be used inside <ModeProvider>')
  return ctx
}
