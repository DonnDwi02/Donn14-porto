import { ArrowUpRight, Github } from 'lucide-react'
import { portfolio } from '../data'

const githubProfile = portfolio.links.github

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <a className="footer-brand" href="#home" aria-label={portfolio.ui.backToTop}>
          {portfolio.name.slice(0, -2)}<span>{portfolio.name.slice(-2)}</span>
        </a>
        <p>{portfolio.ui.footerTagline}</p>
        <div className="footer-right">
          <span>{portfolio.ui.copyright} {new Date().getFullYear()} {portfolio.name}</span>
          <a href={githubProfile} target="_blank" rel="noreferrer" aria-label={portfolio.ui.githubLabel}>
            <Github size={15} aria-hidden="true" />
          </a>
          <a href="#home" aria-label={portfolio.ui.backToTop}>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
