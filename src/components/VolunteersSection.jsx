import aziRosliImage from '../assets/azi rosli.jpeg'
import './board-of-advisors-section.css'
import './volunteers-section.css'

const volunteers = [
  {
    key: 'azi-rosli',
    name: 'Azi Rosli',
    quote: 'I enjoy volunteering with Care2Elevate because I genuinely value the people and the heart behind the organization. The leadership is open-minded, approachable, and generous in sharing their knowledge, experience, and wisdom. That creates an environment where volunteers feel supported, valued, and encouraged to grow. There is something incredibly powerful about creating spaces where women can meet new people, build meaningful friendships, share their experiences, and support one another through life\'s challenges.',
    photo: aziRosliImage,
  },
]

// Same card style as the Board of Advisors tab
export default function VolunteersSection({ id = 'volunteers' }) {
  return (
    <section id={id} className="wwa-team">
      <h2 className="wwa-team-label">Our Volunteers</h2>
      <div className="vol-grid">
        {volunteers.map((v) => (
          <article key={v.key} className="wwa-team-card">
            <div className="wwa-team-photo">
              <img src={v.photo} alt={`Portrait of ${v.name}`} width="140" height="140" loading="lazy" />
            </div>
            <div className="wwa-team-body">
              <h3 className="wwa-team-name">{v.name}</h3>
              <p className="wwa-team-role">Volunteer</p>
              <blockquote className="vol-quote">
                <p>&ldquo;{v.quote}&rdquo;</p>
              </blockquote>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
