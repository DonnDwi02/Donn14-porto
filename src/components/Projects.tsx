import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Projects() {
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
              <div className="project-heading">
                <h3>{project.title}</h3>
                <span className="project-year">{project.year}</span>
              </div>
              <div className="project-tags" aria-label={portfolio.ui.technologiesLabel}>
                {project.technologies.map((item) => <span key={item}>{item}</span>)}
              </div>
              <p className="project-copy">{project.description}</p>
              <div className="project-card-actions">
                <a className="project-link" href="#project-detail" onClick={(event) => { event.preventDefault(); projectTriggerRef.current = event.currentTarget; setSelectedProject(project) }}>
                  {portfolio.ui.projectDetails} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {project.repository && (
                  <a
                    className="project-open"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${portfolio.ui.openRepository}: ${project.title}`}
                  >
                    <Github size={15} aria-hidden="true" />
                  </a>
                )}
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
                {selectedProject.repository && (
                  <a href={selectedProject.repository} target="_blank" rel="noreferrer">
                    {portfolio.ui.openRepository} <Github size={15} aria-hidden="true" />
                  </a>
                )}
              </section>
            </div>
          )}

        </Reveal>
      </div>
    </section>
  )
}
