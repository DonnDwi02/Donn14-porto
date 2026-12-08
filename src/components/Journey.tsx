import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Journey() {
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
