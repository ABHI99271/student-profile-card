// Deterministic accent color per course so the same department always
// gets the same stripe/badge color across the whole app.
const palette = ['#2f6b4f', '#3568a8', '#a8562e', '#7a4fb0', '#b8862b', '#c0483c']

export function courseColor(course, courseList) {
    const index = courseList.indexOf(course)
    return palette[index % palette.length]
}