import { portfolio } from '../data'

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
        {items.map(({ name, icon: Icon }) => (
          <div className="skill-item" key={name} title={name}>
            <span className="skill-icon" aria-hidden="true">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <span className="skill-name">{name}</span>
          </div>
        ))}
      </div>
    </article>
  )
}
