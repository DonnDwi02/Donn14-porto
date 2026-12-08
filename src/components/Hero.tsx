import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data'

export function Hero() {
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

      <figure className="profile-panel">
        <img
          className="profile-image"
          src={portfolio.profile.image}
          alt={portfolio.profile.imageAlt}
          width="256"
          height="256"
        />
        <figcaption className="profile-badges">
          {portfolio.profile.badges.map(({ label, icon: Icon }) => (
            <span className="profile-badge" key={label}><Icon size={16} />{label}</span>
          ))}
        </figcaption>
      </figure>
    </section>
  )
}
