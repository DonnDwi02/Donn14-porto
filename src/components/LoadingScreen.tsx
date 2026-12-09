import { useEffect, useState } from 'react'

export function LoadingScreen() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 2000)
    return () => window.clearTimeout(timeout)
  }, [])

  if (!visible) return null

  return (
    <div className="loading-screen" role="status" aria-label="Portofolio sedang dimuat">
      <div className="loading-screen-content">
        <span className="loading-screen-brand">Donn14</span>
        <span className="loading-screen-label">PORTFOLIO LOADING</span>
        <span className="loading-screen-progress" aria-hidden="true">
          <span />
        </span>
      </div>
    </div>
  )
}
