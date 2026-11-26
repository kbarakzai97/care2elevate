import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the element named in the URL hash (e.g. /mission#goals)
// once the page has rendered. Used by pages that merge several sections.
export default function useScrollToHash() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView({ block: 'start' })
  }, [hash])
}
