import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  CloudUpload,
  Clock3,
  Database,
  Github,
  Menu,
  Moon,
  PanelsTopLeft,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Smartphone,
  Sun,
  X,
  Server,
  Wrench,
} from 'lucide-react'
import { portfolio } from './data'
import { ProjectDetail } from './components/ProjectDetail'
import { AboutTicker } from './components/AboutTicker'
import { LoadingScreen } from './components/LoadingScreen'
import { contactBrandIcons, techBrandIcons } from './brandIcons'
import hobbyGaming from './assets/portfolio/hobby-gaming.webp'
import hobbyMovie from './assets/portfolio/hobby-movie.webp'
import hobbyBadminton from './assets/portfolio/hobby-badminton.webp'
import gameMlbb from './assets/portfolio/game-mlbb.webp'
import gameMagicChess from './assets/portfolio/game-magic-chess.webp'
import gameSpiderman from './assets/portfolio/game-spiderman.webp'
import filmBreakingBad from './assets/portfolio/film-breaking-bad.webp'
import filmBetterCallSaul from './assets/portfolio/film-better-call-saul.webp'
import filmNowYouSeeMe from './assets/portfolio/film-now-you-see-me.webp'
import animeAot from './assets/portfolio/anime-aot.webp'
import animeVinland from './assets/portfolio/anime-vinland.webp'
import animeBleach from './assets/portfolio/anime-bleach.webp'

type SpotifyPlaybackState = {
  playingURI: string
  position: number
  duration: number
  isPaused: boolean
  isBuffering: boolean
}

type SpotifyEmbedController = {
  addListener: (event: string, listener: (event: { data: unknown }) => void) => void
  destroy: () => void
  loadUri: (uri: string, preferVideo?: boolean, startAt?: number, theme?: string) => void
  pause: () => void
  play: () => void
  resume?: () => void
  restart: () => void
  seek: (seconds: number) => void
}

type SpotifyIframeApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void
  }
}

let spotifyIframeApi: SpotifyIframeApi | null = null
const navClockFormatter = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

function formatPlaybackTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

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
                        ? <img src={item.logo} alt="" loading="lazy" onError={() => setFailedLogos((current) => new Set(current).add(item.title))} />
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

function FunFacts() {
  const facts = portfolio.funFacts
  const collections = [
    { fact: facts.games, number: '04' },
    { fact: facts.screen, number: '05' },
    { fact: facts.anime, number: '06' },
  ]
  const musicTracks = facts.music.tracks
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const [isSpotifyReady, setIsSpotifyReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackPosition, setPlaybackPosition] = useState(0)
  const [playbackDuration, setPlaybackDuration] = useState(musicTracks[0].duration)
  const spotifyEmbedRef = useRef<HTMLDivElement>(null)
  const spotifyControllerRef = useRef<SpotifyEmbedController | null>(null)
  const activeTrackIndexRef = useRef(activeTrackIndex)
  const lastAutoAdvancedTrackRef = useRef<string | null>(null)
  const autoAdvanceTimerRef = useRef<number | null>(null)
  const playbackStateRef = useRef<SpotifyPlaybackState | null>(null)
  const trackEndAtRef = useRef(0)
  const trackEndIdRef = useRef<string | null>(null)
  const pauseRequestedUntilRef = useRef(0)
  const intentionallyPausedRef = useRef(false)
  const playRetryTimerRef = useRef<number | null>(null)
  const playRetryTargetRef = useRef<string | null>(null)
  const playRetryCountRef = useRef(0)
  const isSeekingRef = useRef(false)
  activeTrackIndexRef.current = activeTrackIndex
  const playbackPositionRef = useRef(playbackPosition)
  playbackPositionRef.current = playbackPosition
  const activeTrack = musicTracks[activeTrackIndex]
  const resumeSpotify = (controller: SpotifyEmbedController) => {
    if (controller.resume) controller.resume()
    else controller.play()
  }
  const loadAndPlayTrack = (controller: SpotifyEmbedController, track: (typeof musicTracks)[number]) => {
    if (playRetryTimerRef.current !== null) window.clearTimeout(playRetryTimerRef.current)
    playRetryTargetRef.current = track.spotifyId
    playRetryCountRef.current = 0
    setIsPlaying(false)
    controller.loadUri(`spotify:track:${track.spotifyId}`, false, track.previewStart)

    const attemptPlay = () => {
      if (playRetryTargetRef.current !== track.spotifyId || spotifyControllerRef.current !== controller) return
      if (intentionallyPausedRef.current) {
        playRetryTargetRef.current = null
        playRetryTimerRef.current = null
        return
      }

      const playback = playbackStateRef.current
      if (playback?.playingURI.endsWith(track.spotifyId) && !playback.isPaused) {
        playRetryTargetRef.current = null
        playRetryTimerRef.current = null
        return
      }

      resumeSpotify(controller)
      playRetryCountRef.current += 1
      if (playRetryCountRef.current < 5) {
        playRetryTimerRef.current = window.setTimeout(attemptPlay, 1_000)
      } else {
        playRetryTargetRef.current = null
        playRetryTimerRef.current = null
      }
    }

    playRetryTimerRef.current = window.setTimeout(attemptPlay, 500)
  }

  const confirmTrackPlayback = (playingURI?: string) => {
    const uriParts = playingURI?.split(':') ?? []
    const playingId = uriParts[uriParts.length - 1]
    if (!playingId || playRetryTargetRef.current !== playingId) return
    if (playRetryTimerRef.current !== null) window.clearTimeout(playRetryTimerRef.current)
    playRetryTimerRef.current = null
    playRetryTargetRef.current = null
    playRetryCountRef.current = 0
  }
  const visualItems = {
    [facts.hobbies.title]: [
      { label: facts.hobbies.items[0], image: hobbyGaming, alt: 'Bermain game di depan komputer' },
      { label: facts.hobbies.items[1], image: hobbyMovie, alt: 'Suasana menonton film di bioskop' },
      { label: facts.hobbies.items[2], image: hobbyBadminton, alt: 'Pemain badminton di lapangan' },
    ],
    [facts.games.title]: [
      { label: facts.games.items[0], image: gameMlbb, alt: 'Logo Mobile Legends: Bang Bang' },
      { label: facts.games.items[1], image: gameMagicChess, alt: 'Logo Magic Chess: Go Go' },
      { label: facts.games.items[2], image: gameSpiderman, alt: 'Logo Marvel Spider-Man: Miles Morales' },
    ],
    [facts.screen.title]: [
      { label: facts.screen.items[0], image: filmBreakingBad, alt: 'Poster Breaking Bad' },
      { label: facts.screen.items[1], image: filmBetterCallSaul, alt: 'Poster Better Call Saul' },
      { label: facts.screen.items[2], image: filmNowYouSeeMe, alt: 'Poster Now You See Me' },
    ],
    [facts.anime.title]: [
      { label: facts.anime.items[0], image: animeAot, alt: 'Poster Attack on Titan' },
      { label: facts.anime.items[1], image: animeVinland, alt: 'Poster Vinland Saga' },
      { label: facts.anime.items[2], image: animeBleach, alt: 'Poster Bleach' },
    ],
  }

  useEffect(() => {
    const element = spotifyEmbedRef.current
    if (!element) return
    const embedContainer = element.parentElement

    const allowFullSpotifyPlayback = () => {
      const iframe = embedContainer?.querySelector<HTMLIFrameElement>('iframe')
      if (!iframe) return
      iframe.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture')
    }

    let cancelled = false
    let started = false
    let removeVisibilityListener = () => {}
    const createSpotifyController = (api: SpotifyIframeApi) => {
      spotifyIframeApi = api
      api.createController(
        element,
        {
          uri: `spotify:track:${musicTracks[activeTrackIndexRef.current].spotifyId}`,
          width: '100%',
          height: 232,
        },
        (controller) => {
          if (cancelled) {
            controller.destroy()
            return
          }

          spotifyControllerRef.current = controller
          allowFullSpotifyPlayback()
          controller.addListener('ready', () => {
            allowFullSpotifyPlayback()
            setIsSpotifyReady(true)
          })
          const initialTrack = musicTracks[activeTrackIndexRef.current]
          controller.loadUri(`spotify:track:${initialTrack.spotifyId}`, false, initialTrack.previewStart)
          const advanceTrack = (finishedId: string) => {
            if (lastAutoAdvancedTrackRef.current === finishedId) return

            lastAutoAdvancedTrackRef.current = finishedId
            if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
            autoAdvanceTimerRef.current = null
            trackEndAtRef.current = 0
            trackEndIdRef.current = null
            intentionallyPausedRef.current = false
            pauseRequestedUntilRef.current = 0
            playbackStateRef.current = null
            const finishedIndex = musicTracks.findIndex((track) => track.spotifyId === finishedId)
            const nextIndex = ((finishedIndex >= 0 ? finishedIndex : activeTrackIndexRef.current) + 1) % musicTracks.length
            activeTrackIndexRef.current = nextIndex
            setActiveTrackIndex(nextIndex)
            setPlaybackPosition(0)
            setPlaybackDuration(musicTracks[nextIndex].duration)
            setIsPlaying(false)
            const nextTrack = musicTracks[nextIndex]
            loadAndPlayTrack(controller, nextTrack)
          }

          const scheduleTrackEnd = (trackId: string, remainingMs: number) => {
            if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
            const remaining = Math.max(0, remainingMs)
            trackEndAtRef.current = Date.now() + remaining
            trackEndIdRef.current = trackId
            autoAdvanceTimerRef.current = window.setTimeout(() => {
              if (!intentionallyPausedRef.current) advanceTrack(trackId)
            }, Math.max(250, remaining + 500))
          }

          const recoverTrackEndAfterTabSwitch = () => {
            if (document.visibilityState !== 'visible') return
            const trackId = trackEndIdRef.current
            const lastPlayback = playbackStateRef.current
            const pauseWasRequested = intentionallyPausedRef.current || pauseRequestedUntilRef.current > Date.now()
            const trackFinished = Boolean(trackId && Date.now() >= trackEndAtRef.current)
            const previewFinished = Boolean(
              lastPlayback?.isPaused && !lastPlayback.isBuffering &&
              lastPlayback.playingURI?.endsWith(musicTracks[activeTrackIndexRef.current].spotifyId) &&
              lastPlayback.position >= 25_000 && lastPlayback.duration - lastPlayback.position > 15_000,
            )

            if (!pauseWasRequested && (trackFinished || previewFinished)) {
              advanceTrack(trackId || musicTracks[activeTrackIndexRef.current].spotifyId)
            }
          }
          document.addEventListener('visibilitychange', recoverTrackEndAfterTabSwitch)
          removeVisibilityListener = () => document.removeEventListener('visibilitychange', recoverTrackEndAfterTabSwitch)

          controller.addListener('playback_started', (event) => {
            pauseRequestedUntilRef.current = 0
            intentionallyPausedRef.current = false
            const started = event.data as { playingURI?: string }
            const startedParts = started.playingURI?.split(':') ?? []
            const startedId = startedParts[startedParts.length - 1]
            if (startedId !== musicTracks[activeTrackIndexRef.current].spotifyId) return
            confirmTrackPlayback(started.playingURI)
            setIsPlaying(true)
            const track = musicTracks.find((item) => item.spotifyId === startedId)
            if (!track) return

            const lastState = playbackStateRef.current
            const sameTrackState = lastState !== null && lastState.playingURI === started.playingURI
            const position = sameTrackState ? lastState.position : 0
            const duration = sameTrackState && lastState.duration > 0
              ? lastState.duration
              : track.duration * 1000
            scheduleTrackEnd(startedId, duration - position)
          })

          controller.addListener('playback_update', (event) => {
            const playback = event.data as SpotifyPlaybackState
            const playingParts = playback.playingURI?.split(':') ?? []
            const playingId = playingParts[playingParts.length - 1]
            if (playingId && playingId !== musicTracks[activeTrackIndexRef.current].spotifyId) return
            setIsPlaying(!playback.isPaused)
            if (!playback.isPaused) confirmTrackPlayback(playback.playingURI)
            if (!isSeekingRef.current) setPlaybackPosition(Math.floor(playback.position / 1000))
            setPlaybackDuration(Math.floor(playback.duration / 1000) || musicTracks[activeTrackIndexRef.current].duration)
            const finishedId = playingId || musicTracks[activeTrackIndexRef.current].spotifyId
            const previous = playbackStateRef.current
            playbackStateRef.current = playback

            const stoppedAfterPlaying = playback.isPaused && !playback.isBuffering && previous?.isPaused === false
            const endedAtTrackEnd = stoppedAfterPlaying && playback.duration > 0 && (
              playback.position >= playback.duration - 1500 ||
              (previous?.playingURI === playback.playingURI && previous.position >= previous.duration - 3000) ||
              (playback.position >= 25_000 && playback.duration - playback.position > 15_000)
            )
            const pauseWasRequested = intentionallyPausedRef.current || pauseRequestedUntilRef.current > Date.now()
            if (endedAtTrackEnd && !pauseWasRequested) {
              advanceTrack(finishedId)
              return
            }

            if (playback.isPaused) {
              if (pauseWasRequested) intentionallyPausedRef.current = true
              pauseRequestedUntilRef.current = 0
            } else {
              intentionallyPausedRef.current = false
            }

            if (!playback.isPaused && !playback.isBuffering && playback.duration > 0) {
              scheduleTrackEnd(finishedId, playback.duration - playback.position)
            } else if (autoAdvanceTimerRef.current !== null) {
              window.clearTimeout(autoAdvanceTimerRef.current)
              autoAdvanceTimerRef.current = null
              trackEndAtRef.current = 0
              trackEndIdRef.current = null
            }
          })
        },
      )
    }

    const startSpotify = () => {
      if (started) return
      started = true

      if (spotifyIframeApi) {
        createSpotifyController(spotifyIframeApi)
      } else {
        window.onSpotifyIframeApiReady = createSpotifyController
        let script = document.querySelector<HTMLScriptElement>('script[data-spotify-iframe-api]')
        if (!script) {
          script = document.createElement('script')
          script.src = 'https://open.spotify.com/embed/iframe-api/v1'
          script.async = true
          script.dataset.spotifyIframeApi = 'true'
          document.body.append(script)
        }
      }
    }

    let observer: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer?.disconnect()
        startSpotify()
      }, { rootMargin: '500px 0px' })
    }

    if (observer) observer.observe(element)
    else startSpotify()

    return () => {
      cancelled = true
      observer?.disconnect()
      if (window.onSpotifyIframeApiReady === createSpotifyController) delete window.onSpotifyIframeApiReady
      if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
      if (playRetryTimerRef.current !== null) window.clearTimeout(playRetryTimerRef.current)
      removeVisibilityListener()
      trackEndAtRef.current = 0
      trackEndIdRef.current = null
      pauseRequestedUntilRef.current = 0
      intentionallyPausedRef.current = false
      playRetryTargetRef.current = null
      playRetryCountRef.current = 0
      spotifyControllerRef.current?.destroy()
      spotifyControllerRef.current = null
    }
  }, [])

  const selectTrack = (index: number) => {
    activeTrackIndexRef.current = index
    lastAutoAdvancedTrackRef.current = null
    playbackStateRef.current = null
    if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
    autoAdvanceTimerRef.current = null
    trackEndAtRef.current = 0
    trackEndIdRef.current = null
    pauseRequestedUntilRef.current = 0
    intentionallyPausedRef.current = false
    setActiveTrackIndex(index)
    const track = musicTracks[index]
    setPlaybackPosition(0)
    setPlaybackDuration(track.duration)
    if (spotifyControllerRef.current) {
      loadAndPlayTrack(spotifyControllerRef.current, track)
    } else {
      setIsPlaying(false)
    }
  }

  const togglePlayback = () => {
    const controller = spotifyControllerRef.current
    if (!controller) return

    if (isPlaying) {
      pauseRequestedUntilRef.current = Date.now() + 10_000
      intentionallyPausedRef.current = true
      controller.pause()
    } else {
      pauseRequestedUntilRef.current = 0
      intentionallyPausedRef.current = false
      resumeSpotify(controller)
    }
  }

  const skipPrevious = () => {
    if (playbackPosition > 3) {
      spotifyControllerRef.current?.restart()
      setPlaybackPosition(0)
      return
    }
    selectTrack((activeTrackIndex - 1 + musicTracks.length) % musicTracks.length)
  }

  const skipNext = () => selectTrack((activeTrackIndex + 1) % musicTracks.length)

  useEffect(() => {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return

    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${activeTrack.title} — Donn14 SPlaylist`,
      artist: activeTrack.artist,
      album: 'Donn14 SPlaylist',
      artwork: [{ src: activeTrack.cover, sizes: '512x512' }],
    })
  }, [activeTrack])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
  }, [isPlaying])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return

    const session = navigator.mediaSession
    const seek = (position: number) => {
      const track = musicTracks[activeTrackIndexRef.current]
      const duration = playbackStateRef.current?.duration
        ? playbackStateRef.current.duration / 1000
        : track.duration
      const target = Math.max(0, Math.min(position, duration))
      spotifyControllerRef.current?.seek(target)
      setPlaybackPosition(Math.floor(target))
    }
    const handlers: Partial<Record<MediaSessionAction, MediaSessionActionHandler>> = {
      play: () => {
        const controller = spotifyControllerRef.current
        if (controller) resumeSpotify(controller)
      },
      pause: () => {
        pauseRequestedUntilRef.current = Date.now() + 10_000
        intentionallyPausedRef.current = true
        spotifyControllerRef.current?.pause()
      },
      nexttrack: skipNext,
      previoustrack: skipPrevious,
      seekto: (details) => {
        if (details.seekTime !== undefined) seek(details.seekTime)
      },
      seekbackward: (details) => seek(playbackPositionRef.current - (details.seekOffset ?? 10)),
      seekforward: (details) => seek(playbackPositionRef.current + (details.seekOffset ?? 10)),
    }

    for (const [action, handler] of Object.entries(handlers) as [MediaSessionAction, MediaSessionActionHandler][]) {
      try {
        session.setActionHandler(action, handler)
      } catch {
        // Some browsers expose Media Session but do not support every action.
      }
    }

    return () => {
      for (const action of Object.keys(handlers) as MediaSessionAction[]) {
        try {
          session.setActionHandler(action, null)
        } catch {
          // Ignore unsupported actions while cleaning up.
        }
      }
      session.metadata = null
      session.playbackState = 'none'
    }
  }, [])

  useEffect(() => {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return
    const duration = playbackDuration || activeTrack.duration
    if (duration <= 0) return

    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: 1,
        position: Math.min(playbackPosition, duration),
      })
    } catch {
      // Position state is optional and may be unavailable in some browsers.
    }
  }, [activeTrack.duration, playbackDuration, playbackPosition])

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
            <article className="fun-fact-card" key={facts.hobbies.title}>
              <span className="fun-fact-index">02</span>
              <h3>{facts.hobbies.title}</h3>
              <div className="fun-fact-visual-grid fun-fact-visual-hobbies">
                {visualItems[facts.hobbies.title].map((item) => (
                  <figure className="fun-fact-visual-tile" key={item.label}>
                    <div className="fun-fact-visual-image"><img src={item.image} alt={item.alt} loading="lazy" /></div>
                    <figcaption>{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
            <article className="fun-fact-card fun-fact-music" style={{ '--album-color': activeTrack.color } as CSSProperties}>
              <div className="music-heading">
                <span className="fun-fact-index">03</span>
                <div>
                  <h3>{facts.music.title}</h3>
                  <p>Playlist favorit</p>
                </div>
              </div>
              <div className="music-player-layout">
                <div className="music-player-column">
                  <div className="music-player-shell">
                    <div className={`music-spotify-clip ${isSpotifyReady ? 'is-ready' : ''}`}>
                      <div className="music-spotify-embed" ref={spotifyEmbedRef} aria-label={`Spotify player: ${activeTrack.title} oleh ${activeTrack.artist}`} />
                    </div>
                    {!isSpotifyReady && (
                      <div className="music-player-fallback" style={{ '--album-color': activeTrack.color } as CSSProperties}>
                        <img src={activeTrack.cover} alt="" loading="lazy" decoding="async" />
                        <div className="music-player-fallback-copy">
                          <strong>{activeTrack.title}</strong>
                          <span>{activeTrack.artist}</span>
                        </div>
                      </div>
                    )}
                    <div className="music-player-controls">
                      <button type="button" aria-label="Putar lagu sebelumnya" onClick={skipPrevious} disabled={!isSpotifyReady}>
                        <SkipBack size={17} fill="currentColor" aria-hidden="true" />
                      </button>
                      <button className="music-player-toggle" type="button" aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'} onClick={togglePlayback} disabled={!isSpotifyReady} style={{ '--album-color': activeTrack.color } as CSSProperties}>
                        {isPlaying ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
                      </button>
                      <button type="button" aria-label="Putar lagu berikutnya" onClick={skipNext} disabled={!isSpotifyReady}>
                        <SkipForward size={17} fill="currentColor" aria-hidden="true" />
                      </button>
                      <span className="music-controls-track">{activeTrack.title} · {activeTrack.artist}</span>
                    </div>
                    <div className="music-progress-row">
                      <span>{formatPlaybackTime(playbackPosition)}</span>
                      <input
                        type="range"
                        min="0"
                        max={playbackDuration || activeTrack.duration}
                        value={Math.min(playbackPosition, playbackDuration || activeTrack.duration)}
                        aria-label="Posisi lagu"
                        disabled={!isSpotifyReady}
                        onPointerDown={() => { isSeekingRef.current = true }}
                        onPointerUp={(event) => {
                          const seconds = Number(event.currentTarget.value)
                          isSeekingRef.current = false
                          setPlaybackPosition(seconds)
                          spotifyControllerRef.current?.seek(seconds)
                        }}
                        onPointerCancel={(event) => {
                          const seconds = Number(event.currentTarget.value)
                          isSeekingRef.current = false
                          setPlaybackPosition(seconds)
                          spotifyControllerRef.current?.seek(seconds)
                        }}
                        onKeyUp={(event) => {
                          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageDown', 'PageUp'].includes(event.key)) return
                          const seconds = Number(event.currentTarget.value)
                          setPlaybackPosition(seconds)
                          spotifyControllerRef.current?.seek(seconds)
                        }}
                        style={{
                          '--album-color': activeTrack.color,
                          '--progress': `${Math.min(100, (playbackPosition / (playbackDuration || activeTrack.duration)) * 100)}%`,
                        } as CSSProperties}
                        onChange={(event) => {
                          const seconds = Number(event.currentTarget.value)
                          setPlaybackPosition(seconds)
                          if (!isSeekingRef.current) spotifyControllerRef.current?.seek(seconds)
                        }}
                      />
                      <span>{formatPlaybackTime(playbackDuration || activeTrack.duration)}</span>
                    </div>
                  </div>
                </div>
                <ol className="music-playlist" aria-label="Daftar lagu">
                  {musicTracks.map((track, index) => (
                    <li key={track.spotifyId}>
                      <button
                        className="music-track-button"
                        style={{ '--album-color': track.color } as CSSProperties}
                        type="button"
                        aria-current={activeTrackIndex === index ? 'true' : undefined}
                        aria-pressed={activeTrackIndex === index}
                        onClick={() => selectTrack(index)}
                      >
                        <img className="music-track-cover" src={track.cover} alt="" loading="lazy" decoding="async" />
                        <span className="music-track-copy"><strong>{track.title}</strong><small>{track.artist}</small></span>
                        <span className="music-track-selected" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
            {collections.map(({ fact, number }) => (
              <article className="fun-fact-card" key={fact.title}>
                <span className="fun-fact-index">{number}</span>
                <h3>{fact.title}</h3>
                {fact.title === facts.games.title && <p>{facts.games.text}</p>}
                <div className={`fun-fact-visual-grid ${fact.title === facts.games.title ? 'fun-fact-visual-games' : fact.title === facts.screen.title || fact.title === facts.anime.title ? 'fun-fact-visual-posters' : 'fun-fact-visual-hobbies'} ${fact.title === facts.anime.title ? 'fun-fact-visual-anime' : ''}`}>
                  {visualItems[fact.title as keyof typeof visualItems].map((item) => (
                    <figure className="fun-fact-visual-tile" key={item.label}>
                      <div className="fun-fact-visual-image">
                        <img src={item.image} alt={item.alt} loading="lazy" />
                      </div>
                      <figcaption>{item.label}</figcaption>
                    </figure>
                  ))}
                </div>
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
        <ProjectDetail project={selectedProject} onBack={backToProjects} />
      ) : (
        <PortfolioHome onOpenProject={openProject} />
      )}
    </>
  )
}
