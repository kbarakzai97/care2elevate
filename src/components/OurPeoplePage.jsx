import { useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BoardOfAdvisorsSection from './BoardOfAdvisorsSection'
import VolunteersSection from './VolunteersSection'
import ContactCtaSection from './ContactCtaSection'
import { BOOK_CALL_PATH, VOLUNTEER_PATH } from '../constants/links'
import './our-people-page.css'

const tabs = [
  { id: 'board-of-advisors', label: 'Board of Advisors', Panel: BoardOfAdvisorsSection },
  { id: 'volunteers', label: 'Volunteers', Panel: VolunteersSection }
]

// About Us → Our People: board of advisors and volunteers, shown as tabs.
// The active tab lives in the URL hash so /our-people#volunteers links straight to it.
export default function OurPeoplePage() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const tabRefs = useRef([])

  const activeId = tabs.some((tab) => `#${tab.id}` === hash) ? hash.slice(1) : tabs[0].id

  const selectTab = (index) => {
    navigate({ hash: tabs[index].id }, { replace: true })
    tabRefs.current[index]?.focus()
  }

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern)
  const handleKeyDown = (event, index) => {
    const last = tabs.length - 1
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    selectTab(next)
  }

  return (
    <main className="people-page">
      <div className="people-hero">
        <h1 className="people-title">Our People</h1>
        <div className="people-tabs" role="tablist" aria-label="Our People">
          {tabs.map((tab, index) => {
            const selected = tab.id === activeId
            return (
              <button
                key={tab.id}
                ref={(el) => { tabRefs.current[index] = el }}
                type="button"
                role="tab"
                id={`${tab.id}-tab`}
                className={`people-tab${selected ? ' people-tab-active' : ''}`}
                aria-selected={selected}
                aria-controls={`${tab.id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {tabs.map(({ id, Panel }) => (
        <div
          key={id}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab`}
          hidden={id !== activeId}
        >
          <Panel />
        </div>
      ))}

      <ContactCtaSection
        headingId="our-people-cta-title"
        title="Join Our Community"
        description="Share your time as a volunteer, or book a call to talk with our team about how we can support you."
        actions={[
          { label: 'Volunteer With Us', to: VOLUNTEER_PATH },
          { label: 'Book a Call', to: BOOK_CALL_PATH, variant: 'outline' }
        ]}
        reveal={false}
        tone="coral"
      />
    </main>
  )
}
