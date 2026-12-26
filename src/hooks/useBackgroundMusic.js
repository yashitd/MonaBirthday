import { useCallback, useEffect, useRef, useState } from 'react'

// Gentle romantic music-box chord progression in F major (Hz) as zero-dependency default
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.0, 698.46,
  493.88, 587.33, 783.99, 587.33,
  440.0, 523.25, 659.25, 523.25,
]

export function useBackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.45)
  const [isLooping, setIsLooping] = useState(true)
  const [customTrackUrl, setCustomTrackUrl] = useState(null)
  const [trackName, setTrackName] = useState('Gentle Music Box (Ambient)')

  const audioCtxRef = useRef(null)
  const timerRef = useRef(null)
  const noteIndexRef = useRef(0)
  const htmlAudioRef = useRef(null)

  const playNote = useCallback(
    (frequency) => {
      const ctx = audioCtxRef.current
      if (!ctx || isMuted) return

      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(frequency, now)

      const peak = Math.max(0.0002, volume * 0.065)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.08)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 2.0)
    },
    [isMuted, volume]
  )

  const stopSynth = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startSynth = useCallback(() => {
    if (timerRef.current) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass()
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }

    playNote(MELODY_NOTES[noteIndexRef.current % MELODY_NOTES.length])
    noteIndexRef.current += 1

    timerRef.current = setInterval(() => {
      if (!isLooping && noteIndexRef.current >= MELODY_NOTES.length) {
        stopSynth()
        setIsPlaying(false)
        return
      }
      playNote(MELODY_NOTES[noteIndexRef.current % MELODY_NOTES.length])
      noteIndexRef.current += 1
    }, 1100)
  }, [isLooping, playNote, stopSynth])

  // Sync HTML audio element volume/mute/loop when custom track is loaded
  useEffect(() => {
    const audio = htmlAudioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = isMuted
    audio.loop = isLooping
  }, [volume, isMuted, isLooping, customTrackUrl])

  const startMusic = useCallback(() => {
    setIsPlaying(true)
    if (customTrackUrl && htmlAudioRef.current) {
      stopSynth()
      htmlAudioRef.current.play().catch(() => {})
    } else {
      startSynth()
    }
  }, [customTrackUrl, startSynth, stopSynth])

  const stopMusic = useCallback(() => {
    setIsPlaying(false)
    stopSynth()
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause()
    }
  }, [stopSynth])

  const toggleMusic = useCallback(() => {
    if (isPlaying) stopMusic()
    else startMusic()
  }, [isPlaying, startMusic, stopMusic])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
  }, [])

  const toggleLoop = useCallback(() => {
    setIsLooping((prev) => !prev)
  }, [])

  const loadCustomTrack = useCallback(
    (file) => {
      if (!file || !file.type.startsWith('audio/')) return
      stopSynth()
      if (customTrackUrl) {
        URL.revokeObjectURL(customTrackUrl)
      }
      const url = URL.createObjectURL(file)
      setCustomTrackUrl(url)
      setTrackName(file.name.replace(/\.[^.]+$/, ''))

      if (htmlAudioRef.current) {
        htmlAudioRef.current.src = url
        htmlAudioRef.current.loop = isLooping
        htmlAudioRef.current.volume = volume
        htmlAudioRef.current.muted = isMuted
        if (isPlaying) {
          htmlAudioRef.current.play().catch(() => {})
        }
      }
    },
    [customTrackUrl, isLooping, isMuted, isPlaying, stopSynth, volume]
  )

  useEffect(() => {
    if (!htmlAudioRef.current) {
      htmlAudioRef.current = new Audio()
    }
    return () => {
      stopSynth()
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause()
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [stopSynth])

  return {
    isPlaying,
    isMuted,
    volume,
    isLooping,
    trackName,
    startMusic,
    stopMusic,
    toggleMusic,
    toggleMute,
    setVolume,
    toggleLoop,
    loadCustomTrack,
  }
}
