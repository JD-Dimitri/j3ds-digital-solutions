import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../../hooks/useTheme'

/**
 * Sélecteur de thème : un seul rond (le thème actif).
 * Un clic déploie les autres thèmes ; un choix, Échap ou un clic ailleurs le referme.
 */
export default function ThemeSwitcher({ className = '', align = 'right' }) {
  const { theme, setTheme, themes } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = themes.find(t => t.id === theme) ?? themes[0]

  useEffect(() => {
    if (!open) return
    const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close) }
  }, [open])

  const dot = (t, active) => ({
    background: t.swatch,
    boxShadow: active
      ? '0 0 0 2px var(--navy), 0 0 0 4px var(--gold)'
      : 'inset 0 0 0 1px rgb(var(--slate-rgb) / 0.45)',
  })

  return (
    <div ref={ref} className={`relative flex items-center ${className}`}>
      <button type="button" aria-haspopup="true" aria-expanded={open}
        aria-label={`Thème : ${current.label}. Changer de thème`} title={`Thème : ${current.label}`}
        onClick={() => setOpen(o => !o)}
        className="w-8 h-8 rounded-full transition-transform hover:scale-110"
        style={dot(current, true)} />

      <div role="menu" aria-label="Choisir un thème"
        className={`absolute ${align === 'left' ? 'left-0 origin-top-left' : 'right-0 origin-top-right'} top-11 flex items-center gap-2 p-2 rounded-full transition-all duration-200`}
        style={{
          background: 'var(--navy-surface)', border: '1px solid var(--navy-border)',
          opacity: open ? 1 : 0, transform: open ? 'scale(1)' : 'scale(0.8)',
          pointerEvents: open ? 'auto' : 'none',
        }}>
        {themes.map(t => (
          <button key={t.id} type="button" role="menuitemradio" aria-checked={theme === t.id}
            tabIndex={open ? 0 : -1} title={t.label} aria-label={`Thème ${t.label}`}
            onClick={() => { setTheme(t.id); setOpen(false) }}
            className="w-8 h-8 rounded-full transition-transform hover:scale-110"
            style={dot(t, theme === t.id)} />
        ))}
      </div>
    </div>
  )
}
