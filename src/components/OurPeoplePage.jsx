import BoardOfAdvisorsSection from './BoardOfAdvisorsSection'
import VolunteersSection from './VolunteersSection'
import ContactCtaSection from './ContactCtaSection'
import useScrollToHash from '../hooks/useScrollToHash'
import { BOOK_CALL_PATH, VOLUNTEER_PATH } from '../constants/links'

// About Us → Our People: the board of advisors and the volunteers behind Care2Elevate
export default function OurPeoplePage() {
  useScrollToHash()

  return (
    <main>
      <BoardOfAdvisorsSection />
      <VolunteersSection />
      <ContactCtaSection
        headingId="our-people-cta-title"
        title="Join Our Community"
        description="Share your time as a volunteer, or book a call to talk with our team about how we can support you."
        actions={[
          { label: 'Volunteer With Us', to: VOLUNTEER_PATH },
          { label: 'Book a Call', to: BOOK_CALL_PATH, variant: 'outline' }
        ]}
        reveal={false}
      />
    </main>
  )
}
