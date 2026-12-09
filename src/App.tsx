import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { portfolio } from './data'
import { ProjectDetail } from './components/ProjectDetail'
import { AboutTicker } from './components/AboutTicker'
import { LoadingScreen } from './components/LoadingScreen'

function getProjectIdFromLocation() {
  const projectId = new URLSearchParams(window.location.search).get('project')
  return portfolio.projects.items.some((project) => project.id === projectId) ? projectId : null
}

function PortfolioHome({ onOpenProject }: { onOpenProject: (projectId: string) => void }) {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <AboutTicker />
        <Experience />
        <Journey />
        <Skills />
        <FunFacts />
        <Projects onOpenProject={onOpenProject} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

const githubProfile = portfolio.links.github
const navigation = portfolio.navigation

function Reveal({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    () =>
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal${visible ? ' reveal-visible' : ''}${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  )
}

function Navbar() {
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

function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string
  label: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading">
      <div className="section-label">
        <span>{number}</span>
        <span>{label}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Hero() {
  const headline = portfolio.profile.headline
  const [typedHeadline, setTypedHeadline] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? headline : '',
  )
  const [deletingHeadline, setDeletingHeadline] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    if (!deletingHeadline && typedHeadline === headline) {
      const pause = window.setTimeout(() => setDeletingHeadline(true), 1400)
      return () => window.clearTimeout(pause)
    }

    const nextCharacterCount = deletingHeadline
      ? Math.max(0, Array.from(typedHeadline).length - 1)
      : Math.min(Array.from(headline).length, Array.from(typedHeadline).length + 1)
    const timeout = window.setTimeout(() => {
      setTypedHeadline(Array.from(deletingHeadline ? typedHeadline : headline).slice(0, nextCharacterCount).join(''))
      if (deletingHeadline && nextCharacterCount === 0) setDeletingHeadline(false)
    }, deletingHeadline ? 48 : 82)

    return () => window.clearTimeout(timeout)
  }, [deletingHeadline, headline, typedHeadline])

  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <p className="hero-greeting">{portfolio.profile.greeting}</p>
        <h1>{portfolio.name}</h1>
        <p className="hero-role" aria-label={headline}>
          <span aria-hidden="true">{typedHeadline}</span>
          <span className="hero-role-cursor" aria-hidden="true" />
        </p>
        <p className="hero-intro">{portfolio.profile.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {portfolio.profile.viewProjects} <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#contact">
            {portfolio.profile.contact} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-social">
          <span>{portfolio.ui.connectLabel}</span>
          {portfolio.profile.socialLinks.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <figure className="profile-panel">
        <img
          className="profile-image"
          src={portfolio.profile.image}
          alt={portfolio.profile.imageAlt}
          width="256"
          height="256"
        />
      </figure>
    </section>
  )
}

function About() {
  return (
    <section className="about-section section-space" id="about">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.about.section} />
          <div className="about-layout">
            <figure className="about-image-frame">
              <img className="about-image" src={portfolio.profile.image} alt={portfolio.profile.imageAlt} width="256" height="256" loading="lazy" />
            </figure>
            <div className="about-copy">
              {portfolio.about.items.map((item) => (
                <article className="about-block" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
              <div className="about-details">
                <h3>Detail Pribadi</h3>
                <dl className="personal-details-grid">
                  {portfolio.about.personalDetails.map(({ label, value }) => (
                    <div className="personal-detail" key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

        </Reveal>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="journey-section section-space" id="experience">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.experience.section} />
          <div className="timeline">
            {portfolio.experience.entries.map((item) => (
              <article className="timeline-entry" key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="journey-section section-space" id="journey">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.journey.section} />
          <div className="timeline">
            {portfolio.journey.entries.map((item) => (
              <article className="timeline-entry" key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.technologies.length > 0 && (
                    <ul className="timeline-tags" aria-label={portfolio.ui.technologiesLabel}>
                      {item.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type SkillItem = (typeof portfolio.skills.groups)[number]['items'][number]

function SkillGroup({
  title,
  description,
  items,
}: {
  title: string
  description: string
  items: SkillItem[]
}) {
  return (
    <article className="skill-group">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="skill-grid">
        {items.map(({ name, icon: Icon }) => (
          <div className="skill-item" key={name} title={name}>
            <span className="skill-icon" aria-hidden="true">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <span className="skill-name">{name}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

function Skills() {
  return (
    <section className="skills-section section-space" id="skills">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.skills.section} />
          <div className="skills-layout">
            {portfolio.skills.groups.map((group) => (
              <SkillGroup key={group.title} {...group} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FunFacts() {
  const facts = portfolio.funFacts
  const collections = [facts.hobbies, facts.games, facts.music, facts.screen]

  return (
    <section className="fun-facts-section section-space" id="fun-facts">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...facts.section} />
          <div className="fun-facts-grid">
            <article className="fun-fact-card fun-fact-career">
              <span className="fun-fact-index">01</span>
              <h3>{facts.career.title}</h3>
              <p>{facts.career.text}</p>
            </article>
            {collections.map((fact, index) => (
              <article className="fun-fact-card" key={fact.title}>
                <span className="fun-fact-index">0{index + 2}</span>
                <h3>{fact.title}</h3>
                {fact.title === facts.games.title && <p>{facts.games.text}</p>}
                <ol>
                  {fact.items.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Projects({ onOpenProject }: { onOpenProject: (projectId: string) => void }) {
  const [technology, setTechnology] = useState(portfolio.ui.allProjects)
  const technologies = [portfolio.ui.allProjects, ...new Set(portfolio.projects.items.flatMap((project) => project.technologies))]
  const projects = portfolio.projects.items.filter((project) => technology === portfolio.ui.allProjects || project.technologies.includes(technology))

  return (
    <section className="projects-section section-space" id="projects">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.projects.section} />
          <div className="project-filters" aria-label={portfolio.ui.projectFiltersLabel}>
            {technologies.map((item) => <button key={item} type="button" aria-pressed={technology === item} onClick={() => setTechnology(item)}>{item}</button>)}
          </div>
          <div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.id}>
            <a
              className="project-preview project-image-preview"
              href={`?project=${encodeURIComponent(project.id)}`}
              onClick={(event) => {
                event.preventDefault()
                onOpenProject(project.id)
              }}
              aria-label={portfolio.ui.projectDetailLabel(project.title)}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                decoding="async"
                loading="lazy"
              />
            </a>

            <div className="project-description">
              <h3>{project.title}</h3>
              <div className="project-tags" aria-label={portfolio.ui.technologiesLabel}>
                {project.technologies.map((item) => <span key={item}>{item}</span>)}
              </div>
              <p className="project-copy">{project.description}</p>
              <div className="project-card-actions">
                <a className="project-link" href={`?project=${encodeURIComponent(project.id)}`} onClick={(event) => { event.preventDefault(); onOpenProject(project.id) }}>
                  {portfolio.ui.projectDetails} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="project-open" href={project.url} target="_blank" rel="noreferrer" aria-label={`${portfolio.ui.viewProject}: ${project.title}`}>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>)}</div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section section-space" id="contact">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.contacts.section} />
          <div className="contact-layout">
            <div className="contact-links">
              {portfolio.contacts.links.map(({
                label,
                value,
                href,
                icon: Icon,
                external,
                variant,
                ariaLabel,
              }) => (
                <a
                  key={label}
                  className={[
                    external && 'contact-link-external',
                    variant === 'whatsapp' && 'contact-whatsapp',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={ariaLabel}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>
                    <small>{label}</small>
                    {value}
                  </span>
                  {external && <ArrowUpRight size={16} aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <a className="footer-brand" href="#home" aria-label={portfolio.ui.backToTop}>
          {portfolio.name.slice(0, -2)}<span>{portfolio.name.slice(-2)}</span>
        </a>
        <p>{portfolio.ui.footerTagline}</p>
        <div className="footer-right">
          <span>{portfolio.ui.copyright} {new Date().getFullYear()} {portfolio.name}</span>
          <a href={githubProfile} target="_blank" rel="noreferrer" aria-label={portfolio.ui.githubLabel}>
            <Github size={15} aria-hidden="true" />
          </a>
          <a href="#home" aria-label={portfolio.ui.backToTop}>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [projectId, setProjectId] = useState(getProjectIdFromLocation)
  const selectedProject = portfolio.projects.items.find((project) => project.id === projectId) ?? null

  useEffect(() => {
    document.title = selectedProject
      ? `${selectedProject.title} — ${portfolio.name}`
      : portfolio.metadata.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', selectedProject?.description ?? portfolio.metadata.description)
  }, [selectedProject])

  useEffect(() => {
    const handlePopState = () => setProjectId(getProjectIdFromLocation())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const openProject = (id: string) => {
    const url = new URL(window.location.href)
    url.searchParams.set('project', id)
    url.hash = ''
    window.history.pushState({}, '', url)
    setProjectId(id)
    window.scrollTo(0, 0)
  }

  const backToProjects = () => {
    const url = new URL(window.location.href)
    url.searchParams.delete('project')
    url.hash = 'projects'
    window.history.replaceState({}, '', url)
    setProjectId(null)
    window.requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  return (
    <>
      <LoadingScreen />
      <a
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-3 focus:text-white"
        href="#main-content"
      >
        {portfolio.ui.skipLink}
      </a>
      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={backToProjects} />
      ) : (
        <PortfolioHome onOpenProject={openProject} />
      )}
    </>
  )
}
