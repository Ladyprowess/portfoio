'use client'

import { useEffect } from 'react'

export default function MediaGuard() {
  useEffect(() => {
    const guard = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('video, img')) event.preventDefault()
    }
    document.addEventListener('contextmenu', guard)
    document.addEventListener('dragstart', guard)
    return () => {
      document.removeEventListener('contextmenu', guard)
      document.removeEventListener('dragstart', guard)
    }
  }, [])
  return null
}
