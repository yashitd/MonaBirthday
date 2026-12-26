import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music, Pause, Play, Repeat, Volume2, VolumeX, X } from 'lucide-react'

export function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  isLooping,
  trackName,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onToggleLoop,
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="mb-3 w-64 rounded-sm border border-[#E6B875]/55 bg-[#FFFAFC]/95 p-4 shadow-[0_16px_38px_rgba(113,59,82,0.18)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#E6B875]">
                  Now Playing
                </p>
                <p className="truncate text-xs font-medium text-[#782D49]">{trackName}</p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="cursor-pointer rounded-full p-1 text-[#956B79] hover:bg-[#FFF0F3]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onTogglePlay}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F05B85] text-[#FFFAFC] transition hover:bg-[#C83E68]"
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 pl-0.5" />}
              </button>

              <button
                type="button"
                onClick={onToggleMute}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#F8D7E0] text-[#782D49] hover:bg-[#FFF0F3]"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="h-1 flex-1 cursor-pointer accent-[#782D49]"
                aria-label="Volume"
              />

              <button
                type="button"
                onClick={onToggleLoop}
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition ${
                  isLooping
                    ? 'border-[#E6B875] bg-[#FFF0F3] text-[#782D49]'
                    : 'border-[#FFD6E0] text-[#956B79]/60'
                }`}
                aria-label="Toggle looping"
                title="Loop track"
              >
                <Repeat className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6B875]/65 bg-[#F05B85]/92 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#FFF0F3] shadow-[0_10px_24px_rgba(113,59,82,0.28)] backdrop-blur-sm transition hover:bg-[#C83E68]"
      >
        <Music className={`h-3.5 w-3.5 text-[#E6B875] ${isPlaying ? 'animate-pulse' : ''}`} />
        <span className="hidden sm:inline">{isPlaying ? 'Music On' : 'Music Off'}</span>
      </button>
    </div>
  )
}
