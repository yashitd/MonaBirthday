import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImagePlus, Pencil, Plus, Trash2, X } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

const EMPTY_FORM = {
  year: 2024,
  date: '',
  title: '',
  description: '',
  tag: '',
  photo: null,
}

export function MemoryScrapbook({
  memories,
  activeYearFilter,
  onChangeYearFilter,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [selectedMemory, setSelectedMemory] = useState(null)
  const fileRef = useRef(null)

  const filtered =
    activeYearFilter === 'All'
      ? memories
      : memories.filter((m) => Number(m.year) === Number(activeYearFilter))

  const openNewModal = () => {
    setEditingId(null)
    setForm({
      ...EMPTY_FORM,
      year: activeYearFilter === 'All' ? 2024 : Number(activeYearFilter),
    })
    setModalOpen(true)
  }

  const openEditModal = (memory) => {
    setEditingId(memory.id)
    setForm({
      year: memory.year,
      date: memory.date,
      title: memory.title,
      description: memory.description,
      tag: memory.tag || '',
      photo: memory.photo || null,
    })
    setSelectedMemory(null)
    setModalOpen(true)
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setForm((prev) => ({ ...prev, photo: ev.target.result }))
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    if (editingId) {
      onUpdate(editingId, form)
    } else {
      onAdd(form)
    }
    setModalOpen(false)
  }

  return (
    <section
      id="memories"
      className="border-b border-[#F8D7E0] bg-[#FFF0F3]/50 px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Chapter Two · Interactive Keepsakes"
          title="Our Memory Scrapbook"
          subtitle="Add, edit, and treasure every moment — with or without a photograph."
        />

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {['All', 2024, 2025, 2026].map((year) => {
              const isActive = String(activeYearFilter) === String(year)
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => onChangeYearFilter(year)}
                  className={`cursor-pointer rounded-full border px-5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition ${
                    isActive
                      ? 'border-[#E6B875] bg-[#F05B85] text-[#FFFAFC]'
                      : 'border-[#F8D7E0] bg-[#FFFAFC] text-[#956B79] hover:bg-[#FFF0F3]'
                  }`}
                >
                  {year}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={openNewModal}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6B875] bg-[#F05B85] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3] shadow-[0_8px_20px_rgba(113,59,82,0.18)] transition hover:bg-[#C83E68]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Memory
          </button>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((memory) => (
            <motion.article
              layout
              key={memory.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              onClick={() => setSelectedMemory(memory)}
              className="group flex cursor-pointer flex-col justify-between rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-6 shadow-[0_12px_30px_rgba(117,71,93,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(117,71,93,0.11)]"
            >
              <div>
                {memory.photo && (
                  <div className="mb-4 overflow-hidden rounded-sm border border-[#FFD6E0]/60">
                    <img
                      src={memory.photo}
                      alt={memory.title}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6B875]">
                    {memory.date || memory.year}
                  </span>
                  <span className="rounded-full bg-[#FFF0F3] px-2.5 py-0.5 text-[10px] font-medium text-[#782D49]">
                    {memory.year}
                  </span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-medium text-[#782D49]">
                  {memory.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#956B79]/80">
                  {memory.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#FFD6E0]/50 pt-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#FF9EB5]">
                  Read Memory
                </span>
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => openEditModal(memory)}
                    className="cursor-pointer rounded-full p-1.5 text-[#956B79]/70 hover:bg-[#FFF0F3] hover:text-[#782D49]"
                    title="Edit memory"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(memory.id)}
                    className="cursor-pointer rounded-full p-1.5 text-[#956B79]/70 hover:bg-[#FFF0F3] hover:text-[#782D49]"
                    title="Delete memory"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* View Memory Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFD6E0]/55 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#956B79] hover:bg-[#FFF0F3]"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E6B875]">
                {selectedMemory.date || selectedMemory.year} · {selectedMemory.year}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-medium text-[#782D49]">
                {selectedMemory.title}
              </h3>
              {selectedMemory.photo && (
                <img
                  src={selectedMemory.photo}
                  alt={selectedMemory.title}
                  className="mt-5 max-h-72 w-full rounded-sm border border-[#FFD6E0] object-cover"
                />
              )}
              <p className="mt-5 font-[family-name:var(--font-editorial)] text-xl leading-relaxed text-[#956B79]">
                {selectedMemory.description}
              </p>
              <div className="mt-7 flex justify-end gap-3 border-t border-[#FFD6E0]/50 pt-4">
                <button
                  type="button"
                  onClick={() => openEditModal(selectedMemory)}
                  className="cursor-pointer rounded-full border border-[#E6B875] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#782D49] hover:bg-[#FFF0F3]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMemory(null)}
                  className="cursor-pointer rounded-full bg-[#F05B85] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFF0F3]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add / Edit Memory Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFD6E0]/55 p-4 backdrop-blur-xs"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSubmit}
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#956B79] hover:bg-[#FFF0F3]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#782D49]">
                {editingId ? 'Edit Memory' : 'Add a New Memory'}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs text-[#956B79]">
                    Year
                    <select
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                      className="mt-1 w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-2 text-sm text-[#782D49]"
                    >
                      <option value={2024}>2024</option>
                      <option value={2025}>2025</option>
                      <option value={2026}>2026</option>
                    </select>
                  </label>
                  <label className="block text-xs text-[#956B79]">
                    Date Label
                    <input
                      type="text"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      placeholder="e.g. October 2025"
                      className="mt-1 w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-2 text-sm text-[#782D49]"
                    />
                  </label>
                </div>

                <label className="block text-xs text-[#956B79]">
                  Title
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Memory title"
                    className="mt-1 w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-2 text-sm text-[#782D49]"
                  />
                </label>

                <label className="block text-xs text-[#956B79]">
                  Personal Description
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Write this memory from the heart..."
                    className="mt-1 w-full rounded-sm border border-[#F8D7E0] bg-[#FFF0F3] px-3 py-2 text-sm text-[#782D49]"
                  />
                </label>

                <div>
                  <span className="block text-xs text-[#956B79]">Optional Photograph</span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="mt-1 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6B875]/55 bg-[#FFF0F3]/60 px-4 py-1.5 text-[11px] font-medium text-[#782D49]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    {form.photo ? 'Replace Photo' : 'Upload Photo'}
                  </button>
                  {form.photo && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, photo: null })}
                      className="ml-3 cursor-pointer text-[11px] text-[#956B79]/70 underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="cursor-pointer rounded-full border border-[#F8D7E0] px-5 py-2 text-[11px] uppercase tracking-[0.18em] text-[#956B79]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#F05B85] px-6 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFF0F3]"
                >
                  Save Memory
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
