import { createContext, useContext, useEffect, useState } from 'react'

/**
 * Les 4 thèmes du site (validés par Dimitri le 19/12/2026 : bleu par défaut, sans le doré). Chacun ne change que des variables CSS
 * (voir src/index.css, blocs [data-theme]) : la structure reste la même.
 */
export const THEMES = [
  { id: 'bleu',      label: 'Bleu',      swatch: 'linear-gradient(135deg,#3A6EE0,#080E1A)' },
  { id: 'monograph', label: 'Monograph', swatch: 'linear-gradient(135deg,#C9A227,#05140A 60%)' },
  { id: 'clair',     label: 'Clair',     swatch: '#F6F8FA' },
  { id: 'sombre',    label: 'Sombre',    swatch: '#0D1117' },
]
export const DEFAULT_THEME = 'bleu' 

const STORAGE_KEY = 'j3ds-theme'
const ThemeContext = createContext(null)

const initialTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (THEMES.some(t => t.id === saved)) return saved
  } catch { /* stockage indisponible : thème par défaut */ }
  return DEFAULT_THEME
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(STORAGE_KEY, theme) } catch { /* ignoré */ }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
