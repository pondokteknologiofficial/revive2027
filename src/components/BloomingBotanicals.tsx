import { motion } from 'framer-motion'

interface CornerFloralProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  tone?: 'gold' | 'navy'
  className?: string
}

export function BloomingCornerFloral({
  position = 'top-right',
  tone = 'gold',
  className = '',
}: CornerFloralProps) {
  const posClasses: Record<NonNullable<CornerFloralProps['position']>, string> = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 -scale-x-100',
    'bottom-left': 'bottom-0 left-0 -scale-y-100',
    'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  }

  const strokeColor = tone === 'gold' ? 'rgba(221, 176, 66, 0.42)' : 'rgba(10, 27, 51, 0.16)'
  const fillSoft = tone === 'gold' ? 'rgba(221, 176, 66, 0.14)' : 'rgba(10, 27, 51, 0.06)'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute w-36 h-36 sm:w-48 sm:h-48 overflow-hidden select-none ${posClasses[position]} ${className}`}
    >
      <motion.svg
        viewBox="0 0 200 200"
        fill="none"
        className="w-full h-full"
        initial={{ opacity: 0, scale: 0.72, rotate: -14 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
      >
        {/* Flowing botanical stem */}
        <motion.path
          d="M8 10 C42 28, 68 58, 92 108 C108 140, 132 162, 168 176"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />

        {/* Leaves along stem */}
        <motion.path
          d="M36 32 C64 20, 82 34, 68 54 C54 62, 40 48, 36 32 Z"
          fill={fillSoft}
          stroke={strokeColor}
          strokeWidth="1.2"
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        />
        <motion.path
          d="M66 64 C42 84, 52 106, 76 96 C88 86, 80 70, 66 64 Z"
          fill={fillSoft}
          stroke={strokeColor}
          strokeWidth="1.2"
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        />
        <motion.path
          d="M96 110 C128 96, 146 112, 130 132 C116 142, 100 128, 96 110 Z"
          fill={fillSoft}
          stroke={strokeColor}
          strokeWidth="1.2"
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        />

        {/* Blooming 6-petal flower */}
        <motion.g
          style={{ transformOrigin: '60px 58px' }}
          initial={{ scale: 0.35, rotate: -35, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.0, delay: 0.2, ease: 'easeOut' }}
        >
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="60"
              cy="41"
              rx="7.5"
              ry="15"
              fill={fillSoft}
              stroke={strokeColor}
              strokeWidth="1.15"
              transform={`rotate(${angle} 60 58)`}
            />
          ))}
          <circle cx="60" cy="58" r="4.5" fill={strokeColor} />
        </motion.g>

        {/* Secondary smaller bud */}
        <motion.g
          style={{ transformOrigin: '132px 146px' }}
          initial={{ scale: 0.3, rotate: 30, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
        >
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="132"
              cy="135"
              rx="4.8"
              ry="9.5"
              fill={fillSoft}
              stroke={strokeColor}
              strokeWidth="1"
              transform={`rotate(${angle} 132 146)`}
            />
          ))}
          <circle cx="132" cy="146" r="2.8" fill={strokeColor} />
        </motion.g>
      </motion.svg>
    </div>
  )
}

export function BloomingFlowerDivider({ className = 'py-6' }: { className?: string }) {
  return (
    <div className={`flex justify-center items-center overflow-hidden ${className}`}>
      <div className="flex items-center gap-3 sm:gap-4">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="origin-right w-14 sm:w-24 h-px bg-gradient-to-l from-gold/60 to-transparent"
        />

        <motion.svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-10 h-10 shrink-0"
          initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        >
          {/* Side leaves */}
          <path
            d="M12 32 C18 24, 24 26, 26 32 C24 38, 18 40, 12 32 Z"
            fill="rgba(221, 176, 66, 0.2)"
            stroke="rgba(221, 176, 66, 0.75)"
            strokeWidth="1.2"
          />
          <path
            d="M52 32 C46 24, 40 26, 38 32 C40 38, 46 40, 52 32 Z"
            fill="rgba(221, 176, 66, 0.2)"
            stroke="rgba(221, 176, 66, 0.75)"
            strokeWidth="1.2"
          />
          {/* Blooming flower petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <ellipse
              key={angle}
              cx="32"
              cy="20"
              rx="4"
              ry="9"
              fill="rgba(221, 176, 66, 0.18)"
              stroke="rgba(221, 176, 66, 0.8)"
              strokeWidth="1.1"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
          <circle cx="32" cy="32" r="3.5" fill="#ddb042" />
        </motion.svg>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="origin-left w-14 sm:w-24 h-px bg-gradient-to-r from-gold/60 to-transparent"
        />
      </div>
    </div>
  )
}
