import { useEffect, useState } from 'react'
import { portfolio } from './data/portfolio'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

function getTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* Storage may be unavailable. */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(getTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#151917' : '#F6F7F4')
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      try { if (localStorage.getItem('portfolio-theme')) return } catch { /* Follow system. */ }
      setTheme(media.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Theme still works for this visit. */ }
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar data={portfolio} theme={theme} onToggleTheme={toggleTheme} />
    <main id="main">
      <Hero data={portfolio} />
      <About data={portfolio} />
      <Projects projects={portfolio.projects} />
      <Skills skills={portfolio.skills} />
      <Achievements achievements={portfolio.achievements} />
      <Certifications certifications={portfolio.certifications} />
      <Contact data={portfolio} />
    </main>
    <Footer data={portfolio} />
  </>
}
