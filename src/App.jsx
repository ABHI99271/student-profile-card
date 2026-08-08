import { useMemo, useState, useEffect } from 'react'
import students from './data/students.js'
import { courseColor } from './data/courseColors.js'
import useLocalStorage from './hooks/useLocalStorage.js'
import StatsBar from './components/StatsBar.jsx'
import Controls from './components/Controls.jsx'
import StudentCard from './components/StudentCard.jsx'
import StudentRow from './components/StudentRow.jsx'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [courseFilter, setCourseFilter] = useState('All')
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')
  const [expandAll, setExpandAll] = useState(undefined)
  const [selectedSkills, setSelectedSkills] = useState([])

  const [favorites, setFavorites] = useLocalStorage('student-directory-favorites', [])
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [theme, setTheme] = useLocalStorage('student-directory-theme', 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const courses = useMemo(() => ['All', ...new Set(students.map((s) => s.course))], [])

  const allSkills = useMemo(() => {
    const set = new Set()
    students.forEach((s) => s.skills.forEach((skill) => set.add(skill)))
    return [...set].sort()
  }, [])

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]))
  }

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase()

    let result = students.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.skills.some((skill) => skill.toLowerCase().includes(q))
      const matchesCourse = courseFilter === 'All' || s.course === courseFilter
      const matchesSkills = selectedSkills.length === 0 || selectedSkills.some((skill) => s.skills.includes(skill))
      const matchesFavorite = !favoritesOnly || favorites.includes(s.id)
      return matchesQuery && matchesCourse && matchesSkills && matchesFavorite
    })

    result.sort((a, b) => {
      if (sortBy === 'roll') return a.rollNumber.localeCompare(b.rollNumber)
      if (sortBy === 'course') return a.course.localeCompare(b.course)
      return a.name.localeCompare(b.name)
    })

    return result
  }, [query, courseFilter, selectedSkills, favoritesOnly, favorites, sortBy])

  const topSkill = useMemo(() => {
    const counts = {}
    students.forEach((s) => s.skills.forEach((skill) => (counts[skill] = (counts[skill] || 0) + 1)))
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0]
  }, [])

  const toggleExpandAll = () => setExpandAll((prev) => (prev === true ? false : true))

  return (
    <div className="page">
      <header className="page-header">
        {/* <p className="eyebrow">Registrar's office &middot; Fall term</p> */}
        <h1>Student Profile Card Manager</h1>
        <p className="subtitle">
          Showing {filteredStudents.length} of {students.length} 
        </p>
      </header>

      <StatsBar
        total={students.length}
        courseCount={courses.length - 1}
        favoriteCount={favorites.length}
        topSkill={topSkill}
      />

      <Controls
        query={query}
        onQueryChange={setQuery}
        courseFilter={courseFilter}
        onCourseChange={setCourseFilter}
        courses={courses}
        sortBy={sortBy}
        onSortChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        favoritesOnly={favoritesOnly}
        onFavoritesOnlyChange={setFavoritesOnly}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        allSkills={allSkills}
        selectedSkills={selectedSkills}
        onSkillToggle={toggleSkill}
      />

      <div className="grid-toolbar">
        <button className="expand-btn" onClick={toggleExpandAll}>
          {expandAll ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      {filteredStudents.length === 0 ? (
        <p className="empty-state">No students match your filters.</p>
      ) : viewMode === 'grid' ? (
        <main className="card-grid">
          {filteredStudents.map((student, i) => (
            <StudentCard
              key={student.id}
              index={i}
              student={student}
              forceState={expandAll}
              isFavorite={favorites.includes(student.id)}
              onToggleFavorite={toggleFavorite}
              accentColor={courseColor(student.course, courses)}
            />
          ))}
        </main>
      ) : (
        <main className="row-list">
          {filteredStudents.map((student, i) => (
            <StudentRow
              key={student.id}
              index={i}
              student={student}
              forceState={expandAll}
              isFavorite={favorites.includes(student.id)}
              onToggleFavorite={toggleFavorite}
              accentColor={courseColor(student.course, courses)}
            />
          ))}
        </main>
      )}
    </div>
  )
}

export default App