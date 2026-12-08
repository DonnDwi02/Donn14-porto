import { useEffect, useRef, useState } from 'react'
import { Github, Menu, Moon, Sun, X } from 'lucide-react'
import { portfolio } from '../data'

const githubProfile = portfolio.links.github
const navigation = portfolio.navigation

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('donn14-theme') !== 'light')
  const pendingSectionRef = useRef<string | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('donn14-theme', darkMode ? 'dark' : 'light')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', portfolio.metadata.themeColors[darkMode ? 'dark' : 'light'])
  }, [darkMode])

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    const updateActiveSection = () => {
      const lastSection = sections[sections.length - 1]
      const isAtPageBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

      if (isAtPageBottom && lastSection) {
        pendingSectionRef.current = null
        setActiveSection(lastSection.id)
        return
      }

      const activeLine =
        (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0) + 32
      const pendingSection = pendingSectionRef.current
        ? document.getElementById(pendingSectionRef.current)
        : null

      if (pendingSection && pendingSection.getBoundingClientRect().top > activeLine) return
      pendingSectionRef.current = null

      const currentSections = sections.filter(
        (section) => section.getBoundingClientRect().top <= activeLine,
      )
      const currentSection = currentSections[currentSections.length - 1]

      if (currentSection) setActiveSection(currentSection.id)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <nav className="nav-shell page-width" aria-label={portfolio.ui.navigationLabel}>
        <a
          className="brand"
          href="#home"
          aria-label={portfolio.ui.homeLabel}
          onClick={() => setMenuOpen(false)}
        >
          {portfolio.name}<span className="brand-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? portfolio.ui.closeMenu : portfolio.ui.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div
          className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}
          id="primary-navigation"
        >
          <div className="nav-links">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
                onClick={() => {
                  const sectionId = item.href.slice(1)
                  const target = document.getElementById(sectionId)
                  const activeLine =
                    (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0) +
                    32

                  setActiveSection(sectionId)
                  pendingSectionRef.current =
                    target && target.getBoundingClientRect().top > activeLine ? sectionId : null
                  setMenuOpen(false)
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            className="nav-github"
            href={githubProfile}
            target="_blank"
            rel="noreferrer"
            aria-label={portfolio.ui.githubLabel}
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={darkMode ? portfolio.ui.lightTheme : portfolio.ui.darkTheme}
            aria-pressed={darkMode}
            onClick={() => setDarkMode((mode) => !mode)}
          >
            {darkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
