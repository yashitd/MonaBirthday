import { useMemo } from 'react'
import { motion } from 'framer-motion'

export function FloatingPetals({ count = 14, sparkles = 10, className = '' }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 100) / count + ((i * 17) % 7) - 3}%`,
        size: 10 + ((i * 5) % 10),
        duration: 11 + ((i * 3) % 9),
        delay: (i * 0.9) % 8,
        sway: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
        rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90),
        opacity: 0.28 + ((i * 7) % 30) / 100,
        color: i % 3 === 0 ? '#FFD6E0' : i % 3 === 1 ? '#DFBCCB' : '#F3DFE6',
      })),
    [count]
  )

  const glowDots = useMemo(
    () =>
      Array.from({ length: sparkles }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 83) % 84)}%`,
        top: `${10 + ((i * 59) % 80)}%`,
        size: 2 + (i % 3),
        duration: 3.5 + (i % 4) * 1.1,
        delay: (i * 0.6) % 4,
      })),
    [sparkles]
  )

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <motion.svg
          key={`petal-${petal.id}`}
          viewBox="0 0 24 24"
          className="absolute -top-8"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            opacity: petal.opacity,
          }}
          initial={{ y: -20, x: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, petal.sway, -petal.sway * 0.5, petal.sway * 0.4],
            rotate: [0, petal.rotate],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            d="M12 2C7.5 6 4 11 5.5 16.5C7 20.5 10.5 22 12 22C13.5 22 17 20.5 18.5 16.5C20 11 16.5 6 12 2Z"
            fill={petal.color}
          />
        </motion.svg>
      ))}

      {glowDots.map((dot) => (
        <motion.span
          key={`sparkle-${dot.id}`}
          className="absolute rounded-full bg-[#E6B875]"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            boxShadow: '0 0 10px 2px rgba(198, 164, 119, 0.55)',
          }}
          animate={{
            opacity: [0.15, 0.85, 0.15],
            scale: [0.8, 1.35, 0.8],
          }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
