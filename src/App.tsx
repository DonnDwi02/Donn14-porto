import { useEffect } from 'react'
import { portfolio } from './data'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function App() {
  useEffect(() => {
    document.title = portfolio.metadata.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', portfolio.metadata.description)
  }, [])

  return (
    <>
      <a
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-3 focus:text-white"
        href="#main-content"
      >
        {portfolio.ui.skipLink}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
