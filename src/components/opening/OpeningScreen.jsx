import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { FloatingPetals } from '../common/FloatingPetals'
import { OrnamentalDivider } from '../common/OrnamentalDivider'
import { SITE_CONFIG } from '../../config/siteConfig'

export function OpeningScreen({ onOpen }) {
  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF0F3] via-[#FFE8EE] to-[#FFE5EC] px-6 py-10"
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 250, 246, 0.72) 0%, rgba(248, 233, 237, 0.15) 55%, rgba(185, 138, 159, 0.18) 100%)',
        }}
        aria-hidden="true"
      />

      <FloatingPetals count={18} sparkles={14} />

      {/* Outer luxury invitation frame */}
      <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-[#F8D7E0] sm:inset-8" />
      <div className="pointer-events-none absolute inset-6 rounded-[1.5rem] border border-[#E6B875]/18 sm:inset-10" />

      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-6 text-[11px] font-medium uppercase tracking-[0.34em] text-[#956B79]/80"
        >
          {SITE_CONFIG.opening.eyebrow}
        </motion.p>

        {/* Delicate Animated Botanical Rose Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="animate-float-slow relative mb-7 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
        >
          <div className="absolute inset-0 rounded-full border border-[#F8D7E0] bg-[#FFF0F3]/50 shadow-[0_12px_40px_rgba(117,71,93,0.12)]" />
          <svg
            viewBox="0 0 100 100"
            className="relative h-20 w-20 text-[#782D49] sm:h-24 sm:w-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Outer soft petals */}
            <motion.path
              d="M50 18C62 18 72 28 72 40C72 54 58 64 50 64C42 64 28 54 28 40C28 28 38 18 50 18Z"
              fill="#FFD6E0"
              fillOpacity="0.55"
              stroke="#FF9EB5"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.4 }}
            />
            <motion.path
              d="M50 24C58 24 65 31 65 40C65 50 56 57 50 57C44 57 35 50 35 40C35 31 42 24 50 24Z"
              fill="#FFF0F3"
              stroke="#956B79"
              strokeWidth="1.1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.6 }}
            />
            {/* Rose spiral center */}
            <motion.path
              d="M50 33C53.5 33 56 36 56 39.5C56 43.5 52.5 46 49 46C44.5 46 42 42.5 42 38.5C42 33 46.5 29 52 29C58 29 61 34 61 40C61 47 55 52 48.5 52"
              stroke="#782D49"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.8 }}
            />
            {/* Stem */}
            <motion.path
              d="M50 64C50 74 49 82 50 90"
              stroke="#6E8268"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 1.0 }}
            />
            {/* Leaves */}
            <motion.path
              d="M50 74C41 72 36 67 34 62C41 63 47 67 50 74Z"
              fill="#97AA8E"
              fillOpacity="0.6"
              stroke="#6E8268"
              strokeWidth="1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.2 }}
            />
            <motion.path
              d="M50 78C59 76 64 71 66 66C59 67 53 71 50 78Z"
              fill="#97AA8E"
              fillOpacity="0.6"
              stroke="#6E8268"
              strokeWidth="1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.35 }}
            />
          </svg>
        </motion.div>

        {/* Main Opening Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-[#782D49] sm:text-5xl md:text-[3.5rem]"
        >
          {SITE_CONFIG.opening.headline}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.65 }}
          className="mt-4 max-w-md font-[family-name:var(--font-editorial)] text-xl italic leading-relaxed text-[#956B79]/90 sm:text-2xl"
        >
          {SITE_CONFIG.opening.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.85 }}
          className="my-8 w-full"
        >
          <OrnamentalDivider />
        </motion.div>

        {/* Premium CTA Button */}
        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#E6B875] bg-[#F05B85] px-9 py-4 text-xs font-medium uppercase tracking-[0.26em] text-[#FFF0F3] shadow-[0_14px_34px_rgba(113,59,82,0.28)] transition-colors duration-300 hover:bg-[#C83E68]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#E6B875] transition-transform duration-500 group-hover:rotate-12" />
          <span>{SITE_CONFIG.opening.cta}</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.25 }}
          className="mt-6 text-[11px] tracking-[0.18em] text-[#956B79]/65"
        >
          YASH &amp; MONA · {SITE_CONFIG.relationshipStartDisplay}
        </motion.p>
      </div>
    </motion.div>
  )
}
