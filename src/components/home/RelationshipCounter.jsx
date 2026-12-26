import { motion } from 'framer-motion'
import { SITE_CONFIG } from '../../config/siteConfig'
import { useRelationshipTimer } from '../../hooks/useRelationshipTimer'
import { SectionHeading } from '../common/SectionHeading'

function pad(value) {
  return String(value).padStart(2, '0')
}

export function RelationshipCounter() {
  const { years, months, days, hours, minutes, seconds } = useRelationshipTimer(
    SITE_CONFIG.relationshipStartDate
  )

  const units = [
    { label: 'Years', value: pad(years) },
    { label: 'Months', value: pad(months) },
    { label: 'Days', value: pad(days) },
    { label: 'Hours', value: pad(hours) },
    { label: 'Minutes', value: pad(minutes) },
    { label: 'Seconds', value: pad(seconds) },
  ]

  return (
    <section
      id="counter"
      className="relative border-y border-[#F8D7E0] bg-gradient-to-b from-[#FFF0F3]/55 via-[#FFF0F3] to-[#FFF0F3]/45 px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Counting Every Second With You"
          title="Time Since 5 September 2024"
          subtitle="Every passing moment brings us closer to forever."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {units.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col items-center justify-center rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] px-4 py-7 shadow-[0_12px_30px_rgba(117,71,93,0.06)]"
            >
              <span
                className="font-[family-name:var(--font-display)] text-4xl font-medium tabular-nums text-[#782D49] sm:text-5xl"
              >
                {unit.value}
              </span>
              <span className="mt-2.5 h-px w-8 bg-[#E6B875]/50" aria-hidden="true" />
              <span className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#956B79]/75">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center font-[family-name:var(--font-editorial)] text-lg italic text-[#956B79]/80">
          From {SITE_CONFIG.couple.boyfriend.city} to {SITE_CONFIG.couple.girlfriend.city} —
          still choosing you, every single second.
        </p>
      </div>
    </section>
  )
}
