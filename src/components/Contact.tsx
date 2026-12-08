import { ArrowUpRight, MapPin } from 'lucide-react'
import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section className="contact-section section-space" id="contact">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.contacts.section} />
          <div className="contact-layout">
            <a
              className="contact-map"
              href={portfolio.contacts.mapHref}
              target="_blank"
              rel="noreferrer"
              aria-label={portfolio.contacts.mapLinkLabel}
            >
              <span className="map-road map-road-one" /><span className="map-road map-road-two" />
              <span className="map-road map-road-three" /><span className="map-road map-road-four" />
              <span className="map-marker"><MapPin size={18} /></span>
              <span className="map-label">
                {portfolio.contacts.mapLabel} <ArrowUpRight size={12} aria-hidden="true" />
              </span>
            </a>
            <div className="contact-links">
              {portfolio.contacts.links.map(({
                label,
                value,
                href,
                icon: Icon,
                external,
                variant,
                ariaLabel,
              }) => (
                <a
                  key={label}
                  className={[
                    external && 'contact-link-external',
                    variant === 'whatsapp' && 'contact-whatsapp',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={ariaLabel}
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
