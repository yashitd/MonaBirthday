import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Edit3, MapPin, Moon } from 'lucide-react'

const STARS = [
  { x: '8%', y: '18%', s: 4, d: 2.8 },
  { x: '18%', y: '42%', s: 5, d: 3.4 },
  { x: '27%', y: '14%', s: 4, d: 4.1 },
  { x: '39%', y: '28%', s: 4, d: 3.1 },
  { x: '50%', y: '12%', s: 5, d: 2.5 },
  { x: '62%', y: '30%', s: 4, d: 3.8 },
  { x: '74%', y: '16%', s: 4, d: 4.4 },
  { x: '83%', y: '38%', s: 5, d: 2.9 },
  { x: '91%', y: '22%', s: 4, d: 3.6 },
  { x: '14%', y: '72%', s: 4, d: 4.0 },
  { x: '88%', y: '70%', s: 4, d: 3.2 },
]

export function LongDistanceSection({ data, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(data)

  const handleStartEdit = () => {
    setDraft(data)
    setEditing(true)
  }

  const handleSave = () => {
    onUpdate(draft)
    setEditing(false)
  }

  return (
    <section
      id="two-cities"
      className="relative overflow-hidden border-b border-[#F8D7E0] bg-gradient-to-b from-[#FFF0F3] via-[#FFD6E0]/60 to-[#FFF0F3] px-6 py-24 text-[#782D49] sm:px-10"
    >
      {/* Twinkling soft gold & blossom sparkles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {STARS.map((star, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: star.x,
              top: star.y,
              width: star.s,
              height: star.s,
              backgroundColor: i % 2 === 0 ? '#E6B875' : '#FF9EB5',
              boxShadow:
                i % 2 === 0
                  ? '0 0 10px 2px rgba(230,184,117,0.45)'
                  : '0 0 10px 2px rgba(255,158,181,0.55)',
            }}
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.85, 1.3, 0.85] }}
            transition={{ duration: star.d, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <span className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#E6B875]">
            Two Cities, One Heart
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[#782D49] sm:text-4xl lg:text-[2.75rem]">
            Miles Apart, But Never Apart in Heart.
          </h2>
          <p className="mt-3 max-w-2xl font-[family-name:var(--font-editorial)] text-xl italic text-[#956B79]">
            {data.messageOne}
          </p>
        </div>

        {/* Visual Dotted Arc Between Two Glowing Locations */}
        <div className="relative mx-auto mt-14 max-w-3xl rounded-2xl border border-[#F8D7E0] bg-[#FFFAFC] px-6 py-12 shadow-[0_18px_46px_rgba(240,91,133,0.1)] sm:px-12">
          {/* Moon above the arc */}
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3] text-[#E6B875] shadow-[0_0_20px_rgba(230,184,117,0.28)]">
            <Moon className="h-5 w-5" strokeWidth={1.6} />
          </div>

          <svg
            viewBox="0 0 600 120"
            className="mx-auto w-full max-w-2xl overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* Glowing dotted curved path */}
            <motion.path
              d="M 60 95 Q 300 -10 540 95"
              stroke="#E6B875"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.5 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
            {/* Left glowing node */}
            <circle cx="60" cy="95" r="7" fill="#F05B85" />
            <motion.circle
              cx="60"
              cy="95"
              r="14"
              stroke="#FF9EB5"
              strokeWidth="1.5"
              animate={{ scale: [1, 1.5, 1], opacity: [0.85, 0.15, 0.85] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              style={{ transformOrigin: '60px 95px' }}
            />
            {/* Right glowing node */}
            <circle cx="540" cy="95" r="7" fill="#F05B85" />
            <motion.circle
              cx="540"
              cy="95"
              r="14"
              stroke="#FF9EB5"
              strokeWidth="1.5"
              animate={{ scale: [1, 1.5, 1], opacity: [0.85, 0.15, 0.85] }}
              transition={{ duration: 2.8, delay: 0.8, repeat: Infinity }}
              style={{ transformOrigin: '540px 95px' }}
            />
          </svg>

          {/* Location Labels */}
          <div className="mt-4 grid grid-cols-1 gap-6 text-center sm:grid-cols-2">
            <div className="flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6B875]">
                <MapPin className="h-3.5 w-3.5 text-[#FF9EB5]" /> Location One
              </span>
              {editing ? (
                <input
                  type="text"
                  value={draft.locationA}
                  onChange={(e) => setDraft({ ...draft, locationA: e.target.value })}
                  className="mt-2 w-full max-w-xs rounded-lg border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-1.5 text-center text-sm text-[#782D49] focus:outline-none"
                />
              ) : (
                <p className="mt-2 font-[family-name:var(--font-display)] text-xl text-[#782D49]">
                  {data.locationA}
                </p>
              )}
            </div>

            <div className="flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6B875]">
                <MapPin className="h-3.5 w-3.5 text-[#FF9EB5]" /> Location Two
              </span>
              {editing ? (
                <input
                  type="text"
                  value={draft.locationB}
                  onChange={(e) => setDraft({ ...draft, locationB: e.target.value })}
                  className="mt-2 w-full max-w-xs rounded-lg border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-1.5 text-center text-sm text-[#782D49] focus:outline-none"
                />
              ) : (
                <p className="mt-2 font-[family-name:var(--font-display)] text-xl text-[#782D49]">
                  {data.locationB}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 border-t border-[#F8D7E0] pt-6 text-center">
            {editing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={draft.messageOne}
                  onChange={(e) => setDraft({ ...draft, messageOne: e.target.value })}
                  className="w-full rounded-lg border border-[#F8D7E0] bg-[#FFF0F3] px-4 py-2 text-center text-sm text-[#782D49]"
                  placeholder="First romantic message"
                />
                <input
                  type="text"
                  value={draft.messageTwo}
                  onChange={(e) => setDraft({ ...draft, messageTwo: e.target.value })}
                  className="w-full rounded-lg border border-[#F8D7E0] bg-[#FFF0F3] px-4 py-2 text-center text-sm text-[#782D49]"
                  placeholder="Second romantic message"
                />
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F05B85] px-6 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFAFC] transition hover:bg-[#C83E68]"
                >
                  <Check className="h-3.5 w-3.5" /> Save Details
                </button>
              </div>
            ) : (
              <>
                <p className="font-[family-name:var(--font-editorial)] text-lg italic text-[#956B79]">
                  &ldquo;{data.messageTwo}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={handleStartEdit}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8D7E0] bg-[#FFF0F3] px-5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#782D49] transition hover:bg-[#FFD6E0]"
                >
                  <Edit3 className="h-3 w-3 text-[#F05B85]" /> Edit Locations &amp; Messages
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
