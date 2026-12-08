import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SkillGroup } from './SkillGroup'

export function Skills() {
  return (
    <section className="skills-section section-space" id="skills">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...portfolio.skills.section} />
          <div className="skills-layout">
            {portfolio.skills.groups.map((group) => (
              <SkillGroup key={group.title} {...group} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
