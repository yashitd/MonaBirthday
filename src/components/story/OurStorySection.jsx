import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarHeart, HeartHandshake, Moon, Sparkles } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { OrnamentalDivider } from '../common/OrnamentalDivider'

const YEAR_META = {
  2024: {
    id: 2024,
    label: '2024',
    title: 'Where Forever Began',
    subtitle: 'Endless late-night talks and staying awake all night just to talk to each other.',
    quote: '“Some dates are just dates. But 5 September 2024 became the beginning of my favourite story.”',
    badge: 'Beginning · Est. 05 Sept 2024',
    accentBg: 'from-[#FFF0F3] via-[#FFF0F3] to-[#FFD6E0]/40',
    icon: CalendarHeart,
  },
  2025: {
    id: 2025,
    label: '2025',
    title: 'A Thousand Little Moments',
    subtitle: 'Deeply romantic, playful, flirty, and inseparable despite the distance.',
    quote: "“Distance couldn't stop us from being madly romantic and creating unforgettable memories together.”",
    badge: 'Romance · Playful & Inseparable',
    accentBg: 'from-[#FFE5EC]/55 via-[#FFF0F3] to-[#FFF0F3]/70',
    icon: Sparkles,
  },
  2026: {
    id: 2026,
    label: '2026',
    title: 'Still Choosing You',
    subtitle: 'Through fights, misunderstandings, and moments we almost broke — we never gave up.',
    quote: "“Through every fight, every tear, and every moment we almost broke, we still stayed—and I'd still choose you.”",
    badge: 'Resilience · Unbreakable Love',
    accentBg: 'from-[#FFD6E0]/45 via-[#FFF0F3] to-[#FFE5EC]/50',
    icon: HeartHandshake,
  },
}

// September 2024 started on Sunday (index 0) and has 30 days
const SEPT_2024_DAYS = Array.from({ length: 30 }, (_, i) => i + 1)
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function OurStorySection({ memories, onJumpToScrapbook }) {
  const [selectedYear, setSelectedYear] = useState(2024)
  const meta = YEAR_META[selectedYear]
  const yearMemories = memories.filter((m) => Number(m.year) === selectedYear)
  const Icon = meta.icon

  return (
    <section
      id="our-story"
      className="paper-grain relative border-b border-[#F8D7E0] bg-[#FFF0F3] px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Chapter One · Year By Year"
          title="Our Love Story"
          subtitle="Three chapters of late nights, romance, storms survived, and still choosing each other."
        />

        {/* Interactive Year Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {[2024, 2025, 2026].map((year) => {
            const isActive = selectedYear === year
            return (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`relative cursor-pointer rounded-full border px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? 'border-[#E6B875] bg-[#F05B85] text-[#FFFAFC] shadow-[0_10px_24px_rgba(113,59,82,0.2)]'
                    : 'border-[#F8D7E0] bg-[#FFFAFC] text-[#956B79] hover:bg-[#FFF0F3]'
                }`}
              >
                {year}
                <span className="ml-2 hidden text-[10px] opacity-80 sm:inline">
                  — {YEAR_META[year].title.split(' ').slice(0, 2).join(' ')}
                </span>
              </button>
            )
          })}
        </div>

        {/* Dedicated Year View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedYear}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-12 rounded-sm border border-[#F8D7E0] bg-gradient-to-br ${meta.accentBg} p-6 shadow-[0_18px_46px_rgba(117,71,93,0.07)] sm:p-10 lg:p-12`}
          >
            {/* Year Header */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E6B875]/55 bg-[#FFFAFC] text-[#782D49]">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#E6B875]">
                {meta.badge}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-[#782D49] sm:text-4xl">
                {meta.label} — {meta.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#956B79]/85 sm:text-base">
                {meta.subtitle}
              </p>
              <blockquote className="mt-6 max-w-2xl border-y border-[#F8D7E0] py-4 font-[family-name:var(--font-editorial)] text-xl italic text-[#782D49] sm:text-2xl">
                {meta.quote}
              </blockquote>
            </div>

            {/* Special September 2024 Calendar Highlight */}
            {selectedYear === 2024 && (
              <div className="mx-auto mt-10 max-w-md rounded-sm border border-[#F8D7E0] bg-[#FFFAFC]/95 p-6 shadow-[0_12px_30px_rgba(117,71,93,0.06)]">
                <div className="mb-4 flex items-center justify-between border-b border-[#FFD6E0]/60 pb-3">
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-xl font-medium text-[#782D49]">
                      September 2024
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E6B875]">
                      The Date Everything Changed
                    </p>
                  </div>
                  <Moon className="h-5 w-5 text-[#FF9EB5]" strokeWidth={1.5} />
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-medium uppercase tracking-wider text-[#956B79]/60">
                  {WEEKDAYS.map((day) => (
                    <div key={day} className="py-1">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="mt-1 grid grid-cols-7 gap-1.5 text-center text-xs">
                  {SEPT_2024_DAYS.map((day) => {
                    const isSpecial = day === 5
                    return (
                      <div
                        key={day}
                        className={`flex h-9 items-center justify-center rounded-full transition-all ${
                          isSpecial
                            ? 'scale-110 border border-[#E6B875] bg-[#782D49] font-semibold text-[#FFF0F3] shadow-[0_6px_16px_rgba(113,59,82,0.3)]'
                            : 'text-[#956B79]/80'
                        }`}
                        title={isSpecial ? '5 September 2024 — Where Forever Began' : undefined}
                      >
                        {day}
                      </div>
                    )
                  })}
                </div>
                <p className="mt-4 text-center font-[family-name:var(--font-hand)] text-lg text-[#782D49]">
                  5 September — My favourite day in the whole calendar
                </p>
              </div>
            )}

            {/* Year Timeline Cards */}
            <div className="mt-12 space-y-6">
              {yearMemories.length > 0 ? (
                <div className="relative mx-auto max-w-4xl border-l border-[#F8D7E0] pl-6 sm:pl-10">
                  {yearMemories.map((memory, idx) => (
                    <motion.article
                      key={memory.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      className="relative mb-8 rounded-sm border border-[#F8D7E0] bg-[#FFFAFC]/92 p-6 shadow-[0_10px_28px_rgba(117,71,93,0.05)] last:mb-0"
                    >
                      <span
                        className="absolute top-7 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-[#E6B875] bg-[#782D49] sm:-left-[47px]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6B875]">
                          {memory.date}
                        </span>
                        {memory.tag && (
                          <span className="rounded-full border border-[#FFD6E0] bg-[#FFF0F3]/80 px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#956B79]">
                            {memory.tag}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-[#782D49]">
                        {memory.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#956B79]/85">
                        {memory.description}
                      </p>
                      {memory.photo && (
                        <div className="mt-4 overflow-hidden rounded-sm border border-[#F8D7E0]">
                          <img
                            src={memory.photo}
                            alt={memory.title}
                            className="max-h-72 w-full object-cover"
                          />
                        </div>
                      )}
                    </motion.article>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm italic text-[#956B79]/70">
                  No memories added for {selectedYear} yet. Add your first one in the scrapbook below.
                </p>
              )}
            </div>

            {selectedYear === 2026 && (
              <div className="mx-auto mt-10 max-w-3xl rounded-sm border border-[#F8D7E0] bg-[#FFFAFC]/90 p-7 text-center">
                <p className="font-[family-name:var(--font-editorial)] text-xl italic leading-relaxed text-[#782D49]">
                  We didn&apos;t have an easy 2026 — there were fights, tears, and moments we
                  almost broke. But we didn&apos;t walk away. We stayed, we chose each other, and
                  that is what makes our love unbreakable.
                </p>
              </div>
            )}

            <OrnamentalDivider className="mt-10" />

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => onJumpToScrapbook(selectedYear)}
                className="cursor-pointer rounded-full border border-[#E6B875] bg-transparent px-7 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#782D49] transition hover:bg-[#C83E68] hover:text-[#FFF0F3]"
              >
                Add or Edit {selectedYear} Memories
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
