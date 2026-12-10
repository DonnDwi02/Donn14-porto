import { useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { portfolio } from '../data'

export function Hero() {
  const [photoTilt, setPhotoTilt] = useState({ x: 0, y: 0 })

  const movePhoto = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    setPhotoTilt({ x: (0.5 - y) * 10, y: (x - 0.5) * 10 })
  }

  const resetPhoto = () => setPhotoTilt({ x: 0, y: 0 })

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
          <a className="button button-ghost" href={portfolio.profile.cv} download>
            {portfolio.profile.downloadCv} <Download size={16} aria-hidden="true" />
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
        <img
          className="profile-image"
          src={portfolio.profile.image}
          alt={portfolio.profile.imageAlt}
          width="256"
          height="256"
          style={{ '--photo-rotate-x': `${photoTilt.x}deg`, '--photo-rotate-y': `${photoTilt.y}deg` } as CSSProperties}
        />
      </figure>
    </section>
  )
}
