import CtaLink from './CtaLink'
import { BOOK_CALL_PATH, CONTACT_PATH } from '../constants/links'
import './contact-cta-section.css'

const defaultActions = [
  { label: 'Contact Us', to: CONTACT_PATH },
  { label: 'Book a Call', to: BOOK_CALL_PATH, variant: 'outline' }
]

export default function ContactCtaSection({
  headingId = 'contact-cta-title',
  title = 'Ready to Begin Your Healing Journey?',
  description = "Have a question or want to learn more about our programs? We'd love to hear from you.",
  actions = defaultActions,
  // Scroll-reveal animation only runs on the home page
  reveal = true,
  // 'light' (beige), 'coral' or 'teal'
  tone = 'light'
}) {
  return (
    <section
      className={`contact-cta-section${tone !== 'light' ? ` contact-cta-section-${tone}` : ''}`}
      aria-labelledby={headingId}
    >
      <div className="contact-cta-inner" data-reveal={reveal ? 'up' : undefined}>
        <div className="contact-cta-copy">
          <h2 id={headingId} className="contact-cta-title">{title}</h2>
          <p className="contact-cta-text">{description}</p>
        </div>
        <div className="contact-cta-actions">
          {actions.map((action) => (
            <CtaLink
              key={action.label}
              to={action.to}
              className={`home-cta contact-cta-button ${
                action.variant === 'outline' ? 'contact-cta-button-outline' : 'home-cta-primary'
              }`}
            >
              {action.label}
            </CtaLink>
          ))}
        </div>
      </div>
    </section>
  )
}
