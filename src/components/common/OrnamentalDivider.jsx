export function OrnamentalDivider({ className = '', tone = 'gold' }) {
  const lineClass =
    tone === 'light'
      ? 'bg-gradient-to-r from-transparent via-[#FFF0F3]/70 to-transparent'
      : 'bg-gradient-to-r from-transparent via-[#E6B875]/60 to-transparent'
  const diamondClass =
    tone === 'light' ? 'border-[#FFF0F3]/80 bg-[#FFD6E0]/60' : 'border-[#E6B875] bg-[#E6B875]/30'

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-14 sm:w-24 ${lineClass}`} />
      <span className={`h-1.5 w-1.5 rotate-45 border ${diamondClass}`} />
      <span className={`h-2.5 w-2.5 rotate-45 border ${diamondClass}`} />
      <span className={`h-1.5 w-1.5 rotate-45 border ${diamondClass}`} />
      <span className={`h-px w-14 sm:w-24 ${lineClass}`} />
    </div>
  )
}
