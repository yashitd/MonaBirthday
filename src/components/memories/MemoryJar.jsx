import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pencil, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

export function MemoryJar({ notes, onAdd, onUpdate, onDelete }) {
  const [activeNote, setActiveNote] = useState(null)
  const [manageOpen, setManageOpen] = useState(false)
  const [newText, setNewText] = useState('')
  const [newLabel, setNewLabel] = useState('')
  const [editingId, setEditingId] = useState(null)

  const handleOpenJar = () => {
    if (!notes.length) return
    const next = notes[Math.floor(Math.random() * notes.length)]
    setActiveNote(next)
  }

  const handleAddOrUpdate = (e) => {
    e.preventDefault()
    if (!newText.trim()) return
    if (editingId) {
      onUpdate(editingId, { text: newText.trim(), label: newLabel.trim() || 'For Mona' })
      setEditingId(null)
    } else {
      onAdd({ text: newText.trim(), label: newLabel.trim() || 'For Mona' })
    }
    setNewText('')
    setNewLabel('')
  }

  const startEdit = (note) => {
    setEditingId(note.id)
    setNewText(note.text)
    setNewLabel(note.label || '')
  }

  return (
    <section
      id="memory-jar"
      className="border-b border-[#F8D7E0] bg-gradient-to-b from-[#FFE5EC]/35 via-[#FFF0F3]/55 to-[#FFF0F3] px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Little Notes Of Love"
          title="Our Digital Memory Jar"
          subtitle="Tap the glowing glass jar whenever you want to pull out a tiny piece of my heart."
        />

        {/* Transparent Glass Jar Illustration */}
        <div className="mt-12 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={handleOpenJar}
            whileHover={{ scale: 1.03, rotate: [-1, 1, 0] }}
            whileTap={{ scale: 0.97 }}
            className="group relative cursor-pointer focus:outline-none"
            aria-label="Open a note from the memory jar"
          >
            <svg
              viewBox="0 0 220 270"
              className="h-72 w-60 drop-shadow-[0_18px_36px_rgba(117,71,93,0.16)] sm:h-80 sm:w-64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Lid */}
              <rect x="64" y="16" width="92" height="22" rx="6" fill="#E6B875" />
              <rect x="68" y="20" width="84" height="5" rx="2.5" fill="#F3D9AC" />
              {/* Neck */}
              <rect x="74" y="38" width="72" height="14" rx="4" fill="#FFF0F3" fillOpacity="0.65" stroke="#E6B875" strokeWidth="1.5" />
              {/* Glass Body */}
              <path
                d="M72 52 C40 62 30 92 30 130 L30 224 C30 244 46 254 68 254 L152 254 C174 254 190 244 190 224 L190 130 C190 92 180 62 148 52 Z"
                fill="rgba(255, 252, 249, 0.58)"
                stroke="#E6B875"
                strokeWidth="2"
              />
              {/* Soft glass highlight */}
              <path
                d="M48 112 C48 155 48 195 52 226"
                stroke="white"
                strokeOpacity="0.7"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Folded paper notes inside */}
              <g>
                <rect x="58" y="182" width="44" height="26" rx="3" transform="rotate(-14 58 182)" fill="#FFF0F3" stroke="#FF9EB5" strokeWidth="1.2" />
                <rect x="108" y="192" width="48" height="26" rx="3" transform="rotate(10 108 192)" fill="#FFE5EC" stroke="#956B79" strokeWidth="1.2" />
                <rect x="74" y="156" width="42" height="24" rx="3" transform="rotate(6 74 156)" fill="#E6B875" fillOpacity="0.75" stroke="#E6B875" strokeWidth="1.2" />
                <rect x="116" y="154" width="38" height="22" rx="3" transform="rotate(-18 116 154)" fill="#FFF0F3" stroke="#E6B875" strokeWidth="1.2" />
              </g>
              {/* Tiny glowing stars */}
              <circle cx="88" cy="118" r="3" fill="#E6B875">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" repeatCount="indefinite" />
              </circle>
              <circle cx="136" cy="108" r="2.5" fill="#E6B875">
                <animate attributeName="opacity" values="1;0.25;1" dur="3.1s" repeatCount="indefinite" />
              </circle>
              <circle cx="112" cy="138" r="2.5" fill="#FF9EB5">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" repeatCount="indefinite" />
              </circle>
              <circle cx="72" cy="136" r="2" fill="#E6B875">
                <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3.4s" repeatCount="indefinite" />
              </circle>
            </svg>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E6B875] bg-[#F05B85] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFF0F3] shadow-[0_10px_24px_rgba(113,59,82,0.2)] transition group-hover:bg-[#C83E68]">
              <Sparkles className="h-3.5 w-3.5 text-[#E6B875]" /> Pull A Note ({notes.length})
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setManageOpen(true)}
            className="mt-5 cursor-pointer text-xs font-medium uppercase tracking-[0.2em] text-[#956B79]/80 underline decoration-[#E6B875] underline-offset-4 hover:text-[#782D49]"
          >
            Add, Edit or Delete Notes
          </button>
        </div>
      </div>

      {/* Revealed Note Modal */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveNote(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFD6E0]/55 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.78, y: 40, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-sm border border-[#E6B875]/60 bg-[#FFFAFC] p-8 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#956B79] hover:bg-[#FFF0F3]"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#E6B875]">
                {activeNote.label || 'A Note For Mona'}
              </span>
              <p className="mt-5 font-[family-name:var(--font-hand)] text-3xl leading-snug text-[#782D49]">
                &ldquo;{activeNote.text}&rdquo;
              </p>
              <button
                type="button"
                onClick={handleOpenJar}
                className="mt-7 cursor-pointer rounded-full border border-[#E6B875] bg-[#FFF0F3] px-6 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#782D49] hover:bg-[#FFD6E0]"
              >
                Pick Another Note
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Manage Notes Modal */}
      <AnimatePresence>
        {manageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setManageOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFD6E0]/55 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-7 text-left shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setManageOpen(false)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#956B79] hover:bg-[#FFF0F3]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#782D49]">
                Manage Jar Notes
              </h3>

              <form onSubmit={handleAddOrUpdate} className="mt-4 space-y-3 border-b border-[#FFD6E0] pb-5">
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="Small label (e.g. Late Night, For Mona)"
                  className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-2 text-xs text-[#782D49]"
                />
                <textarea
                  rows={2}
                  required
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="Write a sweet memory or message..."
                  className="w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-2 text-xs text-[#782D49]"
                />
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F05B85] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3]"
                >
                  <Plus className="h-3.5 w-3.5" /> {editingId ? 'Update Note' : 'Add Note'}
                </button>
              </form>

              <div className="mt-4 space-y-3">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="flex items-start justify-between gap-3 rounded-sm border border-[#FFD6E0] bg-[#FFF0F3]/45 p-3"
                  >
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6B875]">
                        {note.label}
                      </span>
                      <p className="mt-1 text-xs text-[#782D49]">{note.text}</p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(note)}
                        className="cursor-pointer rounded-full p-1 text-[#956B79] hover:bg-[#FFF0F3]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(note.id)}
                        className="cursor-pointer rounded-full p-1 text-[#956B79] hover:bg-[#FFF0F3]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
