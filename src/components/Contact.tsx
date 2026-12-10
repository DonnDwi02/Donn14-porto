import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { contactBrandIcons } from '../brandIcons'

export function Contact() {
  return (
    <section className="contact-section section-space" id="contact">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.contacts.section} />
          <div className="contact-layout">
            <div className="contact-links">
              {portfolio.contacts.links.map(({
                label,
                value,
                href,
                icon: Icon,
                external,
                variant,
                ariaLabel,
              }) => {
                const brand = contactBrandIcons[label]
                return (
                  <a
                    key={label}
                    className={[
                      external && 'contact-link-external',
                      variant === 'whatsapp' && 'contact-whatsapp',
                      brand && `contact-brand-${brand.slug}`,
                    ].filter(Boolean).join(' ')}
                    style={brand ? { '--contact-brand': brand.color } as CSSProperties : undefined}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={ariaLabel}
                  >
                    {brand ? (
                      <span className="contact-brand-icon" aria-hidden="true">
                        <img src={brand.src} alt="" />
                      </span>
                    ) : (
                      <Icon size={17} aria-hidden="true" />
                    )}
                    <span>
                      <small>{label}</small>
                      {value}
                    </span>
                    {external && <ArrowUpRight size={16} aria-hidden="true" />}
                  </a>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
