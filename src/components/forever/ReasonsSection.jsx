import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { REASONS_100 } from '../../data/reasonsAndDreamsData'

const STORAGE_KEY = 'our_little_forever_reasons_unlocked_v1'

export function ReasonsSection() {
  const [unlockedCount, setUnlockedCount] = useState(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY))
      return saved >= 1 && saved <= REASONS_100.length ? saved : 1
    } catch {
      return 1
    }
  })
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(unlockedCount))
    } catch {
      // ignore storage errors
    }
  }, [unlockedCount])

  const handleUnlockNext = () => {
    if (unlockedCount < REASONS_100.length) {
      const next = unlockedCount + 1
      setUnlockedCount(next)
      setCurrentIndex(next - 1)
    } else {
      setCurrentIndex((prev) => (prev + 1) % REASONS_100.length)
    }
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : unlockedCount - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1 < unlockedCount ? prev + 1 : 0))
  }

  const progress = Math.round((unlockedCount / REASONS_100.length) * 100)

  return (
    <section
      id="reasons"
      className="border-b border-[#F8D7E0] bg-gradient-to-b from-[#FFF0F3] via-[#FFF0F3]/65 to-[#FFE5EC]/45 px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="One Hundred Truths"
          title="100 Reasons Why I Love You"
          subtitle="Tap the heart to unlock each reason, one little truth at a time."
        />

        {/* Progress Bar */}
        <div className="mx-auto mt-8 max-w-md">
          <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.24em] text-[#956B79]/75">
            <span>Unlocked</span>
            <span>
              {unlockedCount} / {REASONS_100.length} ({progress}%)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#FFD6E0]/60">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#FF9EB5] via-[#782D49] to-[#E6B875]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45 }}
            />
          </div>
        </div>

        {/* Active Single Reason Card (Lazy — doesn't mount all 100 simultaneously) */}
        <div className="relative mx-auto mt-10 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] px-8 py-12 shadow-[0_18px_42px_rgba(117,71,93,0.09)] sm:px-12"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#E6B875]">
                Reason #{String(currentIndex + 1).padStart(2, '0')}
              </span>
              <p className="mt-6 font-[family-name:var(--font-editorial)] text-2xl italic leading-relaxed text-[#782D49] sm:text-3xl">
                &ldquo;{REASONS_100[currentIndex]}&rdquo;
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.26em] text-[#FF9EB5]">
                For Mona · From Yash
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Heart Reveal + Prev/Next Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reason"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFFAFC] text-[#782D49] transition hover:bg-[#FFF0F3]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <motion.button
              type="button"
              onClick={handleUnlockNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#E6B875] bg-[#F05B85] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFF0F3] shadow-[0_12px_28px_rgba(113,59,82,0.22)] transition hover:bg-[#C83E68]"
            >
              <Heart className="h-4 w-4 fill-[#FFD6E0] text-[#FFD6E0]" />
              {unlockedCount < REASONS_100.length
                ? `Unlock Reason #${unlockedCount + 1}`
                : 'Next Reason'}
            </motion.button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next unlocked reason"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFFAFC] text-[#782D49] transition hover:bg-[#FFF0F3]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
