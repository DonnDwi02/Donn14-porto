import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Code2,
  CodeXml,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Music2,
  PanelsTopLeft,
  Wind,
  X,
  Zap,
} from 'lucide-react'
import { portfolio } from './data'

const githubProfile = 'https://github.com/donyristanto'
const repositoryUrl = 'https://github.com/donyristanto04-hash/Myportogw-Donn'

const contactLinks = [
  {
    label: 'GitHub',
    value: 'Donn.144p',
    href: githubProfile,
    icon: Github,
    external: true,
  },
  {
    label: 'Repository portofolio',
    value: 'Kode sumber Donn14',
    href: repositoryUrl,
    icon: Code2,
    external: true,
  },
  {
    label: 'Email',
    value: 'donyristanto14@gmail.com',
    href: 'mailto:donyristanto14@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'TikTok',
    value: '@donyristanto14',
    href: 'https://www.tiktok.com/@donyristanto14',
    icon: Music2,
    external: true,
  },
  {
    label: 'Instagram',
    value: '@Donn.144p',
    href: 'https://www.instagram.com/Donn.144p/',
    icon: Instagram,
    external: true,
  },
  {
    label: 'WhatsApp',
    value: 'Mulai percakapan',
    href: 'https://wa.me/6285649059650',
    icon: MessageCircle,
    external: true,
  },
]

const navigation = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Perjalanan', href: '#journey' },
  { label: 'Teknologi', href: '#skills' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Kontak', href: '#contact' },
]

const frontendSkills = [
  { name: 'HTML', icon: CodeXml },
  { name: 'CSS', icon: PanelsTopLeft },
  { name: 'JavaScript', icon: Braces },
  { name: 'TypeScript', icon: FileCode2 },
  { name: 'React', icon: Code2 },
  { name: 'Vite', icon: Zap },
  { name: 'Tailwind CSS', icon: Wind },
]

const toolSkills = [
  { name: 'Git', icon: GitBranch },
  { name: 'GitHub', icon: Github },
]

const backendSkills = [
  { name: 'PHP', icon: Code2 },
  { name: 'Database', icon: Database },
]

const journey = [
  {
    period: 'Saat ini',
    title: 'RPL 1 · SMKS PGRI Wlingi',
    description: 'Saya sedang menjalani PKL di ARRE TECH (RRTC).',
    technologies: [],
  },
]

function Reveal({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true)
      return
    }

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

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('donn14-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    const updateActiveSection = () => {
      const activeLine =
        (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0) + 32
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
      <nav className="nav-shell page-width" aria-label="Navigasi utama">
        <a
          className="brand"
          href="#home"
          aria-label="Donn14, kembali ke beranda"
          onClick={() => setMenuOpen(false)}
        >
          Donn<span>14</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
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
                onClick={() => setMenuOpen(false)}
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
            aria-label="Kunjungi GitHub Donn.144p"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <button className="theme-toggle" type="button" onClick={() => setDarkMode((mode) => !mode)} aria-label={darkMode ? 'Gunakan tema terang' : 'Gunakan tema gelap'}>
            {darkMode ? 'Terang' : 'Gelap'}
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
        <p className="hero-greeting">Halo, saya Donn14.</p>
        <h1>Siswa RPL 1 yang sedang belajar web development.</h1>
        <p className="hero-intro">Saat ini saya menjalani PKL di ARRE TECH (RRTC).</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Lihat Proyek <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#contact">
            Hubungi Saya <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-social">
          <span>Profil</span>
          <a href={githubProfile} target="_blank" rel="noreferrer" aria-label="GitHub Donn.144p">
            <Github size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <figure className="profile-panel">
        <img
          className="profile-image"
          src="/donn14-profile.jpg"
          alt="Siluet foto profil Donn14"
          width="256"
          height="256"
        />
        <figcaption className="profile-meta">
          <span>Donn14</span>
          <span>RPL 1 · SMKS PGRI Wlingi</span>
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
          <SectionHeading number="01" label="Tentang" title="Tentang Saya" />
          <div className="about-layout">
            <article className="about-block">
              <h3>Minat Saat Ini</h3>
              <p>
                Saya sedang mempelajari PHP dan database, serta tertarik pada
                pemecahan masalah (problem solving) dalam pengembangan web.
              </p>
            </article>

            <article className="about-block">
              <h3>Tentang Portofolio Ini</h3>
              <p>
                Portofolio ini mencatat hal yang sedang saya pelajari dan karya
                yang saya buat.
              </p>
            </article>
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
          <SectionHeading
            number="02"
            label="Perjalanan"
            title="Pendidikan dan PKL"
          />
          <div className="timeline">
            {journey.map((item) => (
              <article className="timeline-entry" key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.technologies.length > 0 && (
                    <ul className="timeline-tags" aria-label="Teknologi terkait">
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

type SkillItem = (typeof frontendSkills)[number]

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
          <SectionHeading
            number="03"
            label="Pembelajaran"
            title="Teknologi yang Saya Pelajari"
            description="Daftar ini mencakup teknologi yang saya gunakan maupun pelajari. Saat ini, fokus belajar saya adalah PHP dan database."
          />
          <div className="skills-layout">
            <SkillGroup
              title="Frontend"
              description="Teknologi untuk membangun antarmuka web."
              items={frontendSkills}
            />
            <SkillGroup
              title="Peralatan & Alur Kerja"
              description="Perangkat untuk mengelola kode dan berkolaborasi."
              items={toolSkills}
            />
            <SkillGroup
              title="Backend & Data"
              description="Bidang yang sedang saya pelajari."
              items={backendSkills}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Projects() {
  const [technology, setTechnology] = useState('Semua')
  const [selectedProject, setSelectedProject] = useState<(typeof portfolio.projects)[number] | null>(null)
  const technologies = ['Semua', ...new Set(portfolio.projects.flatMap((project) => project.technologies))]
  const projects = portfolio.projects.filter((project) => technology === 'Semua' || project.technologies.includes(technology))
  return (
    <section className="projects-section section-space" id="projects">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            number="04"
            label="Proyek"
            title="Proyek Pilihan"
          />
          <div className="project-filters" aria-label="Filter teknologi proyek">
            {technologies.map((item) => <button key={item} type="button" aria-pressed={technology === item} onClick={() => setTechnology(item)}>{item}</button>)}
          </div>
          {projects.map((project) => <article className="project-showcase project-featured" key={project.id}>
            <a
              className="project-preview jastip-preview"
              href="#project-detail"
              onClick={(event) => { event.preventDefault(); setSelectedProject(project) }}
              aria-label={`Lihat detail ${project.title}`}
            >
              <img
                src="/jastip-bydsi-hero.jpg"
                alt={project.imageAlt}
                width="1200"
                height="896"
                decoding="async"
                loading="lazy"
              />
              <span className="preview-brand">
                <img src="/jastip-bydsi-brand.png" alt="" aria-hidden="true" />
                <span>Jastip byDSI</span>
              </span>
              <span className="preview-caption">Luxury Sourcing Concierge</span>
            </a>

            <div className="project-description">
              <div className="project-eyebrow">
                <span>01</span>
                <span>Proyek Unggulan · Pengembangan Web</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-copy">{project.description}</p>
              <p className="project-role">{project.role}</p>
              <a
                className="project-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                Lihat Website <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>)}
          {selectedProject && <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Tutup detail">Tutup</button><h3 id="project-modal-title">{selectedProject.title}</h3><p>{selectedProject.description}</p><p>{selectedProject.role}</p><p>Teknologi: {selectedProject.technologies.join(', ')}</p><a href={selectedProject.url} target="_blank" rel="noreferrer">Buka proyek <ArrowUpRight size={15} /></a></section></div>}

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
          <SectionHeading
            number="05"
            label="Kontak"
            title="Kontak & Profil"
          />
          <div className="contact-layout">
            <p>
              Hubungi saya melalui email atau WhatsApp. Profil GitHub dan media
              sosial saya juga tersedia di sini.
            </p>
            <div className="contact-links">
              {contactLinks.map(({ label, value, href, icon: Icon, external }) => (
                <a
                  key={label}
                  className={label === 'WhatsApp' ? 'contact-whatsapp' : undefined}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={
                    label === 'WhatsApp'
                      ? 'Mulai percakapan melalui WhatsApp'
                      : undefined
                  }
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
        <a className="footer-brand" href="#home" aria-label="Donn14, kembali ke atas">
          Donn<span>14</span>
        </a>
        <p>Ruang untuk memperkenalkan diri dan karya.</p>
        <div className="footer-right">
          <span>© {new Date().getFullYear()} Donn14</span>
          <a href={githubProfile} target="_blank" rel="noreferrer" aria-label="GitHub Donn.144p">
            <Github size={15} aria-hidden="true" />
          </a>
          <a href="#home" aria-label="Kembali ke atas">
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-3 focus:text-white"
        href="#main-content"
      >
        Lewati ke konten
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
