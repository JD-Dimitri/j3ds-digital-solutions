import { createContext, useContext, useEffect, useState } from 'react'

/**
 * Les 5 thèmes du site. Chacun ne change que des variables CSS
 * (voir src/index.css, blocs [data-theme]) : la structure reste la même.
 */
export const THEMES = [
  { id: 'sombre',    label: 'Sombre',    swatch: '#0D1117' },
  { id: 'clair',     label: 'Clair',     swatch: '#F6F8FA' },
  { id: 'bleu',      label: 'Bleu',      swatch: 'linear-gradient(135deg,#3A6EE0,#080E1A)' },
  { id: 'dore',      label: 'Doré',      swatch: 'linear-gradient(135deg,#C9A84C,#080E1A)' },
  { id: 'monograph', label: 'Monograph', swatch: 'linear-gradient(135deg,#C9A227,#05140A 60%)' },
]

const STORAGE_KEY = 'j3ds-theme'
const ThemeContext = createContext(null)

const initialTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (THEMES.some(t => t.id === saved)) return saved
  } catch { /* stockage indisponible : thème par défaut */ }
  // Premier passage : on suit le réglage clair / sombre du système.
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'clair' : 'dore'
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
