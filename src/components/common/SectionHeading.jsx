import { motion } from 'framer-motion'
import { OrnamentalDivider } from './OrnamentalDivider'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignClass =
    align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignClass} ${className}`}
    >
      {eyebrow && (
        <span className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#E6B875]">
          {eyebrow}
        </span>
      )}
      <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[#782D49] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl font-[family-name:var(--font-editorial)] text-lg italic leading-relaxed text-[#956B79]/85 sm:text-xl">
          {subtitle}
        </p>
      )}
      {align === 'center' && <OrnamentalDivider className="mt-5" />}
    </motion.div>
  )
}
