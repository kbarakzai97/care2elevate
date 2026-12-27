import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_NAME = 'Care2Elevate'

// Browser-tab title for each page; screen readers read this when a page opens
const pageTitles = {
  '/': `${SITE_NAME} | Faith-Rooted Divorce Recovery for Muslim Women`,
  '/resources': `Resources | ${SITE_NAME}`,
  '/our-story': `Our Story | ${SITE_NAME}`,
  '/mission': `Mission & Goals | ${SITE_NAME}`,
  '/our-people': `Our People | ${SITE_NAME}`,
  '/activities': `Activities | ${SITE_NAME}`,
  '/quran-studies': `Quran Studies | ${SITE_NAME}`,
  '/new-beginning': `Programs | ${SITE_NAME}`,
  '/contact': `Contact Us | ${SITE_NAME}`,
}

/**
 * Sets the page title on every route change and, after in-app navigation,
 * moves keyboard focus to the new page's main heading so screen readers
 * announce the new page instead of staying silent on the clicked link.
 */
export default function RouteAnnouncer() {
  const { pathname, hash } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    document.title = pageTitles[pathname] || pageTitles['/']

    // Leave focus alone on the initial page load and for links to a section (#hash)
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (hash) return

    // Inner pages load lazily, so wait (briefly) for the heading to appear
    let frame
    const started = performance.now()
    const focusHeading = () => {
      const heading = document.querySelector('main h1')
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      } else if (performance.now() - started < 3000) {
        frame = requestAnimationFrame(focusHeading)
      }
    }
    frame = requestAnimationFrame(focusHeading)
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
