import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'our_little_forever_couple_photo_v1'

export function useLocalPhoto() {
  const [photoUrl, setPhotoUrl] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || null
    } catch {
      return null
    }
  })

  useEffect(() => {
    try {
      if (photoUrl) {
        localStorage.setItem(STORAGE_KEY, photoUrl)
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Storage quota exceeded or unavailable; photo still remains in memory for session
    }
  }, [photoUrl])

  const uploadPhoto = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setPhotoUrl(event.target.result)
      }
    }
    reader.readAsDataURL(file)
  }, [])

  const removePhoto = useCallback(() => {
    setPhotoUrl(null)
  }, [])

  return { photoUrl, uploadPhoto, removePhoto }
}
