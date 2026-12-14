import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Globe2, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'projects' },
  { id: 'certificates', key: 'certificates' },
  { id: 'skills', key: 'skills' },
  { id: 'contact', key: 'contact' },
]

export default function Navbar() {
  const { t, theme, lang, toggleTheme, toggleLang } = useTheme()
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.32
      let current = NAV_ITEMS[0].id

      NAV_ITEMS.forEach(({ id }) => {
        const element = document.getElementById(id)
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = id
      })

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      if (nearBottom) current = 'contact'

      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [mobileOpen])

  const goTo = useCallback((id) => {
    const element = document.getElementById(id)
    if (!element) return
    const top = element.getBoundingClientRect().top + window.scrollY - 84
    window.scrollTo({ top, behavior: 'smooth' })
    setActive(id)
    setMobileOpen(false)
  }, [])

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-3 sm:px-5"
    >
      <nav
        aria-label="Main navigation"
        className="glass mx-auto flex h-[62px] max-w-6xl items-center gap-2 rounded-full px-3 shadow-panel sm:px-4"
      >
        <button
          type="button"
          onClick={() => goTo('home')}
          className="flex items-center gap-2 rounded-full pl-1 pr-3 transition-transform hover:scale-[1.02]"
          aria-label="Faiz Al Amirin — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-accent-soft font-serif text-sm font-bold text-accent">
            FA
          </span>
          <span className="hidden font-signature text-[27px] leading-none text-text sm:inline">
            Faiz
            <span className="text-gold">.</span>
          </span>
        </button>

        <div className="mx-auto hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map(({ id, key }) => {
            const isActive = active === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.13em] transition-colors duration-300 ${
                  isActive ? 'text-accent' : 'text-text3 hover:text-text'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-border-strong bg-accent-soft"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{t.nav[key]}</span>
              </button>
            )
          })}
        </div>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-button h-9 w-9"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-text2 transition-colors hover:border-accent hover:text-accent"
            aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
          >
            <Globe2 className="h-3.5 w-3.5" />
            {lang === 'id' ? 'ID' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="icon-button h-9 w-9 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 shadow-panel lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map(({ id, key }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => goTo(id)}
                  className={`rounded-2xl px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    active === id
                      ? 'border border-border-strong bg-accent-soft text-accent'
                      : 'border border-transparent text-text2 hover:bg-surface3 hover:text-text'
                  }`}
                >
                  {t.nav[key]}
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between rounded-2xl border border-border bg-surface2 px-4 py-2.5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-text3">
                {theme === 'dark' ? 'Dark' : 'Light'} · {lang.toUpperCase()}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="icon-button h-8 w-8"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex h-8 items-center rounded-full border border-border bg-surface px-2.5 font-mono text-[9px] uppercase tracking-wider text-text2"
                  aria-label="Toggle language"
                >
                  {lang === 'id' ? 'ID' : 'EN'}
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
