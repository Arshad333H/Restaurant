'use client'

import { useState, useEffect } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle(): JSX.Element {
  // Safe initialization checking for localStorage availability
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
    }
    return 'dark'
  })

  useEffect(() => {
    const root: HTMLElement = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [theme])

  return (
    <div className="inline-flex items-center gap-1 bg-zinc-950 dark:bg-zinc-900 border border-zinc-900 p-1.5 rounded-xl shadow-inner">
      {/* Light Button */}
      <button
        type="button"
        onClick={() => setTheme('light')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
          theme === 'light'
            ? 'bg-white text-zinc-950 font-bold shadow-md'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
        <span>Light</span>
      </button>

      {/* Dark Button */}
      <button
        type="button"
        onClick={() => setTheme('dark')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-zinc-800 text-orange-500 font-bold border border-zinc-700/50'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
        <span>Dark</span>
      </button>
    </div>
  )
}