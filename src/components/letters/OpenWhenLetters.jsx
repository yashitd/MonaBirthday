import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Edit3, Mail, X } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

export function OpenWhenLetters({ letters, onUpdateLetter }) {
  const [selected, setSelected] = useState(null)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ salutation: '', body: '', signOff: '' })

  const openLetter = (letter) => {
    setSelected(letter)
    setDraft({
      salutation: letter.salutation,
      body: letter.body,
      signOff: letter.signOff,
    })
    setEditing(false)
  }

  const saveLetter = () => {
    if (!selected) return
    onUpdateLetter(selected.id, draft)
    setSelected({ ...selected, ...draft })
    setEditing(false)
  }

  return (
    <section
      id="love-letter"
      className="border-b border-[#F8D7E0] bg-[#FFF0F3]/60 px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="From Yash To Mona"
          title="Open When Letters"
          subtitle="Six sealed envelopes, waiting for the exact moment you need them."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {letters.map((letter, idx) => (
            <motion.button
              key={letter.id}
              type="button"
              onClick={() => openLetter(letter)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative flex h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-6 text-center shadow-[0_14px_32px_rgba(117,71,93,0.08)]"
            >
              {/* Envelope flap lines */}
              <div
                className="pointer-events-none absolute top-0 right-0 left-0 h-24 border-b border-[#FFD6E0]/80 bg-gradient-to-b from-[#FFF0F3]/70 to-transparent"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 85%)' }}
                aria-hidden="true"
              />
              {/* Wax seal */}
              <div className="relative z-10 mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6B875] bg-[#F05B85] text-[#FFFAFC] shadow-md transition-transform duration-300 group-hover:scale-110">
                <Mail className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <p className="relative z-10 font-[family-name:var(--font-display)] text-lg font-medium text-[#782D49]">
                {letter.title}
              </p>
              <span className="relative z-10 mt-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6B875]">
                Tap to Unseal
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Opened Letter Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFD6E0]/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24, rotateX: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="paper-grain relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#E6B875]/65 bg-[#FFFAFC] p-8 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#956B79] hover:bg-[#FFF0F3]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#E6B875]">
                {selected.title}
              </p>

              {editing ? (
                <div className="mt-5 space-y-4">
                  <input
                    type="text"
                    value={draft.salutation}
                    onChange={(e) => setDraft({ ...draft, salutation: e.target.value })}
                    className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] px-3 py-2 text-sm text-[#782D49]"
                  />
                  <textarea
                    rows={6}
                    value={draft.body}
                    onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                    className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] px-3 py-2 text-sm leading-relaxed text-[#782D49]"
                  />
                  <input
                    type="text"
                    value={draft.signOff}
                    onChange={(e) => setDraft({ ...draft, signOff: e.target.value })}
                    className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] px-3 py-2 text-sm text-[#782D49]"
                  />
                  <button
                    type="button"
                    onClick={saveLetter}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F05B85] px-6 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3]"
                  >
                    <Check className="h-3.5 w-3.5" /> Save Letter
                  </button>
                </div>
              ) : (
                <div className="mt-6">
                  <p className="font-[family-name:var(--font-hand)] text-3xl text-[#782D49]">
                    {selected.salutation}
                  </p>
                  <p className="mt-5 whitespace-pre-line font-[family-name:var(--font-editorial)] text-xl leading-relaxed text-[#956B79]">
                    {selected.body}
                  </p>
                  <p className="mt-8 font-[family-name:var(--font-hand)] text-2xl text-[#782D49]">
                    {selected.signOff}
                  </p>

                  <div className="mt-8 flex justify-end border-t border-[#F8D7E0] pt-4">
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E6B875]/60 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#782D49] hover:bg-[#FFF0F3]"
                    >
                      <Edit3 className="h-3 w-3" /> Edit Letter
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
