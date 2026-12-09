import { useEffect, useRef } from 'react'
import { portfolio } from '../data'

export function AboutTicker() {
  const greeting = `Hello, I'm ${portfolio.profile.fullName}`
  const role = 'Junior Web Developer & Business Analyst'
  const greetingCopyRef = useRef<HTMLSpanElement>(null)
  const roleCopyRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const greetingCopy = greetingCopyRef.current
    const roleCopy = roleCopyRef.current
    const greetingTrack = greetingCopy?.parentElement
    if (!greetingCopy || !roleCopy || !greetingTrack) return

    const matchSpeed = () => {
      const roleWidth = roleCopy.getBoundingClientRect().width
      if (!roleWidth) return

      const baseDuration = 36
      const greetingDuration = baseDuration * greetingCopy.getBoundingClientRect().width / roleWidth
      greetingTrack.style.animationDuration = `${greetingDuration}s`
    }

    matchSpeed()
    const observer = new ResizeObserver(matchSpeed)
    observer.observe(greetingCopy)
    observer.observe(roleCopy)
    return () => observer.disconnect()
  }, [greeting, role])

  return (
    <div className="about-ticker" aria-label={`${greeting}. ${role}.`}>
      <div className="about-ticker-row about-ticker-row-right" aria-hidden="true">
        <div className="about-ticker-track">
          {[0, 1, 2].map((copy) => <span className="about-ticker-copy" key={copy} ref={copy === 0 ? greetingCopyRef : undefined}>{greeting}</span>)}
        </div>
      </div>
      <div className="about-ticker-row about-ticker-row-left" aria-hidden="true">
        <div className="about-ticker-track">
          {[0, 1, 2].map((copy) => <span className="about-ticker-copy" key={copy} ref={copy === 0 ? roleCopyRef : undefined}>{role}</span>)}
        </div>
      </div>
    </div>
  )
}
