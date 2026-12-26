import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Cake,
  Camera,
  Check,
  Compass,
  Edit3,
  Heart,
  Infinity as InfinityIcon,
  MapPin,
  Sparkles,
  Sun,
} from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { DEFAULT_FUTURE_DREAMS } from '../../data/reasonsAndDreamsData'

const ICON_MAP = {
  Compass,
  Sun,
  Cake,
  MapPin,
  Camera,
  Sparkles,
  Heart,
  Infinity: InfinityIcon,
}

const STORAGE_KEY = 'our_little_forever_dreams_v1'

export function FutureDreamsSection() {
  const [dreams, setDreams] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : DEFAULT_FUTURE_DREAMS
    } catch {
      return DEFAULT_FUTURE_DREAMS
    }
  })
  const [editingId, setEditingId] = useState(null)
  const [draftText, setDraftText] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams))
    } catch {
      // ignore storage errors
    }
  }, [dreams])

  const saveDream = (id) => {
    setDreams((prev) =>
      prev.map((d) => (d.id === id ? { ...d, description: draftText } : d))
    )
    setEditingId(null)
  }

  return (
    <section
      id="future-dreams"
      className="border-b border-[#F8D7E0] bg-[#FFF0F3] px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our Future Together"
          title="Things I Still Want to Do With You..."
          subtitle="Every dream I cannot wait to turn into real memories with you, Mona."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dreams.map((dream, idx) => {
            const Icon = ICON_MAP[dream.icon] || Heart
            const isEditing = editingId === dream.id

            return (
              <motion.article
                key={dream.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-6 shadow-[0_12px_28px_rgba(117,71,93,0.05)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3]/80 text-[#782D49]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(dream.id)
                          setDraftText(dream.description)
                        }}
                        className="cursor-pointer rounded-full p-1.5 text-[#956B79]/60 hover:bg-[#FFF0F3] hover:text-[#782D49]"
                        title="Edit dream"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-medium text-[#782D49]">
                    {dream.title}
                  </h3>
                  {isEditing ? (
                    <div className="mt-3 space-y-2">
                      <textarea
                        rows={3}
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] p-2 text-xs text-[#782D49]"
                      />
                      <button
                        type="button"
                        onClick={() => saveDream(dream.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F05B85] px-4 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3]"
                      >
                        <Check className="h-3 w-3" /> Save
                      </button>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs leading-relaxed text-[#956B79]/80">
                      {dream.description}
                    </p>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
