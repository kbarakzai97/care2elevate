import handsTogetherImage from '../assets/brand-hands-together.webp'
import './brand-banners.css'

// "Community of belonging." on light green with clasped hands and a coral arc
export function BelongingBanner() {
  return (
    <div className="brand-belonging">
      <p className="brand-belonging-text">
        Community <span>of belonging.</span>
      </p>
      <div className="brand-belonging-media">
        <span className="brand-belonging-arc" aria-hidden="true" />
        <img
          src={handsTogetherImage}
          alt="Hands clasped together in support"
          width="720"
          height="488"
          loading="lazy"
        />
      </div>
    </div>
  )
}
