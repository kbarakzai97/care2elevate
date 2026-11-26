import { useEffect, useRef, useState } from 'react'
import safiKaskasImage from '../assets/Dr.Safi.png'
import mariamAzimiImage from '../assets/mariam.png'
import basemHassanImage from '../assets/bassemhassan.png'
import emanKaskasImage from '../assets/eman.png'
import './board-of-advisors-section.css'
import ContactCtaSection from './ContactCtaSection'
import { ABOUT_WORK_PATH, BOOK_CALL_PATH } from '../constants/links'

const founder = {
  key: 'mariam-azimi',
  name: 'Mariam Azimi',
  role: 'Founder',
  initials: 'MA',
  accent: '#D66252',
  bg: '#FBE1D8',
  imageSrc: mariamAzimiImage,
  excerpt: 'Mariam is founder and CEO of Care2Elevate.space, a 501(c) nonprofit. After her own divorce she learned that understanding our grief is key in avoiding rebounding into toxic relationships.',
  paragraphs: [
    'Mariam is founder and CEO of Care2Elevate.space, a 501(c) nonprofit. After her own divorce she learned that understanding our grief is key in avoiding rebounding into toxic relationships. Her focus is to create safe spaces of support for Muslims to be acknowledged and connected to a larger community of their peers as a way of healing. She is the co-founder of Ikram Foundation for empowering Muslim women, which provides educational grants post-divorce for self-sufficiency. However, she observed and assessed that even with a stable financial ground, both women and men grieve, and unless we tackle the grief cycle, it is most likely that we will recreate the toxic relationships we came away from.',
    "As Muslims who have experienced the grief of divorce, we need a community to find a guide designed to help with navigating the intricate terrain of the grief cycle, overcome the profound loss of a marriage, and empower ourselves to move forward with confidence and mindfulness centered in spirituality. In the midst of heartache and change, it's crucial to recognize that healing is not a linear path but a journey through the multifaceted stages of grief. Understanding the intricate layers of grief, acknowledging the pain, anger, and sadness that often accompany the end of a marriage, is key to finding our identity. Gaining insight into your emotions allows you to navigate the grief cycle and build yourself up both emotionally and mentally, better enabling you to elevate yourself into a new beginning.",
    'Mariam has her Bachelors from the University of Massachusetts and has facilitator training from The Grief Center, NM, as well as Cognitively-Based Compassion Meditation (CBCM) training from Emory University. She holds a Certificate in Trauma-Informed Spiritual Care from The Human Flourishing Program at Harvard, and is always in pursuit of gaining knowledge to better help her niche population.'
  ]
}

const advisors = [
  {
    key: 'safi-kaskas',
    name: 'Dr. Safi Kaskas',
    initials: 'SK',
    accent: '#3E766E',
    bg: '#E3ECE4',
    imageSrc: safiKaskasImage,
    excerpt: 'Scholar, entrepreneur, and advocate for peace with 40+ years in strategic planning. Co-founder of East West University and Senior Researcher at George Mason University.',
    paragraphs: [
      'Dr. Safi Kaskas is a scholar, entrepreneur, and advocate for peace and reconciliation. He has over 40 years of experience in strategic planning, leadership, and business ethics, having founded Strategic Edge Management Consultants.',
      'He has co-founded East West University in Chicago and served as President of the Board of Directors for East West University for over two decades.',
      'In addition to his business pursuits, Dr. Kaskas was and still is passionate about the Abrahamic religions and has lectured throughout the US and the Middle East on topics related to Islam, interfaith, and reconciliation between Evangelicals, Jews, and American Muslims.',
      "He is currently a guest lecturer at The Jim Forest Institute for Religion, Peace & Justice, of St. Stephen's University, in NB, Canada, and at Earlham School of Religion, in Richmond, Indiana.",
      'He is Senior Researcher in Islam and Multifaith Reconciliation with George Mason University, Center for World Religions, Diplomacy and Conflict Resolution.',
      {
        text: "He is the founder and President of the International Qur'an Research Association (IQRA’), an organization dedicated to the study and promotion of a contemporary understanding of the Qur'an.",
        linkHref: 'https://iqra.study/',
        linkLabel: 'iqra.study'
      },
      "Dr. Kaskas is known for his English Qur'an translation, The Qur’an a Contemporary Understanding, published in January 2015, and The Qur'an with References to the Bible in January 2016. The Kindest of Manners, Learning from Prophet Muhammad, a collection of Hadith, published online.",
      "He has finished working on and is ready to publish The Qur'an with References to the Tanakh, and he is currently working on The Thematic Qur'an, a book addressing the various themes of the Qur’an."
    ]
  },
  {
    key: 'basem-hassan',
    name: 'Basem Hassan',
    role: 'Adviser',
    initials: 'BH',
    accent: '#E8AC4F',
    bg: '#FCEBD2',
    imageSrc: basemHassanImage,
    excerpt: "Seasoned external affairs strategist serving in the NYC Mayor's Office and President of Muslim Americans in Public Service, NY State.",
    paragraphs: [
      "Basem's passion for wielding communication as a tool for good has earned him the reputation as a pivotal figure in driving positive social change and fostering a more inclusive global society.",
      "He is a seasoned external affairs strategist and executive leader, currently serving in the NYC Mayor's Office. His strategic vision and execution capabilities have been instrumental in overseeing the development of national strategy across the highest levels of city, state, and federal government, and with foreign embassies.",
      "Prior to his current role in government, Basem's experience includes national and global leadership with mission-driven nonprofits and NGOs, where he leveraged his skills in activating communities by creating culturally responsive communications that influence policymakers around the world to work for all people. His work has had a profound impact on creating equity for marginalized and vulnerable communities across America and internationally.",
      'Basem also serves as President for the NY State Chapter of Muslim Americans in Public Service (MAPS NY State), a national organization representing thousands of Muslims working in, and in partnership with, government roles.'
    ]
  },
  {
    key: 'shabana',
    name: 'Shabana',
    role: 'Secretary',
    initials: 'S',
    accent: '#D66252',
    bg: '#FBE1D8',
    // Placeholder until a photo is available — shows initials instead
    imageSrc: null,
    excerpt: 'Shabana serves as Secretary of Care2Elevate, bringing lived experience, over 20 years of professional experience, life coaching certification, and a deep connection to Sufi spirituality.',
    paragraphs: [
      'Shabana serves as Secretary of Care2Elevate, bringing lived experience, over 20 years of professional experience, life coaching certification, and a deep connection to Sufi spirituality. Having navigated divorce and the journey of rebuilding, she is passionate about helping Muslim women feel less alone as they face the unique challenges of faith, family, and community. Through compassion, lived wisdom, and a faith-centered approach, Shabana hopes to transform life’s hardest seasons into opportunities for healing, spiritual growth, and renewed hope.'
    ]
  },
  {
    key: 'eman-kaskas',
    name: 'Eman Kaskas',
    role: 'Adviser',
    initials: 'EK',
    accent: '#3E766E',
    bg: '#E3ECE4',
    imageSrc: emanKaskasImage,
    excerpt: 'Businesswoman, interfaith advocate, and regular speaker at the National Prayer Breakfast in Washington, DC for over two decades.',
    paragraphs: [
      'Eman Kaskas is a distinguished businesswoman with a wealth of experience in diagnostics and healthcare. She co-founded East West University in Chicago and dedicated 15 years to serving on the Board of Governors of the British International School of Jeddah. During her tenure, she worked closely with students in the International Baccalaureate program, championing their community service projects with an emphasis on creativity, action, and service.',
      "Since relocating to the Washington, DC area, Mrs. Kaskas has devoted herself to fostering reconciliation and promoting cross-cultural understanding. Her work focuses on bridging divides between multifaith groups, actively supporting initiatives that encourage dialogue and collaboration among diverse communities. She, alongside her husband, contributed to the translation of the Qur'an into accessible English and authored The Qur'an with References to the Bible, a groundbreaking text that builds interfaith connections.",
      'A dedicated advocate for unity and peace, Mrs. Kaskas has been a regular speaker and participant at the National Prayer Breakfast in Washington, DC for over two decades. Her efforts have extended across the United States, Europe, and the Middle East, where she has played a key role in organizing and participating in events that build bridges between cultures and faiths.'
    ]
  }
]

// Dr. Safi is featured at the top; the founder leads the grid below
const [featured, ...otherAdvisors] = advisors
const teamMembers = [founder, ...otherAdvisors]

export default function BoardOfAdvisorsSection({ id = 'board-of-advisors' }) {
  const [selectedAdvisor, setSelectedAdvisor] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (selectedAdvisor && dialog && !dialog.open) dialog.showModal()
  }, [selectedAdvisor])

  const closeDialog = () => dialogRef.current?.close()

  const renderParagraph = (paragraph, key) =>
    typeof paragraph === 'string' ? (
      <p className="board-paragraph" key={key}>{paragraph}</p>
    ) : (
      <p className="board-paragraph" key={key}>
        {paragraph.text}{' '}
        <a href={paragraph.linkHref} target="_blank" rel="noopener noreferrer">{paragraph.linkLabel}</a>
      </p>
    )

  return (
    <main id={id} className="wwa-page">

      {/* Page title */}
      <div className="wwa-hero">
        <h1 className="wwa-hero-title">Who We Are</h1>
      </div>

      {/* Featured card */}
      <article className="wwa-featured">
        <div className="wwa-featured-img">
          <img src={featured.imageSrc} alt={`Portrait of ${featured.name}`} loading="lazy" />
        </div>
        <div className="wwa-featured-content">
          <span className="wwa-featured-eyebrow">✦ Board of Advisors</span>
          <h2 className="wwa-featured-name">{featured.name}</h2>
          <p className="wwa-featured-excerpt">{featured.excerpt}</p>
          <button
            type="button"
            className="wwa-featured-btn"
            onClick={() => setSelectedAdvisor(featured)}
            aria-haspopup="dialog"
          >
            Read full bio →
          </button>
        </div>
      </article>

      {/* Founder + board of advisors grid */}
      <div className="wwa-team">
        <p className="wwa-team-label">Founder &amp; Board of Advisors</p>
        <div className="wwa-team-grid">
          {teamMembers.map((advisor) => (
            <article key={advisor.key} className="wwa-team-card">
              <div className="wwa-team-photo">
                {advisor.imageSrc ? (
                  <img src={advisor.imageSrc} alt={`Portrait of ${advisor.name}`} loading="lazy" />
                ) : (
                  <div
                    className="wwa-team-avatar"
                    style={{ '--accent': advisor.accent, '--bg': advisor.bg }}
                  >
                    {advisor.initials}
                  </div>
                )}
              </div>
              <div className="wwa-team-body">
                <h3 className="wwa-team-name">{advisor.name}</h3>
                {advisor.role && <p className="wwa-team-role">{advisor.role}</p>}
                <p className="wwa-team-excerpt">{advisor.excerpt}</p>
                <button
                  type="button"
                  className="wwa-team-btn"
                  style={{ '--accent': advisor.accent }}
                  onClick={() => setSelectedAdvisor(advisor)}
                  aria-haspopup="dialog"
                >
                  Read bio <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bio dialog */}
      <dialog
        ref={dialogRef}
        className="board-dialog"
        aria-labelledby="board-dialog-name"
        onClose={() => setSelectedAdvisor(null)}
        onClick={(e) => { if (e.target === e.currentTarget) closeDialog() }}
      >
        {selectedAdvisor && (
          <div className="board-dialog-body">
            <button type="button" className="board-dialog-close" onClick={closeDialog} aria-label="Close">&times;</button>
            <div className="board-dialog-header">
              {selectedAdvisor.imageSrc ? (
                <img
                  className="board-dialog-photo"
                  src={selectedAdvisor.imageSrc}
                  alt={`Portrait of ${selectedAdvisor.name}`}
                  loading="lazy"
                />
              ) : (
                <div
                  className="board-dialog-photo board-dialog-avatar"
                  style={{ '--accent': selectedAdvisor.accent, '--bg': selectedAdvisor.bg }}
                >
                  {selectedAdvisor.initials}
                </div>
              )}
              <div>
                <h2 id="board-dialog-name" className="board-name">{selectedAdvisor.name}</h2>
                {selectedAdvisor.role && <p className="board-role">{selectedAdvisor.role}</p>}
              </div>
            </div>
            {selectedAdvisor.paragraphs.map((p, i) => renderParagraph(p, i))}
          </div>
        )}
      </dialog>

      <ContactCtaSection
        headingId="who-we-are-cta-title"
        title="Talk With Our Team"
        description="Have a question about our programs or how we can support you? Book a call with us."
        actions={[
          { label: 'Book a Call', to: BOOK_CALL_PATH },
          { label: 'Learn More About Our Work', to: ABOUT_WORK_PATH, variant: 'outline' }
        ]}
        reveal={false}
      />

    </main>
  )
}
