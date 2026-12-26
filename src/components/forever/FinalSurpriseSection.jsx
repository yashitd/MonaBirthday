import { motion } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import { FloatingPetals } from '../common/FloatingPetals'
import { OrnamentalDivider } from '../common/OrnamentalDivider'

export function FinalSurpriseSection({ onReplayStory }) {
  return (
    <section
      id="forever"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF0F3] via-[#FFD6E0]/75 to-[#FFF0F3] px-6 py-28 text-center text-[#782D49] sm:px-10 sm:py-36"
    >
      <FloatingPetals count={14} sparkles={16} />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.32em] text-[#E6B875]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F05B85]" /> The Final Surprise
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, delay: 0.25 }}
          className="mt-6 font-[family-name:var(--font-display)] text-3xl leading-tight font-medium text-[#782D49] sm:text-5xl"
        >
          One Lifetime Would Still Not Be Enough With You.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-8 font-[family-name:var(--font-hand)] text-4xl text-[#F05B85] sm:text-5xl"
        >
          Happy Birthday, My Love! ❤️
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 1.3 }}
          className="mx-auto mt-5 max-w-xl font-[family-name:var(--font-editorial)] text-xl italic text-[#956B79] sm:text-2xl"
        >
          Here&apos;s to us, to our memories, and to all the beautiful moments waiting for us.
        </motion.p>

        <OrnamentalDivider className="my-10" />

        {/* Yash's Special Personal Final Message to Mona */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, delay: 1.5 }}
          className="mx-auto max-w-xl rounded-2xl border border-[#F8D7E0] bg-[#FFFAFC] p-8 text-left shadow-[0_20px_50px_rgba(240,91,133,0.12)] sm:p-10"
        >
          <p className="font-[family-name:var(--font-hand)] text-3xl text-[#F05B85]">
            Dear Mona,
          </p>
          <div className="mt-5 space-y-4 font-[family-name:var(--font-editorial)] text-xl leading-relaxed text-[#956B79]">
            <p>
              Even though Ghaziabad and Nabinagar are miles apart, my heart has always found its
              home in you.
            </p>
            <p>
              This little website is my way of reminding you that distance can separate two
              places, but it can never measure how much I love you.
            </p>
            <p className="font-medium text-[#782D49]">Happy Birthday, My Mona. ❤️</p>
          </div>
          <p className="mt-7 font-[family-name:var(--font-hand)] text-2xl text-[#782D49]">
            Forever yours,
            <br />
            Yash
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onReplayStory}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.7 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="mt-12 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F05B85] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFAFC] shadow-[0_14px_30px_rgba(240,91,133,0.28)] transition hover:bg-[#C83E68]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay Our Love Story ♡
        </motion.button>
      </div>
    </section>
  )
}
