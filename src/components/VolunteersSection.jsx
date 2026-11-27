import aziRosliImage from '../assets/azi rosli.jpeg'
import './volunteers-section.css'

const volunteers = [
  {
    key: 'azi-rosli',
    name: 'Azi Rosli',
    quote: 'I enjoy volunteering with Care2Elevate because I genuinely value the people and the heart behind the organization. The leadership is open-minded, approachable, and generous in sharing their knowledge, experience, and wisdom. That creates an environment where volunteers feel supported, valued, and encouraged to grow. There is something incredibly powerful about creating spaces where women can meet new people, build meaningful friendships, share their experiences, and support one another through life\'s challenges.',
    photo: aziRosliImage,
    featured: true,
  },
]

export default function VolunteersSection({ id = 'volunteers' }) {
  return (
    <section id={id} className="vol-page">
      {/* Volunteer spotlights */}
      <div className="vol-spotlights">
        <div className="vol-spotlights-grid">
          {volunteers.filter(v => v.featured).map(v => (
            <article key={v.key} className="vol-card vol-card--featured">
              <div className="vol-card-photo">
                {v.photo
                  ? <img src={v.photo} alt={v.name} loading="lazy" />
                  : 'Photo'}
              </div>
              <div className="vol-card-body">
                <p className="vol-card-name">{v.name}</p>
                <p className="vol-card-quote">"{v.quote}"</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
