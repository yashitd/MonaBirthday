import { motion } from 'framer-motion'
import { SectionHeading } from '../common/SectionHeading'

export function PhasePlaceholder({
  id,
  eyebrow,
  title,
  subtitle,
  phaseLabel,
  description,
  icon: Icon,
  surface = 'ivory',
}) {
  const bgClass =
    surface === 'blush'
      ? 'bg-[#FFF0F3]/50'
      : surface === 'lavender'
      ? 'bg-[#FFE5EC]/35'
      : 'bg-[#FFF0F3]'

  return (
    <section
      id={id}
      className={`border-b border-[#E6B875]/20 px-6 py-20 sm:px-10 sm:py-24 ${bgClass}`}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 flex max-w-2xl flex-col items-center rounded-sm border border-[#F8D7E0] bg-[#FFFAFC]/85 px-8 py-10 text-center shadow-[0_12px_32px_rgba(117,71,93,0.05)]"
        >
          {Icon && (
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3]/65 text-[#782D49]">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </div>
          )}
          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#E6B875]">
            {phaseLabel}
          </span>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#956B79]/80">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
