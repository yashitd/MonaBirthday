import { useRef } from 'react'
import { ArrowLeft, Download, Music, RotateCcw } from 'lucide-react'

export function PersonalizationDashboard({
  onExit,
  store,
  trackName,
  onLoadCustomTrack,
}) {
  const audioInputRef = useRef(null)

  const handleAudioChange = (e) => {
    const file = e.target.files?.[0]
    if (file) onLoadCustomTrack(file)
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'our-little-forever-backup.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleResetAll = () => {
    if (!window.confirm('Reset all locally edited memories, notes, and letters to defaults?')) return
    localStorage.clear()
    window.location.hash = ''
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-[#FFF0F3] px-6 py-12 text-[#956B79] sm:px-10">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6B875] bg-[#FFFAFC] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#782D49] hover:bg-[#FFF0F3]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Return to Website
        </button>

        <h1 className="mt-8 font-[family-name:var(--font-display)] text-3xl font-medium text-[#782D49] sm:text-4xl">
          Private Personalization Hub
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#956B79]/80">
          Accessible only via <code>#/edit</code> or <code>?edit=1</code> so it stays hidden from
          Mona during the normal birthday experience. Changes saved in the browser are stored
          locally in <code>localStorage</code>; for permanent updates shared across all devices,
          edit the central config files directly in code.
        </p>

        <div className="mt-8 space-y-5">
          {/* Custom Music Upload */}
          <div className="rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#782D49]">
              Background Music
            </h2>
            <p className="mt-1 text-xs text-[#956B79]/75">
              Current track: <strong>{trackName}</strong>
            </p>
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*"
              onChange={handleAudioChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => audioInputRef.current?.click()}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F05B85] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFF0F3]"
            >
              <Music className="h-3.5 w-3.5" /> Load Local MP3 / Audio
            </button>
          </div>

          {/* Central Data Files Reference */}
          <div className="rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#782D49]">
              Permanent Source Files
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-1.5 text-xs text-[#956B79]/85">
              <li><code>src/config/siteConfig.js</code> — Names, cities, start date, hero &amp; opening text</li>
              <li><code>src/data/defaultStoryData.js</code> — Year-wise memories, jar notes, Open When letters, milestones</li>
              <li><code>src/data/reasonsAndDreamsData.js</code> — All 100 reasons &amp; future dreams</li>
            </ul>
          </div>

          {/* Backup & Reset */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6B875] bg-[#FFF0F3] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#782D49]"
            >
              <Download className="h-3.5 w-3.5" /> Export Backup JSON
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8D7E0] bg-[#FFFAFC] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#956B79] hover:bg-[#FFF0F3]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Local Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
