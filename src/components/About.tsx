import { Download } from 'lucide-react'
import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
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
                <a className="button button-secondary about-cv" href={portfolio.profile.cv} download>
                  {portfolio.profile.downloadCv} <Download size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

        </Reveal>
      </div>
    </section>
  )
}
