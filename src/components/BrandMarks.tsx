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
        src="/images/shafiyah-preneur-ig.webp"
        alt="Shafiyah Preneur"
        width={36}
        height={36}
        decoding="async"
        className="w-8 h-8 md:w-9 md:h-9 rounded-lg object-cover border border-gold/50 shadow-sm shrink-0"
      />
      <div className="leading-none">
        <span className={`block font-display text-base md:text-lg font-bold tracking-wide ${mainColor}`}>
          REVIVE <span className="text-gold">#3</span>
        </span>
        <span className={`block font-body text-[9px] md:text-[10px] tracking-[0.14em] uppercase mt-0.5 ${subColor}`}>
          Bertahan · Berbenah · Bertumbuh
        </span>
      </div>
    </div>
  )
}

export function ShafiyahPreneurLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/images/logo-shafiyah-preneur-gold.webp"
      alt="Shafiyah Preneur"
      loading="lazy"
      decoding="async"
      className={`h-10 md:h-11 w-auto object-contain ${className}`}
    />
  )
}

