import { useState, type CSSProperties, type PointerEvent } from 'react'
import { Download } from 'lucide-react'
import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 })

  const moveCard = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    setCardTilt({ x: (0.5 - y) * 9, y: (x - 0.5) * 9 })
  }

  const resetCard = () => setCardTilt({ x: 0, y: 0 })

  return (
    <section className="about-section section-space" id="about">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.about.section} />
          <div className="about-layout">
            <figure
              className="about-image-frame"
              onPointerMove={moveCard}
              onPointerLeave={resetCard}
              style={{ '--card-rotate-x': `${cardTilt.x}deg`, '--card-rotate-y': `${cardTilt.y}deg` } as CSSProperties}
            >
              <img className="about-image" src={portfolio.profile.image} alt={portfolio.profile.imageAlt} width="256" height="256" loading="lazy" />
              <span className="about-card-orbit" aria-hidden="true" />
              <figcaption className="about-card-caption">
                <span className="about-card-status"><i aria-hidden="true" /> Fokus: Web Development</span>
                <span className="about-card-name">{portfolio.name}<small>Junior Web Developer</small></span>
                <span className="about-card-index" aria-hidden="true">01 / ABOUT</span>
              </figcaption>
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
