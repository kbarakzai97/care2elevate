import { Fragment } from 'react'
import familyImage from '../assets/women-wearing-hijab-having-good-time.webp'
import groupImage from '../assets/praying.avif'
import prayingImage from '../assets/photo-1730359298150-e39cb13bea37.avif'
import flexibilityIcon from '../assets/flexibility_circle.png'
import faithIcon from '../assets/faith_circle.png'
import leadershipIcon from '../assets/leadership_circle.png'
import './values-section.css'

const defaultValues = [
  {
    key: 'sakinah',
    cardClass: 'value-card-coral',
    mediaClass: 'value-media-coral',
    mediaImgClass: 'value-media-family',
    icon: flexibilityIcon,
    title: 'Sakinah',
    text: "Sakinah is the deep peace that comes from trusting Allah's plan. It is a sense of calm in the heart, even amid life's challenges and the assurance that you are never alone.",
    mediaSrc: familyImage,
    mediaAlt: 'Women in hijab laughing together',
    mediaCredit: {
      label: 'Image by magnific',
      href: 'https://www.magnific.com/free-photo/women-wearing-hijab-having-good-time_22127275.htm'
    }
  },
  {
    key: 'sabr',
    cardClass: 'value-card-green',
    mediaClass: 'value-media-green',
    mediaImgClass: 'value-media-group',
    icon: faithIcon,
    title: 'Sabr',
    text: "Sabr is the strength to persevere through difficulties with faith and steadfastness. It is trusting in Allah's wisdom, even when the path is unclear, and believing that ease follows hardship.",
    mediaSrc: groupImage,
    mediaAlt: 'A moment of quiet prayer'
  },
  {
    key: 'karamah',
    cardClass: 'value-card-orange',
    mediaClass: 'value-media-orange',
    mediaImgClass: 'value-media-praying',
    icon: leadershipIcon,
    title: 'Karamah',
    text: 'Karamah is the inherent dignity and value that Allah has given to every person. It means knowing your worth, honoring your boundaries, and living with self-respect and purpose.',
    mediaSrc: prayingImage,
    mediaAlt: 'A moment of quiet reflection'
  }
]

export default function ValuesSection({
  headingId = 'values-title',
  heading = 'Three Pillars of Healing',
  description = 'Rooted in Islamic teachings, these three values shape every step of the Care2Elevate journey, guiding you from heartbreak toward peace, strength, and dignity.',
  values = defaultValues
}) {
  return (
    <section className="values-section" aria-labelledby={headingId}>
      <div className="values-intro">
        <h2 id={headingId} className="values-heading">{heading}</h2>
        <p className="values-description">{description}</p>
      </div>
      <div className="values-grid">
        {/* Checkerboard: each pillar is a column; photo and text swap rows from one pillar to the next */}
        {values.map((value, index) => {
          const photoOnTop = index % 2 === 0
          return (
            <Fragment key={value.key}>
              <div className={`value-photo value-col-${index + 1} ${photoOnTop ? 'value-row-top' : 'value-row-bottom'}`}>
                <img className={value.mediaImgClass} src={value.mediaSrc} alt={value.mediaAlt} loading="lazy" />
                {value.mediaCredit && (
                  <a
                    className="value-photo-credit"
                    href={value.mediaCredit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {value.mediaCredit.label}
                  </a>
                )}
              </div>
              <article className={`value-card ${value.cardClass} value-col-${index + 1} ${photoOnTop ? 'value-row-bottom' : 'value-row-top'}`}>
                <div className="value-icon-circle">
                  <img className="value-icon-img" src={value.icon} alt="" />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <span className="value-underline"></span>
                <p className="value-text">{value.text}</p>
              </article>
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
