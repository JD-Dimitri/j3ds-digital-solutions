export default function Logo({ size = 'md', showSlogan = false }) {
  const sizes = {
    sm: { w: 28, h: 28, text: 'text-sm', slogan: 'text-[9px]' },
    md: { w: 36, h: 36, text: 'text-base', slogan: 'text-[10px]' },
    lg: { w: 48, h: 48, text: 'text-xl', slogan: 'text-xs' },
    xl: { w: 64, h: 64, text: 'text-2xl', slogan: 'text-sm' },
  }
  const s = sizes[size]

  return (
    <div className="flex items-center gap-3">
      {/* Emblem */}
      <div
        className="relative flex-shrink-0 flex items-center justify-center rounded-xl"
        style={{
          width: s.w, height: s.h,
          background: 'linear-gradient(135deg, var(--navy-mid) 0%, var(--navy-card) 100%)',
          border: '1px solid rgb(var(--gold-rgb) / 0.35)',
          boxShadow: '0 0 18px rgb(var(--gold-rgb) / 0.15), inset 0 1px 0 rgb(var(--gold-rgb) / 0.1)',
        }}
      >
        {/* Diamond accent */}
        <div
          className="absolute inset-0 rounded-xl opacity-20"
          style={{
            background: 'linear-gradient(135deg, rgb(var(--gold-rgb) / 0.3) 0%, transparent 60%)',
          }}
        />
        <span
          className="relative font-black tracking-tight"
          style={{
            fontSize: s.w * 0.38,
            background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          J3
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-black tracking-wider ${s.text}`}
          style={{
            background: 'linear-gradient(135deg, var(--gold), var(--gold-light), var(--gold))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.06em',
          }}
        >
          J3DS
        </span>
        <span
          className={`font-semibold tracking-widest uppercase ${s.slogan}`}
          style={{ color: 'rgb(var(--slate-light-rgb) / 0.7)', letterSpacing: '0.18em' }}
        >
          Digital Solutions
        </span>
        {showSlogan && (
          <span
            className="text-[9px] mt-0.5"
            style={{ color: 'rgb(var(--gold-rgb) / 0.6)', letterSpacing: '0.12em', fontStyle: 'italic' }}
          >
            Crafting Digital Excellence
          </span>
        )}
      </div>
    </div>
  )
}
