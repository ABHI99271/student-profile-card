import { useState, useEffect } from 'react'

// Generic hook that behaves like useState but persists the value to
// localStorage, so favorites and theme survive a page refresh.
function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const stored = window.localStorage.getItem(key)
            return stored !== null ? JSON.parse(stored) : initialValue
        } catch {
            return initialValue
        }
    })

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value))
        } catch {
            // ignore write errors (e.g. private browsing storage limits)
        }
    }, [key, value])

    return [value, setValue]
}

export default useLocalStorage