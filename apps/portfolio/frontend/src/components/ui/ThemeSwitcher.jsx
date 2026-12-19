import { useTheme } from '../../hooks/useTheme'

/** Sélecteur des 5 thèmes : une pastille par thème. */
export default function ThemeSwitcher({ className = '' }) {
  const { theme, setTheme, themes } = useTheme()

  return (
    <div role="group" aria-label="Thème"
      className={`flex items-center gap-1 p-1 rounded-full ${className}`}
      style={{ border: '1px solid var(--navy-border)', background: 'var(--navy-surface)' }}>
      {themes.map(t => (
        <button key={t.id} type="button" title={t.label} aria-label={`Thème ${t.label}`}
          aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}
          className="w-7 h-7 rounded-full transition-transform hover:scale-110"
          style={{
            background: t.swatch,
            boxShadow: theme === t.id
              ? '0 0 0 2px var(--navy), 0 0 0 4px var(--gold)'
              : 'inset 0 0 0 1px rgb(var(--slate-rgb) / 0.4)',
          }} />
      ))}
    </div>
  )
}
