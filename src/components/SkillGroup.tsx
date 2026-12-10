import { portfolio } from '../data'
import type { CSSProperties } from 'react'
import { techBrandIcons } from '../brandIcons'

type SkillItem = (typeof portfolio.skills.groups)[number]['items'][number]

export function SkillGroup({
  title,
  description,
  items,
}: {
  title: string
  description: string
  items: SkillItem[]
}) {
  return (
    <article className="skill-group">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="skill-grid">
        {items.map(({ name, icon: Icon }) => {
          const brand = techBrandIcons[name]

          return (
            <div
              className={`skill-item${brand ? ' skill-item-branded' : ''}${name === 'GitHub' ? ' skill-item-github' : ''}${name === 'Express' ? ' skill-item-express' : ''}`}
              key={name}
              title={name}
              style={brand ? { '--skill-brand': `#${brand.color}` } as CSSProperties : undefined}
            >
              <span className="skill-icon" aria-hidden="true">
                {brand ? (
                  <img src={brand.src} alt="" />
                ) : (
                  <Icon size={20} strokeWidth={1.7} />
                )}
              </span>
              <span className="skill-name">{name}</span>
            </div>
          )
        })}
      </div>
    </article>
  )
}
