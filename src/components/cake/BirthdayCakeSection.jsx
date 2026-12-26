import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Edit3, RotateCcw, Sparkles } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

const DEFAULT_BIRTHDAY_MSG =
  'Happy Birthday, My Mona. Every single day with you — whether we are laughing late at night or finding our way back to each other — is a blessing I never take for granted.'

const STORAGE_KEY = 'our_little_forever_birthday_msg_v1'

const CANDLE_X = [148, 174, 200, 226, 252]

export function BirthdayCakeSection() {
  const [stage, setStage] = useState('lit') // 'lit' | 'blown' | 'cut'
  const [confettiKey, setConfettiKey] = useState(0)
  const [editingMsg, setEditingMsg] = useState(false)
  const [birthdayMsg, setBirthdayMsg] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_BIRTHDAY_MSG
    } catch {
      return DEFAULT_BIRTHDAY_MSG
    }
  })
  const [draftMsg, setDraftMsg] = useState(birthdayMsg)

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${12 + ((i * 76) / 28)}%`,
        xDrift: (i % 2 === 0 ? 1 : -1) * (25 + (i % 5) * 18),
        delay: (i * 0.04) % 0.6,
        duration: 2.2 + (i % 4) * 0.45,
        color:
          i % 4 === 0
            ? '#E6B875'
            : i % 4 === 1
            ? '#FFD6E0'
            : i % 4 === 2
            ? '#FF9EB5'
            : '#FFF0F3',
        size: 6 + (i % 4) * 2,
      })),
    []
  )

  const handleBlowCandles = () => {
    if (stage !== 'lit') return
    setStage('blown')
    setConfettiKey((k) => k + 1)
  }

  const handleCutCake = () => {
    if (stage !== 'blown') return
    setStage('cut')
    setConfettiKey((k) => k + 1)
  }

  const handleReplay = () => {
    setStage('lit')
  }

  const handleSaveMsg = () => {
    setBirthdayMsg(draftMsg)
    setEditingMsg(false)
    try {
      localStorage.setItem(STORAGE_KEY, draftMsg)
    } catch {
      // ignore storage errors
    }
  }

  return (
    <section
      id="birthday-cake"
      className={`relative overflow-hidden border-b border-[#F8D7E0] px-6 py-24 transition-colors duration-1000 sm:px-10 ${
        stage === 'lit'
          ? 'bg-gradient-to-b from-[#FFF0F3] via-[#FFF0F3]/80 to-[#FFD6E0]/70'
          : 'bg-gradient-to-b from-[#FFD6E0] via-[#FFF0F3] to-[#FFE5EC]/80'
      }`}
    >
      {/* Celebratory confetti burst */}
      <AnimatePresence>
        {stage !== 'lit' && (
          <div
            key={`confetti-${confettiKey}`}
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            aria-hidden="true"
          >
            {confettiPieces.map((piece) => (
              <motion.span
                key={piece.id}
                className="absolute top-20 rounded-xs"
                style={{
                  left: piece.left,
                  width: piece.size,
                  height: piece.size * 0.65,
                  backgroundColor: piece.color,
                }}
                initial={{ y: 0, x: 0, opacity: 1, rotate: 0 }}
                animate={{
                  y: [0, 320, 560],
                  x: [0, piece.xDrift, piece.xDrift * 1.4],
                  opacity: [1, 0.9, 0],
                  rotate: [0, 220, 460],
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Soft studio bokeh */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6B875]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Make A Wish"
          title="Tonight, the whole universe celebrates YOU."
          subtitle="Make a Wish, My Love! ❤️"
        />

        {/* Luxury 3-Tier Vintage Birthday Cake SVG */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-8 flex max-w-md flex-col items-center"
        >
          <svg
            viewBox="0 0 400 380"
            className="h-auto w-full max-w-[390px] drop-shadow-[0_24px_48px_rgba(113,59,82,0.18)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Luxury three-tier vintage pink and ivory birthday cake"
          >
            <defs>
              <linearGradient id="standGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B08B5B" />
                <stop offset="45%" stopColor="#F3D9AC" />
                <stop offset="100%" stopColor="#B08B5B" />
              </linearGradient>
              <linearGradient id="tierPink" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FBEFF2" />
                <stop offset="100%" stopColor="#E7C2CF" />
              </linearGradient>
              <linearGradient id="tierIvory" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFCF8" />
                <stop offset="100%" stopColor="#F2E2D6" />
              </linearGradient>
              <linearGradient id="tierRose" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F3D6E0" />
                <stop offset="100%" stopColor="#D7A7B9" />
              </linearGradient>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF5B8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#F4B860" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F4B860" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Pedestal shadow */}
            <ellipse cx="200" cy="356" rx="115" ry="12" fill="rgba(113,59,82,0.16)" />

            {/* Champagne Gold Cake Stand */}
            <path d="M168 308 L232 308 L242 346 L158 346 Z" fill="url(#standGold)" />
            <ellipse cx="200" cy="346" rx="68" ry="10" fill="url(#standGold)" />
            <ellipse cx="200" cy="306" rx="146" ry="16" fill="url(#standGold)" />
            <ellipse cx="200" cy="303" rx="138" ry="12" fill="#FFF0F3" opacity="0.6" />

            {/* Bottom Tier (Tier 3) */}
            <g>
              <rect x="78" y="232" width="244" height="72" rx="14" fill="url(#tierPink)" stroke="#D9AAB9" strokeWidth="1" />
              <ellipse cx="200" cy="232" rx="122" ry="16" fill="#FDF5F7" />
              {/* Lambeth piped scallops */}
              <path
                d="M84 268 Q103 288 122 268 Q141 288 160 268 Q179 288 198 268 Q217 288 236 268 Q255 288 274 268 Q293 288 316 268"
                stroke="#FFFBF7"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Bottom pearl border */}
              {[92, 110, 128, 146, 164, 182, 200, 218, 236, 254, 272, 290, 308].map((px) => (
                <circle key={`p3-${px}`} cx={px} cy="298" r="4" fill="#FFF9F2" stroke="#E0C3A4" strokeWidth="0.7" />
              ))}
              {/* Ribbon bow */}
              <path d="M188 262 C170 250 164 274 188 268" fill="#FF9EB5" />
              <path d="M212 262 C230 250 236 274 212 268" fill="#FF9EB5" />
              <circle cx="200" cy="266" r="6" fill="#782D49" />
            </g>

            {/* Middle Tier (Tier 2) */}
            <g>
              <rect x="110" y="168" width="180" height="66" rx="12" fill="url(#tierIvory)" stroke="#E3CFC0" strokeWidth="1" />
              <ellipse cx="200" cy="168" rx="90" ry="13" fill="#FFFFFF" />
              {/* Sugar hearts */}
              {[136, 168, 200, 232, 264].map((hx) => (
                <path
                  key={`h-${hx}`}
                  d={`M${hx} 206 C${hx - 6} 199 ${hx - 12} 206 ${hx} 214 C${hx + 12} 206 ${hx + 6} 199 ${hx} 206 Z`}
                  fill="#D99EB2"
                />
              ))}
              {[122, 138, 154, 170, 186, 202, 218, 234, 250, 266, 280].map((px) => (
                <circle key={`p2-${px}`} cx={px} cy="229" r="3.5" fill="#FFF0F3" stroke="#D9B7C5" strokeWidth="0.7" />
              ))}
            </g>

            {/* Top Tier (Tier 1) */}
            <g>
              <rect x="134" y="114" width="132" height="56" rx="11" fill="url(#tierRose)" stroke="#C996AA" strokeWidth="1" />
              <ellipse cx="200" cy="114" rx="66" ry="11" fill="#FBF1F4" />
              {/* Strawberries on top rim */}
              {[156, 244].map((sx) => (
                <g key={`sb-${sx}`}>
                  <path d={`M${sx} 114 C${sx - 9} 114 ${sx - 10} 98 ${sx} 96 C${sx + 10} 98 ${sx + 9} 114 ${sx} 114 Z`} fill="#C84B61" />
                  <path d={`M${sx - 5} 98 Q${sx} 94 ${sx + 5} 98`} stroke="#5C8058" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              ))}
            </g>

            {/* Animated Separating Slice (visible on 'cut' stage) */}
            <AnimatePresence>
              {stage === 'cut' && (
                <motion.g
                  initial={{ x: 0, y: 0, opacity: 0 }}
                  animate={{ x: 56, y: 18, opacity: 1 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                >
                  <path d="M222 174 L268 188 L268 232 L222 218 Z" fill="#FDF2F5" stroke="#E6B875" strokeWidth="1.2" />
                  <path d="M222 194 L268 208" stroke="#E0A8B9" strokeWidth="3" />
                  <path d="M222 174 L250 162 L268 188 Z" fill="#FFFFFF" stroke="#E5C8D3" strokeWidth="1" />
                </motion.g>
              )}
            </AnimatePresence>

            {/* Cake Knife animation during cut */}
            <AnimatePresence>
              {stage === 'cut' && (
                <motion.g
                  initial={{ x: 110, y: -60, opacity: 0, rotate: -18 }}
                  animate={{ x: 12, y: 10, opacity: [0, 1, 1, 0], rotate: -10 }}
                  transition={{ duration: 1.4, ease: 'easeInOut' }}
                  style={{ transformOrigin: '250px 180px' }}
                >
                  <path d="M235 162 L325 130 L332 140 L240 174 Z" fill="#E8E4DF" stroke="#B8A99A" strokeWidth="1" />
                  <rect x="326" y="124" width="46" height="10" rx="5" transform="rotate(-19 326 124)" fill="#E6B875" />
                </motion.g>
              )}
            </AnimatePresence>

            {/* 5 Candles */}
            {CANDLE_X.map((cx, i) => (
              <g key={`candle-${cx}`}>
                <rect x={cx - 4} y={76} width="8" height="36" rx="3" fill={i % 2 === 0 ? '#FFF7EE' : '#F3DCE4'} stroke="#D5B59A" strokeWidth="0.8" />
                <line x1={cx} y1={70} x2={cx} y2={76} stroke="#4A353D" strokeWidth="1.5" />

                {stage === 'lit' ? (
                  <g>
                    <circle cx={cx} cy={62} r="18" fill="url(#flameGlow)" />
                    <motion.path
                      d={`M${cx} 48 C${cx + 7} 58 ${cx + 6} 68 ${cx} 70 C${cx - 6} 68 ${cx - 7} 58 ${cx} 48 Z`}
                      fill="#FFB84D"
                      animate={{
                        scaleY: [1, 1.14, 0.94, 1.08, 1],
                        scaleX: [1, 0.92, 1.06, 0.96, 1],
                      }}
                      transition={{
                        duration: 0.9 + i * 0.12,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ transformOrigin: `${cx}px 70px` }}
                    />
                    <path
                      d={`M${cx} 56 C${cx + 3} 61 ${cx + 3} 66 ${cx} 68 C${cx - 3} 66 ${cx - 3} 61 ${cx} 56 Z`}
                      fill="#FFF8C9"
                    />
                  </g>
                ) : (
                  <motion.path
                    d={`M${cx} 68 Q${cx - 5} 56 ${cx + 3} 44 T${cx - 2} 22`}
                    stroke="#A68E99"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ opacity: 0.8, y: 0 }}
                    animate={{ opacity: 0, y: -22 }}
                    transition={{ duration: 2.2, delay: i * 0.08 }}
                  />
                )}
              </g>
            ))}
          </svg>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {stage === 'lit' && (
              <button
                type="button"
                onClick={handleBlowCandles}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#E6B875] bg-[#F05B85] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFF0F3] shadow-[0_12px_28px_rgba(113,59,82,0.26)] transition hover:-translate-y-0.5 hover:bg-[#C83E68]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E6B875]" />
                Blow Out Your Candles
              </button>
            )}

            {stage === 'blown' && (
              <button
                type="button"
                onClick={handleCutCake}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#E6B875] bg-[#F05B85] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFF0F3] shadow-[0_12px_28px_rgba(113,59,82,0.26)] transition hover:-translate-y-0.5 hover:bg-[#C83E68]"
              >
                Let&apos;s Cut Your Cake ♡
              </button>
            )}

            {stage === 'cut' && (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6B875] bg-[#FFFAFC] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#782D49] transition hover:bg-[#FFF0F3]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Replay Celebration
              </button>
            )}
          </div>
        </motion.div>

        {/* Messages revealed by stage */}
        <AnimatePresence mode="wait">
          {stage === 'blown' && (
            <motion.p
              key="blown-msg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto mt-8 max-w-xl font-[family-name:var(--font-editorial)] text-2xl italic text-[#782D49]"
            >
              &ldquo;I wish I could make every single one of your dreams come true. Happy Birthday, My Love! ❤️&rdquo;
            </motion.p>
          )}

          {stage === 'cut' && (
            <motion.div
              key="cut-msg"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-10 max-w-xl rounded-sm border border-[#F8D7E0] bg-[#FFFAFC]/95 p-8 shadow-[0_16px_40px_rgba(117,71,93,0.1)]"
            >
              <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#782D49]">
                One more birthday, one more reason to be grateful that you exist.
              </p>

              {editingMsg ? (
                <div className="mt-5 space-y-3">
                  <textarea
                    rows={4}
                    value={draftMsg}
                    onChange={(e) => setDraftMsg(e.target.value)}
                    className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] p-3 text-sm text-[#782D49]"
                  />
                  <button
                    type="button"
                    onClick={handleSaveMsg}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F05B85] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3]"
                  >
                    <Check className="h-3.5 w-3.5" /> Save Message
                  </button>
                </div>
              ) : (
                <>
                  <p className="mt-4 font-[family-name:var(--font-editorial)] text-xl italic leading-relaxed text-[#956B79]">
                    {birthdayMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftMsg(birthdayMsg)
                      setEditingMsg(true)
                    }}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6B875] hover:text-[#782D49]"
                  >
                    <Edit3 className="h-3 w-3" /> Edit Birthday Message
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
