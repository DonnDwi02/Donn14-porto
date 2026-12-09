import { portfolio } from '../data'

export function AboutTicker() {
  const greeting = `Hello, I'm ${portfolio.profile.fullName}`
  const role = 'Junior Web Developer & Business Analyst'

  return (
    <div className="about-ticker" aria-label={`${greeting}. ${role}.`}>
      <div className="about-ticker-row about-ticker-row-right" aria-hidden="true">
        <div className="about-ticker-track">
          {[0, 1, 2].map((copy) => <span className="about-ticker-copy" key={copy}>{greeting}</span>)}
        </div>
      </div>
      <div className="about-ticker-row about-ticker-row-left" aria-hidden="true">
        <div className="about-ticker-track">
          {[0, 1, 2].map((copy) => <span className="about-ticker-copy" key={copy}>{role}</span>)}
        </div>
      </div>
    </div>
  )
}
