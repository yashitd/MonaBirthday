import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Edit3, Heart } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

export function OurFirstsSection({ milestones, onUpdate }) {
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState({ date: '', description: '' })

  const startEdit = (ms) => {
    setEditingId(ms.id)
    setDraft({ date: ms.date, description: ms.description })
  }

  const saveEdit = (id) => {
    onUpdate(id, draft)
    setEditingId(null)
  }

  return (
    <section
      id="our-firsts"
      className="border-b border-[#F8D7E0] bg-[#FFF0F3] px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Milestones"
          title="Our Firsts"
          subtitle="Every unforgettable beginning we want to keep written down forever."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {milestones.map((ms, index) => {
            const isEditing = editingId === ms.id
            return (
              <motion.div
                key={ms.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="flex flex-col justify-between rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-6 shadow-[0_10px_26px_rgba(117,71,93,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3] text-[#782D49]">
                      <Heart className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(ms)}
                        className="cursor-pointer rounded-full p-1.5 text-[#956B79]/65 hover:bg-[#FFF0F3] hover:text-[#782D49]"
                        title="Edit milestone"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-medium text-[#782D49]">
                    {ms.title}
                  </h3>

                  {isEditing ? (
                    <div className="mt-3 space-y-2.5">
                      <input
                        type="text"
                        value={draft.date}
                        onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                        placeholder="Date"
                        className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-1.5 text-xs text-[#782D49]"
                      />
                      <textarea
                        rows={3}
                        value={draft.description}
                        onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                        className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-1.5 text-xs text-[#782D49]"
                      />
                      <button
                        type="button"
                        onClick={() => saveEdit(ms.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F05B85] px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3]"
                      >
                        <Check className="h-3 w-3" /> Save
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6B875]">
                        {ms.date}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#956B79]/80">
                        {ms.description}
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
