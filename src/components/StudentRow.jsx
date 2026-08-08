import { useState, useEffect } from 'react'
import './StudentRow.css'

function initials(name) {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
}

function StudentRow({ student, forceState, isFavorite, onToggleFavorite, accentColor, index }) {
    const [showDetails, setShowDetails] = useState(false)

    useEffect(() => {
        if (forceState !== undefined) setShowDetails(forceState)
    }, [forceState])

    return (
        <div className="row-card" style={{ '--i': index }}>
            <div className="row-summary" onClick={() => setShowDetails((prev) => !prev)}>
                <div className="row-avatar" style={{ background: student.color }}>
                    {initials(student.name)}
                </div>

                <div className="row-main">
                    <p className="row-name">{student.name}</p>
                    <p className="row-roll">{student.rollNumber}</p>
                </div>

                <span className="row-course" style={{ color: accentColor, borderColor: accentColor }}>
                    {student.course}
                </span>

                <button
                    className={isFavorite ? 'row-star active' : 'row-star'}
                    onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavorite(student.id)
                    }}
                    aria-label="Toggle favorite"
                >
                    {isFavorite ? '★' : '☆'}
                </button>

                <span className={`row-chevron ${showDetails ? 'open' : ''}`}>›</span>
            </div>

            {showDetails && (
                <div className="row-details">
                    <p className="row-label">Email</p>
                    <p className="row-value">{student.email}</p>
                    <p className="row-label">Skills</p>
                    <ul className="row-skills">
                        {student.skills.map((skill) => (
                            <li key={skill} className="skill-pin">
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default StudentRow