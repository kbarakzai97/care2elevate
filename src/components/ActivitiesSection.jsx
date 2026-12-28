import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import quranImg from '../assets/activity-quran.jpeg'
import exerciseImg from '../assets/activity-exercise-online-yoga.webp'
import eventsImg from '../assets/activity-events.webp'
import bookclubImg from '../assets/activity-bookclub.webp'
import breakfastImg from '../assets/activity-breakfast.webp'
import ladiesQuranImg from '../assets/activity-ladies-quran-flyer.webp'
import './activities-section.css'

const LADIES_QURAN_LINK = 'https://chat.whatsapp.com/IUWwytRIUHR33jzPHjLZRF'

export default function ActivitiesSection() {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  function updateArrows() {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 1)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)
  }

  function scrollCards(direction) {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('.act-card')
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = card ? card.offsetWidth + gap : el.clientWidth
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  useEffect(() => {
    updateArrows()
    window.addEventListener('resize', updateArrows)
    return () => window.removeEventListener('resize', updateArrows)
  }, [])

  return (
    <main className="activities-page">

      {/* Page title */}
      <section className="activities-hero">
        <h1 className="activities-title">Activities</h1>
      </section>

      {/* ── Bento grid ── */}
      <div className="activities-grid">

        {/* Featured: Quran Studies — full width top row */}
        <article className="act-featured">
          <div className="act-featured-img">
            <img src={quranImg} alt="Open Quran on a wooden stand" width="800" height="533" loading="lazy" />
            <span className="act-featured-badge">Weekly · Virtual</span>
          </div>
          <div className="act-featured-content">
            <span className="act-featured-tag">✦ Featured Program</span>
            <h2 className="act-featured-title">Quran Studies</h2>
            <p className="act-featured-desc">
              Three weekly sessions taught by an Associate Professor in Quranic
              Studies with a Master's from Hartford Seminary, CT — open to all levels.
            </p>

            <ul className="act-schedule" aria-label="Class schedule">
              <li className="act-schedule-item">
                <span className="act-schedule-dot" aria-hidden="true" />
                <span className="act-schedule-day">Wednesdays</span>
                <span className="act-schedule-type">Quran Reflection</span>
                <span className="act-schedule-time">10:30 am ET</span>
              </li>
              <li className="act-schedule-item">
                <span className="act-schedule-dot" aria-hidden="true" />
                <span className="act-schedule-day">Thursdays</span>
                <span className="act-schedule-type">Quran Recitation</span>
                <span className="act-schedule-time">10:30 am ET</span>
              </li>
              <li className="act-schedule-item">
                <span className="act-schedule-dot" aria-hidden="true" />
                <span className="act-schedule-day">Fridays</span>
                <span className="act-schedule-type">Quran Tajweed</span>
                <span className="act-schedule-time">10:30 am ET</span>
              </li>
            </ul>

            <Link className="act-btn-primary" to="/quran-studies">
              Register Now →
            </Link>
          </div>
        </article>

        {/* Community cards — horizontal carousel */}
        <section className="act-carousel" aria-label="Community activities">
          <button
            type="button"
            className="act-carousel-btn act-carousel-btn--prev"
            onClick={() => scrollCards(-1)}
            disabled={atStart}
            aria-label="Previous activities"
          >
            ‹
          </button>
          <div className="act-carousel-track" ref={trackRef} onScroll={updateArrows}>
            <article className="act-card">
              <div className="act-card-img act-card-img--flyer">
                <img
                  src={ladiesQuranImg}
                  alt="Ladies Monthly Quran Study flyer: virtual meetings on Sundays, November 15th, December 6th and January 10th"
                  loading="lazy"
                />
                <div className="act-card-tags">
                  <span className="act-card-tag">Virtual</span>
                  <span className="act-card-tag act-card-tag--region">Ladies Only</span>
                </div>
              </div>
              <div className="act-card-body">
                <h3 className="act-card-title">Ladies Monthly Quran Study</h3>
                <p className="act-card-desc">
                  Monthly Sundays on Zoom, 3:30–5:30 pm ET. All are welcome.
                </p>
                    <a
                  className="act-card-link"
                  href={LADIES_QURAN_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join →
                </a>
              </div>
            </article>

            <article className="act-card">
              <div className="act-card-img">
                <img src={exerciseImg} alt="Smiling woman in hijab doing a yoga tree pose at home with a laptop on her mat" loading="lazy" style={{ objectPosition: 'center 30%' }} />
                <a
                  className="act-card-credit"
                  href="https://www.magnific.com/free-photo/home-sport-muslim-women-smiling-arabic-girl-hijab-practicing-online-yoga-watching-video-tutorial-laptop-excersising-living-room_15321538.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Image by magnific
                </a>
                <div className="act-card-tags">
                  <span className="act-card-tag">Virtual</span>
                </div>
              </div>
              <div className="act-card-body">
                <h3 className="act-card-title">Virtual Exercise Group</h3>
                <p className="act-card-desc">
                  Stay active with sisters who support your wellness journey — from wherever you are.
                </p>
                <Link className="act-card-link" to="/contact">Connect with us →</Link>
              </div>
            </article>

            <article className="act-card">
              <div className="act-card-img">
                <img src={eventsImg} alt="Laptop showing a video call full of participants, next to a coffee mug" loading="lazy" />
                <div className="act-card-tags">
                  <span className="act-card-tag">Virtual</span>
                  <span className="act-card-tag act-card-tag--region">Virginia Region</span>
                </div>
              </div>
              <div className="act-card-body">
                <h3 className="act-card-title">Virtual Events</h3>
                <p className="act-card-desc">
                  The Virginia region hosts a variety of virtual events throughout the year. Connect to find out what's coming up.
                </p>
                <Link className="act-card-link" to="/contact">Connect with us →</Link>
              </div>
            </article>

            <article className="act-card">
              <div className="act-card-img">
                <img src={bookclubImg} alt="A row of well-read books standing on their edges" loading="lazy" />
                <div className="act-card-tags">
                  <span className="act-card-tag">Virtual</span>
                </div>
              </div>
              <div className="act-card-body">
                <h3 className="act-card-title">Virtual Book Club</h3>
                <p className="act-card-desc">
                  Read and reflect together around meaningful books — from healing and growth to faith and community.
                </p>
                <Link className="act-card-link" to="/contact">Connect with us →</Link>
              </div>
            </article>

            <article className="act-card">
              <div className="act-card-img">
                <img src={breakfastImg} alt="Muslim women sharing breakfast together" loading="lazy" />
                <div className="act-card-tags">
                  <span className="act-card-tag">In Person</span>
                  <span className="act-card-tag act-card-tag--region">Florida Region</span>
                </div>
              </div>
              <div className="act-card-body">
                <h3 className="act-card-title">Monthly Breakfast</h3>
                <p className="act-card-desc">
                  The Florida region gathers the first Monday of every month for breakfast and in-person connection. All are welcome.
                </p>
                <Link className="act-card-link" to="/contact">Connect with us →</Link>
              </div>
            </article>

          </div>
          <button
            type="button"
            className="act-carousel-btn act-carousel-btn--next"
            onClick={() => scrollCards(1)}
            disabled={atEnd}
            aria-label="Next activities"
          >
            ›
          </button>
        </section>
      </div>
    </main>
  )
}
