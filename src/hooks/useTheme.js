import { useEffect, useState } from 'react'

const themes = ['dark', 'light', 'emerald']

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  return localStorage.getItem('portfolio-theme') || 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const cycleTheme = () => {
    setTheme((current) => themes[(themes.indexOf(current) + 1) % themes.length])
  }

  return { theme, cycleTheme }
}
