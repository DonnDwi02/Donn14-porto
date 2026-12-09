import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react'
import { portfolio } from '../data'

type PortfolioProject = (typeof portfolio.projects.items)[number]

export function ProjectDetail({
  project,
  onBack,
}: {
  project: PortfolioProject
  onBack: () => void
}) {
  return (
    <div className="project-detail-page">
      <header className="project-detail-header page-width">
        <a
          className="project-detail-back"
          href="/#projects"
          onClick={(event) => {
            event.preventDefault()
            onBack()
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {portfolio.ui.backToProjects}
        </a>
        <a className="brand" href="/#home" aria-label={portfolio.ui.homeLabel}>
          {portfolio.name}<span className="brand-dot">.</span>
        </a>
      </header>

      <main className="project-detail-main page-width" id="main-content" tabIndex={-1}>
        <header className="project-detail-heading">
          <p className="section-label">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="project-detail-year">{project.year}</p>
          <p className="project-detail-tagline">{project.tagline}</p>
          <p className="project-detail-description">{project.description}</p>
        </header>

        <img
          className="project-detail-image"
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="eager"
          fetchPriority="high"
        />

        <div className="project-detail-information">
          <section className="project-detail-block">
            <h2>{portfolio.ui.projectRole}</h2>
            <p>{project.role}</p>
          </section>
          <section className="project-detail-block">
            <h2>{portfolio.ui.projectStack}</h2>
            <ul className="project-detail-technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="project-detail-actions">
          <a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">
            {portfolio.ui.openProject} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {project.repository && (
            <a className="button button-secondary" href={project.repository} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden="true" />
              {portfolio.ui.openRepository}
            </a>
          )}
        </div>
      </main>
    </div>
  )
}
