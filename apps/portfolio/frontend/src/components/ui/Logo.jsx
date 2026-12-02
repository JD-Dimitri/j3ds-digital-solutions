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
          background: 'linear-gradient(135deg, #0C1525 0%, #152035 100%)',
          border: '1px solid rgba(201,168,76,0.35)',
          boxShadow: '0 0 18px rgba(201,168,76,0.15), inset 0 1px 0 rgba(201,168,76,0.1)',
        }}
      >
        {/* Diamond accent */}
        <div
          className="absolute inset-0 rounded-xl opacity-20"
          style={{
            background: 'linear-gradient(135deg, rgba(201,168,76,0.3) 0%, transparent 60%)',
          }}
        />
        <span
          className="relative font-black tracking-tight"
          style={{
            fontSize: s.w * 0.38,
            background: 'linear-gradient(135deg, #8B6914, #C9A84C, #E8C97A)',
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
            background: 'linear-gradient(135deg, #C9A84C, #E8C97A, #C9A84C)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.06em',
          }}
        >
          J3DS
        </span>
        <span
          className={`font-semibold tracking-widest uppercase ${s.slogan}`}
          style={{ color: 'rgba(184,197,214,0.7)', letterSpacing: '0.18em' }}
        >
          Digital Solutions
        </span>
        {showSlogan && (
          <span
            className="text-[9px] mt-0.5"
            style={{ color: 'rgba(201,168,76,0.6)', letterSpacing: '0.12em', fontStyle: 'italic' }}
          >
            Crafting Digital Excellence
          </span>
        )}
      </div>
    </div>
  )
}
