import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { portfolio } from './data'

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
    if (!element || visible) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [visible])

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
  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <p className="hero-greeting">{portfolio.profile.greeting}</p>
        <h1>{portfolio.name}</h1>
        <p className="hero-role">{portfolio.profile.headline}</p>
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
          loading="eager"
          fetchPriority="high"
        />
        <figcaption className="profile-badges">
          {portfolio.profile.badges.map(({ label, icon: Icon }) => (
            <span className="profile-badge" key={label}><Icon size={16} />{label}</span>
          ))}
        </figcaption>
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
            <img className="about-image" src={portfolio.profile.image} alt={portfolio.profile.imageAlt} width="256" height="256" loading="lazy" />
            <div className="about-copy">
              {portfolio.about.items.map((item) => (
                <article className="about-block" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
              <div className="about-details">
                <h3>{portfolio.profile.fullName}</h3>
                <p>{portfolio.profile.intro}</p>
              </div>
            </div>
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

function Projects() {
  const [technology, setTechnology] = useState(portfolio.ui.allProjects)
  const [selectedProject, setSelectedProject] = useState<(typeof portfolio.projects.items)[number] | null>(null)
  const projectTriggerRef = useRef<HTMLAnchorElement | null>(null)
  const modalRef = useRef<HTMLElement | null>(null)
  const technologies = [portfolio.ui.allProjects, ...new Set(portfolio.projects.items.flatMap((project) => project.technologies))]
  const projects = portfolio.projects.items.filter((project) => technology === portfolio.ui.allProjects || project.technologies.includes(technology))

  useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    const closeButton = modalRef.current?.querySelector<HTMLButtonElement>('button')
    closeButton?.focus()
    document.body.style.overflow = 'hidden'

    const handleModalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleModalKeyDown)
    return () => {
      document.removeEventListener('keydown', handleModalKeyDown)
      document.body.style.overflow = previousOverflow
      projectTriggerRef.current?.focus()
    }
  }, [selectedProject])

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
              href="#project-detail"
              onClick={(event) => {
                event.preventDefault()
                projectTriggerRef.current = event.currentTarget
                setSelectedProject(project)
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
                <a className="project-link" href="#project-detail" onClick={(event) => { event.preventDefault(); projectTriggerRef.current = event.currentTarget; setSelectedProject(project) }}>
                  {portfolio.ui.projectDetails} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="project-open" href={project.url} target="_blank" rel="noreferrer" aria-label={`${portfolio.ui.viewProject}: ${project.title}`}>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>)}</div>
          {selectedProject && (
            <div
              className="project-modal-backdrop"
              role="presentation"
              onClick={() => setSelectedProject(null)}
            >
              <section
                ref={modalRef}
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  className="modal-close"
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={portfolio.ui.closeDetailLabel}
                >
                  {portfolio.ui.closeDetail}
                </button>
                <h3 id="project-modal-title">{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>
                <p>{selectedProject.role}</p>
                <p>
                  {portfolio.ui.technology}: {selectedProject.technologies.join(', ')}
                </p>
                <a href={selectedProject.url} target="_blank" rel="noreferrer">
                  {portfolio.ui.openProject} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </section>
            </div>
          )}

        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [emailCopied, setEmailCopied] = useState(false)
  const [emailCopyFailed, setEmailCopyFailed] = useState(false)

  const copyEmail = async (email: string) => {
    try {
      if (!navigator.clipboard?.writeText) {
        setEmailCopied(false)
        setEmailCopyFailed(true)
        return
      }

      await navigator.clipboard.writeText(email)
      setEmailCopied(true)
      setEmailCopyFailed(false)
    } catch {
      setEmailCopied(false)
      setEmailCopyFailed(true)
    }
  }

  return (
    <section className="contact-section section-space" id="contact">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.contacts.section} />
          <div className="contact-layout">
            <a
              className="contact-map"
              href={portfolio.contacts.mapHref}
              target="_blank"
              rel="noreferrer"
              aria-label={portfolio.contacts.mapLinkLabel}
            >
              <span className="map-road map-road-one" /><span className="map-road map-road-two" />
              <span className="map-road map-road-three" /><span className="map-road map-road-four" />
              <span className="map-marker"><MapPin size={18} /></span>
              <span className="map-label">
                {portfolio.contacts.mapLabel} <ArrowUpRight size={12} aria-hidden="true" />
              </span>
            </a>
            <div className="contact-links">
              {portfolio.contacts.links.map(({
                label,
                value,
                href,
                icon: Icon,
                external,
                variant,
                ariaLabel,
              }) => {
                const isEmail = href.startsWith('mailto:')
                const contactLink = (
                  <a
                    key={label}
                    className={[
                      external && 'contact-link-external',
                      isEmail && 'contact-link-email',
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
                      {isEmail ? (
                        <span className="contact-email-address">{value}</span>
                      ) : (
                        value
                      )}
                    </span>
                    {external && <ArrowUpRight size={16} aria-hidden="true" />}
                  </a>
                )

                if (!isEmail) return contactLink

                return (
                  <div className="contact-entry-copy" key={label}>
                    {contactLink}
                    <button
                      className="copy-email"
                      type="button"
                      aria-label={portfolio.ui.copyEmail}
                      onClick={() => void copyEmail(value)}
                    >
                      {emailCopied ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                      <span>
                        {emailCopied
                          ? portfolio.ui.copiedEmailButton
                          : portfolio.ui.copyEmailButton}
                      </span>
                    </button>
                    <span className="copy-email-status" role="status" aria-live="polite">
                      {emailCopyFailed
                        ? portfolio.ui.copyEmailFailed
                        : emailCopied
                          ? portfolio.ui.copiedEmail
                          : ''}
                    </span>
                  </div>
                )
              })}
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
  useEffect(() => {
    document.title = portfolio.metadata.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', portfolio.metadata.description)
  }, [])

  return (
    <>
      <a
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-3 focus:text-white"
        href="#main-content"
      >
        {portfolio.ui.skipLink}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
