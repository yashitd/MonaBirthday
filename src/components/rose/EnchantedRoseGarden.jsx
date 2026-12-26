import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Heart, RotateCcw, Sparkles } from 'lucide-react'

const PETAL_SURPRISES = [
  'You are the calm in my chaos and the smile behind my best nights.',
  'No matter how many miles separate Ghaziabad and Nabinagar, you feel like home.',
  'Every time we survived a hard day in 2026, my love for you grew deeper.',
  'I still replay our late-night talks from 2024 whenever I miss your voice.',
  'Happy Birthday, Mona — you deserve a lifetime of softness, laughter, and love.',
]

const FIREFLIES = [
  { x: '12%', y: '24%', d: 3.8 },
  { x: '24%', y: '62%', d: 4.4 },
  { x: '36%', y: '18%', d: 3.2 },
  { x: '68%', y: '22%', d: 4.1 },
  { x: '78%', y: '56%', d: 3.5 },
  { x: '88%', y: '34%', d: 4.6 },
  { x: '16%', y: '80%', d: 3.9 },
  { x: '82%', y: '78%', d: 4.2 },
]

export function EnchantedRoseGarden({ onClose, onContinueForever }) {
  const [bloomKey, setBloomKey] = useState(0)
  const [roseTouched, setRoseTouched] = useState(false)
  const [roseSent, setRoseSent] = useState(false)
  const [petalIndex, setPetalIndex] = useState(-1)
  const [showGlowBurst, setShowGlowBurst] = useState(false)

  const handleReplay = () => {
    setBloomKey((k) => k + 1)
    setRoseTouched(false)
    setRoseSent(false)
  }

  const handleTouchRose = () => {
    setRoseTouched(true)
    setShowGlowBurst(true)
    setTimeout(() => setShowGlowBurst(false), 1800)
  }

  const handleSendRose = () => {
    setRoseSent(true)
  }

  const handlePetalSurprise = () => {
    setPetalIndex((prev) => (prev + 1) % PETAL_SURPRISES.length)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#FFF0F3] via-[#FFD6E0]/55 to-[#FFF0F3] text-[#782D49]"
    >
      {/* Soft blossom sunlight halo */}
      <div
        className="pointer-events-none fixed top-10 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FFFAFC]/75 blur-3xl"
        aria-hidden="true"
      />

      {/* Soft gold & blossom floating sparkles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {FIREFLIES.map((f, i) => (
          <motion.span
            key={i}
            className="absolute h-2.5 w-2.5 rounded-full"
            style={{
              left: f.x,
              top: f.y,
              backgroundColor: i % 2 === 0 ? '#E6B875' : '#FF9EB5',
              boxShadow:
                i % 2 === 0
                  ? '0 0 12px 3px rgba(230,184,117,0.5)'
                  : '0 0 12px 3px rgba(255,158,181,0.55)',
            }}
            animate={{
              opacity: [0.2, 0.9, 0.2],
              y: [0, -18, 0],
              x: [0, i % 2 === 0 ? 10 : -10, 0],
            }}
            transition={{ duration: f.d, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Floating sent petals */}
      <AnimatePresence>
        {roseSent && (
          <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <motion.svg
                key={`sent-p-${i}`}
                viewBox="0 0 24 24"
                className="absolute bottom-28 left-1/2 h-6 w-6"
                initial={{ x: 0, y: 0, scale: 0.5, opacity: 0 }}
                animate={{
                  x: (i - 7) * 58,
                  y: -240 - (i % 4) * 90,
                  scale: [0.6, 1.35, 1],
                  rotate: i * 35,
                  opacity: [0, 0.95, 0],
                }}
                transition={{ duration: 2.8, delay: i * 0.08, ease: 'easeOut' }}
              >
                <path
                  d="M12 2C7.5 6 4 11 5.5 16.5C7 20.5 10.5 22 12 22C13.5 22 17 20.5 18.5 16.5C20 11 16.5 6 12 2Z"
                  fill={i % 2 === 0 ? '#FF9EB5' : '#F05B85'}
                />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#F8D7E0] bg-[#FFF0F3]/92 px-5 py-4 backdrop-blur-md sm:px-10">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8D7E0] bg-[#FFFAFC] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#782D49] transition hover:bg-[#FFD6E0]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#F05B85]" /> Back
        </button>

        <span className="hidden text-[10px] font-medium uppercase tracking-[0.3em] text-[#E6B875] sm:inline">
          Enchanted Rose Garden
        </span>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F05B85] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFAFC] transition hover:bg-[#C83E68]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay Blooming
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-12 text-center sm:py-16">
        <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#E6B875]">
          A Sanctuary For Mona
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-[#782D49] sm:text-5xl">
          A Rose for the Girl Who Owns My Heart.
        </h1>
        <p className="mt-3 font-[family-name:var(--font-editorial)] text-lg italic text-[#956B79] sm:text-xl">
          Watch slowly as it grows from a closed bud and blooms just for you (12-second cinematic bloom).
        </p>

        {/* Realistic Blooming Botanical Rose SVG */}
        <div className="relative mx-auto mt-6 flex max-w-sm flex-col items-center">
          <AnimatePresence>
            {showGlowBurst && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0, 0.75, 0], scale: [0.7, 1.4, 1.6] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="pointer-events-none absolute top-14 h-56 w-56 rounded-full bg-[#FF9EB5]/45 blur-2xl"
              />
            )}
          </AnimatePresence>

          <motion.button
            key={bloomKey}
            type="button"
            onClick={handleTouchRose}
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="cursor-pointer focus:outline-none"
            style={{ transformOrigin: 'bottom center' }}
            title="Touch the rose"
          >
            <svg
              viewBox="0 0 320 430"
              className="h-[380px] w-[290px] drop-shadow-[0_20px_38px_rgba(240,91,133,0.2)] sm:h-[430px] sm:w-[320px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Realistic pink rose blooming from a closed bud"
            >
              <defs>
                <radialGradient id="petalOuter" cx="50%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#FFE1EA" />
                  <stop offset="55%" stopColor="#FF9EB5" />
                  <stop offset="100%" stopColor="#D65279" />
                </radialGradient>
                <radialGradient id="petalMid" cx="50%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFC8D7" />
                  <stop offset="60%" stopColor="#F05B85" />
                  <stop offset="100%" stopColor="#B8335B" />
                </radialGradient>
                <radialGradient id="petalInner" cx="50%" cy="40%" r="70%">
                  <stop offset="0%" stopColor="#F27A9E" />
                  <stop offset="100%" stopColor="#8F2849" />
                </radialGradient>
                <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#466F49" />
                  <stop offset="50%" stopColor="#72A070" />
                  <stop offset="100%" stopColor="#3B5D3D" />
                </linearGradient>
              </defs>

              {/* Stage 1: Curved Green Stem growing upward */}
              <motion.path
                d="M160 412 C164 352 148 302 158 242 C163 212 162 182 160 156"
                stroke="url(#stemGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Thorns */}
              <motion.path
                d="M155 316 L143 310 L154 304 Z"
                fill="#527B52"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.8 }}
              />
              <motion.path
                d="M161 274 L173 268 L162 262 Z"
                fill="#527B52"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 2.2 }}
              />

              {/* Stage 2: Botanical Leaves */}
              <motion.g
                initial={{ opacity: 0, scale: 0.1, rotate: 28 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 2.6, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '154px 294px' }}
              >
                <path
                  d="M154 294 C122 292 92 276 74 248 C108 246 138 262 154 294 Z"
                  fill="#628E61"
                  stroke="#3E623F"
                  strokeWidth="1.2"
                />
                <path d="M152 292 C126 276 102 264 78 250" stroke="#9DC09A" strokeWidth="1.2" />
              </motion.g>

              <motion.g
                initial={{ opacity: 0, scale: 0.1, rotate: -26 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 2.6, delay: 3.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 246px' }}
              >
                <path
                  d="M160 246 C192 242 224 226 244 198 C210 198 178 214 160 246 Z"
                  fill="#669465"
                  stroke="#3E623F"
                  strokeWidth="1.2"
                />
                <path d="M162 244 C188 228 214 214 240 201" stroke="#A3C7A0" strokeWidth="1.2" />
              </motion.g>

              {/* Stage 3: Green Sepals */}
              <motion.path
                d="M160 172 C138 168 122 154 114 134 C132 142 148 152 160 172 Z"
                fill="#5E8C5D"
                initial={{ scale: 0.2, opacity: 0, rotate: 35 }}
                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                transition={{ duration: 2.5, delay: 4.2, ease: 'easeOut' }}
                style={{ transformOrigin: '160px 172px' }}
              />
              <motion.path
                d="M160 172 C182 168 198 154 206 134 C188 142 172 152 160 172 Z"
                fill="#5E8C5D"
                initial={{ scale: 0.2, opacity: 0, rotate: -35 }}
                animate={{ scale: 1, opacity: 1, rotate: 12 }}
                transition={{ duration: 2.5, delay: 4.2, ease: 'easeOut' }}
                style={{ transformOrigin: '160px 172px' }}
              />

              {/* Stage 4: Concentric Blooming Petals */}
              <motion.path
                d="M160 170 C102 168 68 126 84 78 C118 76 146 106 160 170 Z"
                fill="url(#petalOuter)"
                stroke="#C83E68"
                strokeWidth="0.9"
                initial={{ scale: 0.22, rotate: 42, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 3.4, delay: 6.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 168px' }}
              />
              <motion.path
                d="M160 170 C218 168 252 126 236 78 C202 76 174 106 160 170 Z"
                fill="url(#petalOuter)"
                stroke="#C83E68"
                strokeWidth="0.9"
                initial={{ scale: 0.22, rotate: -42, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 3.4, delay: 6.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 168px' }}
              />
              <motion.path
                d="M160 170 C114 146 102 76 160 44 C218 76 206 146 160 170 Z"
                fill="url(#petalOuter)"
                stroke="#C83E68"
                strokeWidth="0.9"
                initial={{ scale: 0.25, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 3.2, delay: 5.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 166px' }}
              />

              <motion.path
                d="M160 166 C112 162 94 114 116 74 C142 82 156 112 160 166 Z"
                fill="url(#petalMid)"
                stroke="#B2325A"
                strokeWidth="0.8"
                initial={{ scale: 0.3, rotate: 28, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 3.0, delay: 7.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 162px' }}
              />
              <motion.path
                d="M160 166 C208 162 226 114 204 74 C178 82 164 112 160 166 Z"
                fill="url(#petalMid)"
                stroke="#B2325A"
                strokeWidth="0.8"
                initial={{ scale: 0.3, rotate: -28, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 3.0, delay: 7.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 162px' }}
              />

              <motion.path
                d="M160 158 C126 150 122 104 160 80 C198 104 194 150 160 158 Z"
                fill="url(#petalInner)"
                initial={{ scale: 0.45, opacity: 0.9 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 3.2, delay: 9.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 150px' }}
              />
              <motion.path
                d="M160 106 C172 106 178 116 176 126 C174 136 162 142 152 138 C142 134 138 122 144 112 C150 102 166 96 178 104"
                stroke="#FFE3EC"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 2.6, delay: 10.2 }}
              />

              {/* Subtle Dew Drops */}
              <motion.circle
                cx="108"
                cy="118"
                r="3.2"
                fill="#FFFFFF"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.95, 0.45, 0.95] }}
                transition={{ duration: 4, delay: 11.2, repeat: Infinity }}
              />
              <motion.circle
                cx="208"
                cy="112"
                r="2.6"
                fill="#FFFFFF"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0.4, 0.9] }}
                transition={{ duration: 3.6, delay: 11.8, repeat: Infinity }}
              />
            </svg>
          </motion.button>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#956B79]">
            Tap the Rose to Touch It
          </p>
        </div>

        {/* Interactive Rose Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSendRose}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F05B85] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFAFC] shadow-[0_10px_24px_rgba(240,91,133,0.28)] transition hover:bg-[#C83E68]"
          >
            Send Me This Rose 🌹
          </button>
          <button
            type="button"
            onClick={handlePetalSurprise}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8D7E0] bg-[#FFFAFC] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#782D49] transition hover:bg-[#FFD6E0]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E6B875]" /> Rose Petal Surprise
          </button>
        </div>

        {/* Revealed Messages */}
        <div className="mx-auto mt-8 max-w-xl space-y-4">
          <AnimatePresence>
            {roseTouched && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[#F8D7E0] bg-[#FFFAFC] p-5 shadow-sm"
              >
                <p className="font-[family-name:var(--font-editorial)] text-xl italic text-[#782D49]">
                  &ldquo;If I could give you one flower for every time I thought about you, you&apos;d have an endless garden.&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {roseSent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[#F8D7E0] bg-[#FFD6E0]/70 p-5 shadow-sm"
              >
                <p className="font-[family-name:var(--font-editorial)] text-xl italic text-[#782D49]">
                  &ldquo;Even from miles away, I wish I could place this rose in your hands.&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {petalIndex >= 0 && (
              <motion.div
                key={petalIndex}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-[#F8D7E0] bg-[#FFFAFC] p-5 shadow-sm"
              >
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#E6B875]">
                  Hidden Petal Note {petalIndex + 1} of {PETAL_SURPRISES.length}
                </span>
                <p className="mt-2 font-[family-name:var(--font-hand)] text-2xl text-[#782D49]">
                  &ldquo;{PETAL_SURPRISES[petalIndex]}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* The Rose Promise Card */}
        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-[#F8D7E0] bg-[#FFFAFC] p-7 shadow-[0_12px_30px_rgba(240,91,133,0.08)]">
          <Heart className="mx-auto mb-3 h-5 w-5 text-[#FF9EB5]" strokeWidth={1.6} />
          <p className="font-[family-name:var(--font-editorial)] text-xl italic text-[#782D49]">
            &ldquo;Like this rose, may our love keep blooming, no matter how many miles separate us.&rdquo;
          </p>
        </div>

        <p className="mt-10 font-[family-name:var(--font-display)] text-2xl text-[#782D49]">
          Some flowers fade, but my feelings for you only grow.
        </p>

        <button
          type="button"
          onClick={onContinueForever}
          className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F05B85] px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFAFC] shadow-[0_10px_24px_rgba(240,91,133,0.28)] transition hover:bg-[#C83E68]"
        >
          Continue Our Forever ♡
        </button>
      </div>
    </motion.div>
  )
}
