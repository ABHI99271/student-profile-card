import { useState, useEffect } from 'react'
import './StudentCard.css'

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
}

function StudentCard({ student, forceState, isFavorite, onToggleFavorite, accentColor, index }) {
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (forceState !== undefined) setShowDetails(forceState)
  }, [forceState])

  const toggleDetails = () => setShowDetails((prev) => !prev)

  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    onToggleFavorite(student.id)
  }

  return (
    <div className="badge" style={{ '--i': index }}>
      <div className={`badge-inner ${showDetails ? 'is-flipped' : ''}`}>
        <div className="badge-face badge-front" style={{ borderTopColor: accentColor }}>
          <button
            className={isFavorite ? 'fav-star active' : 'fav-star'}
            onClick={handleFavoriteClick}
            aria-label="Toggle favorite"
          >
            {isFavorite ? '★' : '☆'}
          </button>

          <div className="badge-avatar" style={{ background: student.color }}>
            {initials(student.name)}
          </div>
          <h3 className="badge-name">{student.name}</h3>
          <p className="badge-course" style={{ color: accentColor }}>
            {student.course}
          </p>
          <p className="badge-year">{student.year}</p>

          <button className="badge-btn" onClick={toggleDetails}>
            View details
          </button>
        </div>

        <div className="badge-face badge-back" style={{ borderTopColor: accentColor }}>
          <p className="badge-label">Roll number</p>
          <p className="badge-roll">{student.rollNumber}</p>

          <p className="badge-label">Email</p>
          <p className="badge-value">{student.email}</p>

          <p className="badge-label">Skills</p>
          <ul className="badge-skills">
            {student.skills.map((skill) => (
              <li key={skill} className="skill-pin">
                {skill}
              </li>
            ))}
          </ul>

          <button className="badge-btn badge-btn-back" onClick={toggleDetails}>
            Hide details
          </button>
        </div>
      </div>
    </div>
  )
}

export default StudentCard