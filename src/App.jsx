import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import Background from './components/Background'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ToolsRibbon from './components/ToolsRibbon'
import AboutLanyard from './components/AboutLanyard'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import SkillsGrid from './components/SkillsGrid'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ExperienceModal from './components/ExperienceModal'
import ProjectModal from './components/ProjectModal'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)

  const finishLoading = useCallback(() => setLoading(false), [])
  const closeModal = useCallback(() => setModal(null), [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  useEffect(() => {
    if (loading) window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [loading])

  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-clip">
        <Background />

        <AnimatePresence mode="wait">
          {loading ? <Preloader key="preloader" onComplete={finishLoading} /> : null}
        </AnimatePresence>

        {!loading ? (
          <>
            <ScrollProgress />
            <Navbar />
            <main className="relative z-10">
              <Hero />
              <ToolsRibbon />
              <AboutLanyard />
              <Experience onSelect={(item) => setModal({ type: 'experience', item })} />
              <Projects onSelect={(item) => setModal({ type: 'project', item })} />
              <Certificates />
              <SkillsGrid />
              <Contact />
            </main>
            <Footer />
          </>
        ) : null}

        <ExperienceModal
          data={modal?.type === 'experience' ? modal : null}
          onClose={closeModal}
        />
        <ProjectModal data={modal?.type === 'project' ? modal : null} onClose={closeModal} />
      </div>
    </ThemeProvider>
  )
}
