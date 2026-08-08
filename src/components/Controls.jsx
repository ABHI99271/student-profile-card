import './Controls.css'

function Controls({
    query,
    onQueryChange,
    courseFilter,
    onCourseChange,
    courses,
    sortBy,
    onSortChange,
    viewMode,
    onViewModeChange,
    favoritesOnly,
    onFavoritesOnlyChange,
    theme,
    onThemeToggle,
    allSkills,
    selectedSkills,
    onSkillToggle
}) {
    return (
        <div className="controls-wrap">
            <div className="controls-row">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name, roll number or skill"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                />

                <select className="ctl-select" value={courseFilter} onChange={(e) => onCourseChange(e.target.value)}>
                    {courses.map((course) => (
                        <option key={course} value={course}>
                            {course}
                        </option>
                    ))}
                </select>

                <select className="ctl-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
                    <option value="name">Sort: Name</option>
                    <option value="roll">Sort: Roll number</option>
                    <option value="course">Sort: Course</option>
                </select>

                <div className="view-toggle">
                    <button
                        className={viewMode === 'grid' ? 'view-btn active' : 'view-btn'}
                        onClick={() => onViewModeChange('grid')}
                        aria-label="Grid view"
                    >
                        Grid
                    </button>
                    <button
                        className={viewMode === 'list' ? 'view-btn active' : 'view-btn'}
                        onClick={() => onViewModeChange('list')}
                        aria-label="List view"
                    >
                        List
                    </button>
                </div>

                <button
                    className={favoritesOnly ? 'fav-toggle active' : 'fav-toggle'}
                    onClick={() => onFavoritesOnlyChange(!favoritesOnly)}
                >
                    {favoritesOnly ? '★ Favorites' : '☆ Favorites'}
                </button>

                <button className="theme-toggle" onClick={onThemeToggle}>
                    {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </button>
            </div>

            {allSkills.length > 0 && (
                <div className="skill-chip-row">
                    {allSkills.map((skill) => (
                        <button
                            key={skill}
                            className={selectedSkills.includes(skill) ? 'skill-chip active' : 'skill-chip'}
                            onClick={() => onSkillToggle(skill)}
                        >
                            {skill}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Controls