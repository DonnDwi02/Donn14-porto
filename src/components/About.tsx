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
