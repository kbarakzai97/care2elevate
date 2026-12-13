import heroBackground from '../assets/backgroundImg.webp'
import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH } from '../constants/links'
import './hero-section.css'

export default function HeroSection({
  headingId = 'home-title',
  title = 'A New Chapter Rooted in Dignity and Peace',
  description = 'Care2Elevate guides divorced Muslim women through a compassionate online program, rooted in Islamic teachings that helps them process grief, restore their karamah and sakinah, and step forward with clarity.',
  ctaLabel = 'Begin Your Journey',
  ctaTo = '/resources',
  secondaryCtaLabel = 'Contact US',
  secondaryCtaTo = BOOK_CALL_PATH,
  backgroundSrc = heroBackground
}) {
  return (
    <section
      className="home-hero"
      aria-labelledby={headingId}
      style={{ backgroundImage: `url(${backgroundSrc})` }}
    >
      <div className="home-hero-copy" data-reveal="right">
        <h1 id={headingId} className="home-title">
          {title}
        </h1>
        <p className="home-description">{description}</p>
        <div className="home-hero-actions">
          <Link className="home-cta home-cta-secondary" to={ctaTo}>
            {ctaLabel}
          </Link>
          {secondaryCtaLabel && (
            <Link className="home-cta home-hero-cta-outline" to={secondaryCtaTo}>
              {secondaryCtaLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
