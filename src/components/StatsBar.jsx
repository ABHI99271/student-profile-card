import './StatsBar.css'

function StatsBar({ total, courseCount, favoriteCount, topSkill }) {
    const stats = [
        { label: 'Students', value: total },
        { label: 'Departments', value: courseCount },
        { label: 'Favorited', value: favoriteCount },
        { label: 'Top skill', value: topSkill || '—' }
    ]

    return (
        <div className="stats-bar">
            {stats.map((stat) => (
                <div className="stat-tile" key={stat.label}>
                    <p className="stat-value">{stat.value}</p>
                    <p className="stat-label">{stat.label}</p>
                </div>
            ))}
        </div>
    )
}

export default StatsBar