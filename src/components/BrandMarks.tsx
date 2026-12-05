interface BrandMarkProps {
  variant?: 'light' | 'dark'
  className?: string
}

export function ReviveLogo({ variant = 'light', className = '' }: BrandMarkProps) {
  const mainColor = variant === 'light' ? 'text-cream' : 'text-emerald-deep'
  const subColor = variant === 'light' ? 'text-gold' : 'text-emerald-dark'

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/shafiyah-preneur-ig.png"
        alt="Shafiyah Preneur"
        className="w-8 h-8 md:w-9 md:h-9 rounded-lg object-cover border border-gold/50 shadow-sm shrink-0"
      />
      <div className="leading-none">
        <span className={`block font-display text-base md:text-lg font-bold tracking-wide ${mainColor}`}>
          REVIVE <span className="text-gold">#3</span>
        </span>
        <span className={`block font-body text-[9px] md:text-[10px] tracking-[0.22em] uppercase mt-0.5 ${subColor}`}>
          Scale with Soul
        </span>
      </div>
    </div>
  )
}

export function ShafiyahPreneurLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-emerald-deep px-4 py-2 shadow-sm ${className}`}
    >
      <img
        src="/images/logo-shafiyah-preneur.png"
        alt="Shafiyah Preneur"
        className="h-9 md:h-10 w-auto object-contain"
      />
    </div>
  )
}

