import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Clock3,
  Database,
  Github,
  Menu,
  Moon,
  PanelsTopLeft,
  Sparkles,
  Smartphone,
  Sun,
  X,
  Server,
  Wrench,
} from 'lucide-react'
import { portfolio } from './data'
import { AboutTicker } from './components/AboutTicker'
import { LoadingScreen } from './components/LoadingScreen'
import { contactBrandIcons, techBrandIcons } from './brandIcons'
import { Reveal } from './components/Reveal'
import { SectionHeading } from './components/SectionHeading'

const LazyProjectDetail = lazy(() => import('./components/ProjectDetail').then(({ ProjectDetail }) => ({ default: ProjectDetail })))
const LazyFunFacts = lazy(() => import('./components/FunFacts'))

const navClockFormatter = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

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
        <Suspense fallback={<div id="fun-facts" className="section-space" role="status">Memuat Fun Facts?</div>}>
          <LazyFunFacts />
        </Suspense>
        <Projects onOpenProject={onOpenProject} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

const githubProfile = portfolio.links.github
const navigation = portfolio.navigation

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('donn14-theme') !== 'light')
  const [now, setNow] = useState(() => new Date())
  const pendingSectionRef = useRef<string | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextDarkMode = !darkMode
    const root = document.documentElement
    const bounds = event.currentTarget.getBoundingClientRect()
    const originX = bounds.left + bounds.width / 2
    const originY = bounds.top + bounds.height / 2
    const radius = Math.hypot(
      Math.max(originX, window.innerWidth - originX),
      Math.max(originY, window.innerHeight - originY),
    )

    root.style.setProperty('--theme-origin-x', `${originX}px`)
    root.style.setProperty('--theme-origin-y', `${originY}px`)
    root.style.setProperty('--theme-reveal-radius', `${radius}px`)

    const viewTransitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => { finished: Promise<void> }
    }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReducedMotion && viewTransitionDocument.startViewTransition) {
      viewTransitionDocument.startViewTransition(() => setDarkMode(nextDarkMode))
    } else {
      setDarkMode(nextDarkMode)
    }
  }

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
      <div className="nav-row">
        <time className="nav-clock" dateTime={now.toISOString()} aria-label="Waktu lokal">
          <Clock3 size={13} aria-hidden="true" />
          {navClockFormatter.format(now)}
        </time>
        <nav className="nav-shell" aria-label={portfolio.ui.navigationLabel}>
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
            onClick={toggleTheme}
          >
            {darkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </div>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const headline = portfolio.profile.headline
  const [photoTilt, setPhotoTilt] = useState({ x: 0, y: 0 })
  const [typedHeadline, setTypedHeadline] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? headline : '',
  )
  const [deletingHeadline, setDeletingHeadline] = useState(false)

  const movePhoto = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    setPhotoTilt({ x: (0.5 - y) * 9, y: (x - 0.5) * 9 })
  }

  const resetPhoto = () => setPhotoTilt({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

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

      <figure className="profile-panel" onPointerMove={movePhoto} onPointerLeave={resetPhoto}>
        <div className="profile-orbit-system" aria-hidden="true">
          <span className="profile-orbit-path" />
          <svg className="profile-orbit-body orbit-moon" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="orbit-moon-surface" cx="34%" cy="27%" r="72%">
                <stop offset="0" stopColor="#fffdf4" />
                <stop offset=".55" stopColor="#d5d9e4" />
                <stop offset="1" stopColor="#737b90" />
              </radialGradient>
              <filter id="orbit-moon-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
              <clipPath id="orbit-moon-clip"><circle cx="50" cy="50" r="33" /></clipPath>
            </defs>
            <circle cx="50" cy="50" r="38" fill="#d7deff" opacity=".52" filter="url(#orbit-moon-glow)" />
            <circle cx="50" cy="50" r="33" fill="url(#orbit-moon-surface)" />
            <g clipPath="url(#orbit-moon-clip)" fill="none" stroke="#555e73" strokeOpacity=".32">
              <circle cx="38" cy="36" r="5" strokeWidth="2" />
              <circle cx="61" cy="42" r="7" strokeWidth="2.5" />
              <circle cx="43" cy="59" r="9" strokeWidth="2.5" />
              <circle cx="65" cy="65" r="4" strokeWidth="2" />
              <path d="M28 49q8-8 17 0M51 28q7-5 12-1M52 75q8-5 15 1" strokeWidth="3" />
            </g>
            <circle cx="50" cy="50" r="36" fill="none" stroke="#f7f5ea" strokeOpacity=".68" />
          </svg>
          <svg className="profile-orbit-body orbit-sun" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="orbit-sun-surface" cx="34%" cy="28%" r="75%">
                <stop offset="0" stopColor="#fffbea" />
                <stop offset=".52" stopColor="#ffe4a0" />
                <stop offset="1" stopColor="#d9913f" />
              </radialGradient>
              <filter id="orbit-sun-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <circle cx="50" cy="50" r="39" fill="#f4bc67" opacity=".5" filter="url(#orbit-sun-glow)" />
            <circle cx="50" cy="50" r="34" fill="none" stroke="#f4c77d" strokeOpacity=".75" strokeWidth="1.5" />
            <g stroke="#f5cb84" strokeOpacity=".82" strokeWidth="2" strokeLinecap="round">
              <path d="M50 7v8M50 85v8M7 50h8M85 50h8M20 20l6 6M74 74l6 6M80 20l-6 6M26 74l-6 6" />
            </g>
            <circle cx="50" cy="50" r="27" fill="url(#orbit-sun-surface)" />
            <path d="M31 40q17-19 36-5M30 52q11-9 23-7" fill="none" stroke="#fff9e7" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
            <circle cx="50" cy="50" r="27" fill="none" stroke="#fff1cc" strokeOpacity=".85" />
          </svg>
        </div>
        <img
          className="profile-image"
          src={portfolio.profile.image}
          alt={portfolio.profile.imageAlt}
          width="256"
          height="256"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ '--photo-rotate-x': `${photoTilt.x}deg`, '--photo-rotate-y': `${photoTilt.y}deg` } as CSSProperties}
        />
      </figure>
    </section>
  )
}

function About() {
  const [isPhotoColorFull, setIsPhotoColorFull] = useState(false)
  const photoFrameRef = useRef<HTMLElement | null>(null)
  const pointerPositionRef = useRef({ x: 0, y: 0 })
  const pointerFrameRequestRef = useRef<number | null>(null)

  const movePhotoReveal = (event: PointerEvent<HTMLElement>) => {
    photoFrameRef.current = event.currentTarget
    pointerPositionRef.current = { x: event.clientX, y: event.clientY }
    if (pointerFrameRequestRef.current !== null) return

    pointerFrameRequestRef.current = window.requestAnimationFrame(() => {
      const frame = photoFrameRef.current
      if (!frame) return
      const bounds = frame.getBoundingClientRect()
      frame.style.setProperty('--photo-pointer-x', `${pointerPositionRef.current.x - bounds.left}px`)
      frame.style.setProperty('--photo-pointer-y', `${pointerPositionRef.current.y - bounds.top}px`)
      frame.dataset.pointerActive = 'true'
      pointerFrameRequestRef.current = null
    })
  }

  const clearPhotoReveal = () => {
    if (pointerFrameRequestRef.current !== null) {
      window.cancelAnimationFrame(pointerFrameRequestRef.current)
      pointerFrameRequestRef.current = null
    }
    if (photoFrameRef.current) delete photoFrameRef.current.dataset.pointerActive
    photoFrameRef.current = null
  }

  const togglePhotoColor = (event: MouseEvent<HTMLButtonElement>) => {
    const frame = event.currentTarget
    if (pointerFrameRequestRef.current !== null) {
      window.cancelAnimationFrame(pointerFrameRequestRef.current)
      pointerFrameRequestRef.current = null
    }
    const bounds = frame.getBoundingClientRect()
    frame.style.setProperty('--photo-pointer-x', `${event.clientX - bounds.left}px`)
    frame.style.setProperty('--photo-pointer-y', `${event.clientY - bounds.top}px`)
    delete frame.dataset.pointerActive
    if (!isPhotoColorFull) {
      frame.dataset.clickOrigin = 'true'
      // Commit the zero-radius circle first so the color layer has a clear
      // starting point for its expansion from the click location.
      void frame.offsetWidth
    } else {
      delete frame.dataset.clickOrigin
    }
    setIsPhotoColorFull((active) => !active)
  }

  return (
    <section className="about-section section-space" id="about">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.about.section} />
          <div className="about-layout">
            <button
              className={`about-image-frame${isPhotoColorFull ? ' is-color-active' : ''}`}
              type="button"
              aria-label={isPhotoColorFull ? 'Kembalikan foto ke efek warna mengikuti pointer' : 'Tampilkan warna pada seluruh foto'}
              aria-pressed={isPhotoColorFull}
              onClick={togglePhotoColor}
              onPointerDown={movePhotoReveal}
              onPointerMove={movePhotoReveal}
              onPointerLeave={clearPhotoReveal}
            >
              <img className="about-image" src={portfolio.profile.image} alt={portfolio.profile.imageAlt} width="256" height="256" loading="lazy" />
              <img className="about-image-color-reveal" src={portfolio.profile.image} alt="" aria-hidden="true" width="256" height="256" loading="lazy" decoding="async" />
            </button>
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
  const [selectedEntry, setSelectedEntry] = useState<number | null>(null)
  const [failedLogos, setFailedLogos] = useState<Set<string>>(() => new Set())

  return (
    <section className="journey-section section-space" id="journey">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.journey.section} />
          <div className="timeline">
            {portfolio.journey.entries.map((item, index) => (
              <article className={`timeline-entry education-entry ${selectedEntry === index ? 'is-selected' : ''}`} key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content">
                  <button
                    type="button"
                    className="education-card"
                    aria-pressed={selectedEntry === index}
                    onClick={() => setSelectedEntry(selectedEntry === index ? null : index)}
                  >
                    <span className="education-logo" aria-hidden="true">
                      {item.logo && !failedLogos.has(item.title)
                        ? <img
                            src={item.logo}
                            srcSet={item.logo2x ? `${item.logo} 128w, ${item.logo2x} 192w` : undefined}
                            sizes="(max-width: 680px) 48px, 58px"
                            width="58"
                            height="58"
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={() => setFailedLogos((current) => new Set(current).add(item.title))}
                          />
                        : <span className="education-logo-fallback">{index === 1 ? <>SMP<br /><b>2</b></> : index === 2 ? <>TUT<br /><b>W</b></> : <>SMK<br /><b>P</b></>}</span>}
                    </span>
                    <span className="education-card-copy">
                      <span className="education-card-title">{item.title}</span>
                      <span className="education-card-description">{item.description}</span>
                    </span>
                    <span className="education-card-indicator" aria-hidden="true">{selectedEntry === index ? '−' : '+'}</span>
                  </button>
                  {selectedEntry === index && item.technologies.length > 0 && (
                    <ul className="timeline-tags" aria-label={portfolio.ui.technologiesLabel}>
                      {item.technologies.map((technology) => <li key={technology}>{technology}</li>)}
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

const skillCategoryIcons = {
  'Frontend Development': PanelsTopLeft,
  'Backend Development': Server,
  'Mobile Development': Smartphone,
  'Programming Languages': Braces,
  Database,
  'Tools & Design': Wrench,
  'Platforms & Deployment': CloudUpload,
  'AI Tools': Sparkles,
}

function SkillGroup({
  title,
  description,
  items,
}: {
  title: string
  description: string
  items: SkillItem[]
}) {
  const CategoryIcon = skillCategoryIcons[title as keyof typeof skillCategoryIcons]

  return (
    <article className="skill-group">
      <div className="skill-group-info">
        <h3><CategoryIcon size={15} strokeWidth={1.8} aria-hidden="true" />{title}</h3>
        <p>{description}</p>
      </div>
      <div className="skill-grid">
        {items.map(({ name, icon: Icon }) => {
          const brand = techBrandIcons[name]
          return (
          <div
            className={`skill-item${brand ? ` skill-item-branded skill-item-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : ''}${name === 'GitHub' ? ' skill-item-github' : ''}${name === 'Express.js' ? ' skill-item-express-js' : ''}`}
            key={name}
            title={name}
            style={brand ? { '--skill-brand': brand.color } as CSSProperties : undefined}
          >
            <span className="skill-icon" aria-hidden="true">
              {brand ? (
                <>
                  <img
                    src={brand.src}
                    alt=""
                    width="25"
                    height="25"
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      const image = event.currentTarget
                      if (brand.fallbackSrc && image.dataset.fallback !== 'true') {
                        image.dataset.fallback = 'true'
                        image.src = brand.fallbackSrc
                        return
                      }
                      image.parentElement?.setAttribute('data-logo-failed', 'true')
                    }}
                  />
                  <Icon className="skill-icon-fallback" size={20} strokeWidth={1.7} />
                </>
              ) : <Icon size={20} strokeWidth={1.7} />}
            </span>
            <span className="skill-name">{name}</span>
          </div>
          )
        })}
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

function Projects({ onOpenProject }: { onOpenProject: (projectId: string) => void }) {
  const [technology, setTechnology] = useState(portfolio.ui.allProjects)
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () => {
      setCanPrev(track.scrollLeft > 1)
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1)
    }
    track.scrollLeft = 0
    update()
    const observer = new ResizeObserver(update)
    observer.observe(track)
    track.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', update)
    }
  }, [technology])

  const slide = (direction: number) => {
    const track = trackRef.current
    if (!track || track.children.length < 2) return
    const step = track.children[1].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left
    track.scrollBy({ left: direction * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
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
          <div className="projects-grid" ref={trackRef}>{projects.map((project) => <article className="project-card" key={project.id}>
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
                {project.repository && (
                  <a className="project-open" href={project.repository} target="_blank" rel="noreferrer" aria-label={`${portfolio.ui.openRepository}: ${project.title}`}>
                    <Github size={15} aria-hidden="true" />
                  </a>
                )}
                <a className="project-open" href={project.url} target="_blank" rel="noreferrer" aria-label={`${portfolio.ui.viewProject}: ${project.title}`}>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>)}</div>
          {(canPrev || canNext) && (
            <div className="project-controls">
              <button type="button" aria-label="Proyek sebelumnya" disabled={!canPrev} onClick={() => slide(-1)}><ChevronLeft size={18} /></button>
              <button type="button" aria-label="Proyek berikutnya" disabled={!canNext} onClick={() => slide(1)}><ChevronRight size={18} /></button>
            </div>
          )}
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
              }) => {
                const brand = contactBrandIcons[label]
                return (
                  <a
                    key={label}
                    className={[
                      external && 'contact-link-external',
                      variant === 'whatsapp' && 'contact-whatsapp',
                      brand && `contact-brand-${brand.slug}`,
                    ].filter(Boolean).join(' ')}
                    style={brand ? { '--contact-brand': brand.color } as CSSProperties : undefined}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={ariaLabel}
                  >
                    {brand ? (
                      <span className="contact-brand-icon" aria-hidden="true">
                        <img src={brand.src} alt="" />
                      </span>
                    ) : (
                      <Icon size={17} aria-hidden="true" />
                    )}
                    <span>
                      <small>{label}</small>
                      {value}
                    </span>
                    {external && <ArrowUpRight size={16} aria-hidden="true" />}
                  </a>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function NightSkyStars() {
  return (
    <div className="night-sky-stars" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => <i className="night-sky-star" key={index} />)}
    </div>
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
      <NightSkyStars />
      <LoadingScreen />
      <a
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-3 focus:text-white"
        href="#main-content"
      >
        {portfolio.ui.skipLink}
      </a>
      {selectedProject ? (
        <Suspense fallback={<div className="page-width section-space" role="status">Memuat detail proyek?</div>}>
          <LazyProjectDetail project={selectedProject} onBack={backToProjects} />
        </Suspense>
      ) : (
        <PortfolioHome onOpenProject={openProject} />
      )}
    </>
  )
}
