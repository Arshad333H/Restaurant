'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Theme = 'light' | 'dark'

export default function SmartCapsuleNavbar() {
  const pathname = usePathname()
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Theme Toggle State Engine
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    }
    return 'dark'
  })

  // Theme Sync effect
  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [theme])

  // Scroll visibility interaction tracking
  useEffect(() => {
    if (typeof window === 'undefined') return

    setLastScrollY(window.scrollY)

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY < 10) {
        setIsVisible(true)
        setLastScrollY(currentScrollY)
        return
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false) 
        setMobileMenuOpen(false)
      } else {
        setIsVisible(true) 
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const navItems = [
    { 
      label: 'Menu', 
      href: '/menu', 
      svg: (cls: string) => (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
      )
    },
    { 
      label: 'Story', 
      href: '/about', 
      svg: (cls: string) => (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
      )
    },
    { 
      label: 'Boutiques', 
      href: '/locations', 
      svg: (cls: string) => (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      )
    },
    { 
      label: 'Careers', 
      href: '/careers', 
      svg: (cls: string) => (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
      )
    },
    { 
      label: 'Inquire', 
      href: '/contact', 
      svg: (cls: string) => (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      )
    },
  ]

  return (
    <>
      <div 
        className={`fixed top-6 left-0 right-0 z-50 mx-auto max-w-5xl px-4 transition-all duration-300 ease-in-out ${
          isVisible ? 'translate-y-0 opacity-100' : '-translate-y-28 opacity-0 pointer-events-none'
        }`}
      >
        <header className="relative w-full bg-white/80 dark:bg-zinc-950/70 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/60 rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] px-3 py-2.5 flex items-center justify-between transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700/80">
          
          {/* Logo Branding */}
          <Link href="/" className="flex items-center gap-2 pl-4 group">
            <div className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-800 dark:text-zinc-200 group-hover:text-black dark:group-hover:text-white transition-colors duration-200">
              Flame<span className="text-orange-500 font-normal">.</span>Spice
            </span>
          </Link>

          {/* Desktop Navigation Link Nodes */}
          <nav className="hidden lg:flex items-center gap-1 bg-zinc-100/80 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/30 p-1 rounded-full relative">
            {navItems.map((item) => {
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-medium tracking-wide uppercase transition-all duration-200 z-10 ${
                    isActive ? 'text-white dark:text-zinc-950 font-bold' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'
                  }`}
                >
                  {item.svg("h-3.5 w-3.5")}
                  <span>{item.label}</span>
                  
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 dark:from-orange-400 dark:to-amber-500 rounded-full -z-10 shadow-[0_4px_12px_rgba(249,115,22,0.25)]" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Configuration Utilities Deck */}
          <div className="flex items-center gap-2">
            
            {/* Inline Premium Theme Toggle Element */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 p-0.5 rounded-full">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`p-1.5 rounded-full transition-all duration-200 ${theme === 'light' ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600'}`}
                aria-label="Light Mode"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`p-1.5 rounded-full transition-all duration-200 ${theme === 'dark' ? 'bg-zinc-800 text-orange-400 shadow-sm' : 'text-zinc-500 hover:text-zinc-400'}`}
                aria-label="Dark Mode"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
              </button>
            </div>

            {/* Shopping Bag Container */}
            <Link 
              href="/cart" 
              aria-label="Shopping Bag"
              className="relative h-10 w-10 rounded-full flex items-center justify-center bg-zinc-100/80 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/40 transition-all duration-200"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-orange-500 text-white font-mono text-[9px] font-bold flex items-center justify-center scale-90">
                2
              </span>
            </Link>

            {/* CTA Reservation Button */}
            <Link 
              href="/menu" 
              className="hidden sm:inline-flex items-center justify-center px-5 h-10 bg-zinc-900 dark:bg-zinc-100 hover:bg-black dark:hover:bg-white text-white dark:text-zinc-950 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              Reserve Table
            </Link>

            {/* Mobile Interaction Toggle Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu Panel"
              className="lg:hidden h-10 w-10 rounded-full flex items-center justify-center bg-zinc-100/80 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-800/40 hover:text-black dark:hover:text-white transition-all duration-200"
            >
              {mobileMenuOpen ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              ) : (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              )}
            </button>
          </div>
        </header>

        {/* Mobile Dropdown Panel Sheet Card */}
        <div 
          className={`absolute left-0 right-0 mt-3 p-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl border border-zinc-200 dark:border-zinc-800/80 rounded-3xl transition-all duration-300 ease-out lg:hidden shadow-xl ${
            mobileMenuOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex flex-col items-start p-4 rounded-xl border transition-all duration-200 ${
                    isActive 
                      ? 'bg-zinc-100 dark:bg-zinc-900 border-orange-500/30 text-orange-600 dark:text-orange-400 font-semibold' 
                      : 'bg-zinc-50/50 dark:bg-zinc-900/40 border-zinc-200/60 dark:border-zinc-800/40 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/80'
                  }`}
                >
                  {item.svg("h-4 w-4 mb-2")}
                  <span className="text-xs uppercase font-semibold tracking-wider">{item.label}</span>
                </Link>
              )
            })}
          </div>
          
          <Link 
            href="/menu" 
            onClick={() => setMobileMenuOpen(false)}
            className="w-full h-12 flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold uppercase tracking-widest shadow-md hover:opacity-95 transition-opacity"
          >
            Reserve Table
          </Link>
        </div>
      </div>
    </>
  )
}