import MissionSection from './MissionSection'
import GoalsSection from './GoalsSection'
import ContactCtaSection from './ContactCtaSection'
import useScrollToHash from '../hooks/useScrollToHash'
import { DONATE_URL, PROGRAMS_PATH } from '../constants/links'

// About Us → Mission & Goals: why Care2Elevate exists and where it is heading
export default function MissionGoalsPage() {
  useScrollToHash()

  return (
    <main>
      <MissionSection />
      <GoalsSection />
      <ContactCtaSection
        headingId="mission-goals-cta-title"
        title="Take the Next Step"
        description="Discover the program built on this mission, or help us reach these goals for more women and communities."
        actions={[
          { label: 'Explore Our Programs', to: PROGRAMS_PATH },
          { label: 'Support Our Mission', to: DONATE_URL, variant: 'outline' }
        ]}
        reveal={false}
        tone="coral"
      />
    </main>
  )
}
