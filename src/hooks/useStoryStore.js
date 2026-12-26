import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_STORY_DATA } from '../data/defaultStoryData'

const STORAGE_KEY = 'our_little_forever_story_store_v1'

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STORY_DATA
    const parsed = JSON.parse(raw)
    return {
      longDistance: parsed.longDistance || DEFAULT_STORY_DATA.longDistance,
      memories: Array.isArray(parsed.memories) ? parsed.memories : DEFAULT_STORY_DATA.memories,
      jarNotes: Array.isArray(parsed.jarNotes) ? parsed.jarNotes : DEFAULT_STORY_DATA.jarNotes,
      letters: Array.isArray(parsed.letters) ? parsed.letters : DEFAULT_STORY_DATA.letters,
      milestones: Array.isArray(parsed.milestones)
        ? parsed.milestones
        : DEFAULT_STORY_DATA.milestones,
    }
  } catch {
    return DEFAULT_STORY_DATA
  }
}

export function useStoryStore() {
  const [store, setStore] = useState(loadInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
      // Ignore quota errors while keeping session state alive
    }
  }, [store])

  // Memories CRUD
  const addMemory = useCallback((memory) => {
    setStore((prev) => ({
      ...prev,
      memories: [{ ...memory, id: `mem-${Date.now()}` }, ...prev.memories],
    }))
  }, [])

  const updateMemory = useCallback((id, updates) => {
    setStore((prev) => ({
      ...prev,
      memories: prev.memories.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }))
  }, [])

  const deleteMemory = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      memories: prev.memories.filter((m) => m.id !== id),
    }))
  }, [])

  // Long Distance
  const updateLongDistance = useCallback((updates) => {
    setStore((prev) => ({
      ...prev,
      longDistance: { ...prev.longDistance, ...updates },
    }))
  }, [])

  // Jar Notes CRUD
  const addJarNote = useCallback((note) => {
    setStore((prev) => ({
      ...prev,
      jarNotes: [{ ...note, id: `note-${Date.now()}` }, ...prev.jarNotes],
    }))
  }, [])

  const updateJarNote = useCallback((id, updates) => {
    setStore((prev) => ({
      ...prev,
      jarNotes: prev.jarNotes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    }))
  }, [])

  const deleteJarNote = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      jarNotes: prev.jarNotes.filter((n) => n.id !== id),
    }))
  }, [])

  // Letters update
  const updateLetter = useCallback((id, updates) => {
    setStore((prev) => ({
      ...prev,
      letters: prev.letters.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    }))
  }, [])

  // Milestones update
  const updateMilestone = useCallback((id, updates) => {
    setStore((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }))
  }, [])

  return {
    store,
    addMemory,
    updateMemory,
    deleteMemory,
    updateLongDistance,
    addJarNote,
    updateJarNote,
    deleteJarNote,
    updateLetter,
    updateMilestone,
  }
}
