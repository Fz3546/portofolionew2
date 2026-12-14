import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { translations } from '../data/translations'

const ThemeContext = createContext(null)

const readStoredValue = (key, fallback) => {
  try {
    return window.localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const stored = readStoredValue('faiz-theme', 'dark')
    return stored === 'light' ? 'light' : 'dark'
  })
  const [lang, setLang] = useState(() => {
    const stored = readStoredValue('faiz-lang', 'id')
    return stored === 'en' ? 'en' : 'id'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#09090e' : '#faf8f5')
    try {
      window.localStorage.setItem('faiz-theme', theme)
    } catch {
      /* storage may be unavailable in private mode */
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    try {
      window.localStorage.setItem('faiz-lang', lang)
    } catch {
      /* storage may be unavailable in private mode */
    }
  }, [lang])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const toggleLang = useCallback(() => {
    setLang((current) => (current === 'id' ? 'en' : 'id'))
  }, [])

  const value = useMemo(
    () => ({
      theme,
      lang,
      t: translations[lang],
      toggleTheme,
      toggleLang,
    }),
    [theme, lang, toggleTheme, toggleLang],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return context
}
