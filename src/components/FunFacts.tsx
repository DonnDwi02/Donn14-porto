import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { MusicPlayer } from './MusicPlayer'
import hobbyGaming from '../assets/portfolio/hobby-gaming.webp'
import hobbyMovie from '../assets/portfolio/hobby-movie.webp'
import hobbyBadminton from '../assets/portfolio/hobby-badminton.webp'
import gameMlbb from '../assets/portfolio/game-mlbb.webp'
import gameMagicChess from '../assets/portfolio/game-magic-chess.webp'
import gameSpiderman from '../assets/portfolio/game-spiderman.webp'
import filmBreakingBad from '../assets/portfolio/film-breaking-bad.webp'
import filmBetterCallSaul from '../assets/portfolio/film-better-call-saul.webp'
import filmNowYouSeeMe from '../assets/portfolio/film-now-you-see-me.webp'
import animeAot from '../assets/portfolio/anime-aot.webp'
import animeVinland from '../assets/portfolio/anime-vinland.webp'
import animeBleach from '../assets/portfolio/anime-bleach.webp'

export default function FunFacts() {
  const facts = portfolio.funFacts
  const collections = [
    { fact: facts.games, number: '04' },
    { fact: facts.screen, number: '05' },
    { fact: facts.anime, number: '06' },
  ]
  const visualItems = {
    [facts.hobbies.title]: [
      { label: facts.hobbies.items[0], image: hobbyGaming, alt: 'Bermain game di depan komputer' },
      { label: facts.hobbies.items[1], image: hobbyMovie, alt: 'Suasana menonton film di bioskop' },
      { label: facts.hobbies.items[2], image: hobbyBadminton, alt: 'Pemain badminton di lapangan' },
    ],
    [facts.games.title]: [
      { label: facts.games.items[0], image: gameMlbb, alt: 'Logo Mobile Legends: Bang Bang' },
      { label: facts.games.items[1], image: gameMagicChess, alt: 'Logo Magic Chess: Go Go' },
      { label: facts.games.items[2], image: gameSpiderman, alt: 'Logo Marvel Spider-Man: Miles Morales' },
    ],
    [facts.screen.title]: [
      { label: facts.screen.items[0], image: filmBreakingBad, alt: 'Poster Breaking Bad' },
      { label: facts.screen.items[1], image: filmBetterCallSaul, alt: 'Poster Better Call Saul' },
      { label: facts.screen.items[2], image: filmNowYouSeeMe, alt: 'Poster Now You See Me' },
    ],
    [facts.anime.title]: [
      { label: facts.anime.items[0], image: animeAot, alt: 'Poster Attack on Titan' },
      { label: facts.anime.items[1], image: animeVinland, alt: 'Poster Vinland Saga' },
      { label: facts.anime.items[2], image: animeBleach, alt: 'Poster Bleach' },
    ],
  }

  return (
    <section className="fun-facts-section section-space" id="fun-facts">
      <div className="page-width">
        <Reveal>
          <SectionHeading {...facts.section} />
          <div className="fun-facts-grid">
            <article className="fun-fact-card fun-fact-career">
              <span className="fun-fact-index">01</span>
              <h3>{facts.career.title}</h3>
              <p>{facts.career.text}</p>
            </article>
            <article className="fun-fact-card" key={facts.hobbies.title}>
              <span className="fun-fact-index">02</span>
              <h3>{facts.hobbies.title}</h3>
              <div className="fun-fact-visual-grid fun-fact-visual-hobbies">
                {visualItems[facts.hobbies.title].map((item) => (
                  <figure className="fun-fact-visual-tile" key={item.label}>
                    <div className="fun-fact-visual-image"><img src={item.image} alt={item.alt} loading="lazy" /></div>
                    <figcaption>{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
            <MusicPlayer />
            {collections.map(({ fact, number }) => (
              <article className="fun-fact-card" key={fact.title}>
                <span className="fun-fact-index">{number}</span>
                <h3>{fact.title}</h3>
                {fact.title === facts.games.title && <p>{facts.games.text}</p>}
                <div className={`fun-fact-visual-grid ${fact.title === facts.games.title ? 'fun-fact-visual-games' : fact.title === facts.screen.title || fact.title === facts.anime.title ? 'fun-fact-visual-posters' : 'fun-fact-visual-hobbies'} ${fact.title === facts.anime.title ? 'fun-fact-visual-anime' : ''}`}>
                  {visualItems[fact.title as keyof typeof visualItems].map((item) => (
                    <figure className="fun-fact-visual-tile" key={item.label}>
                      <div className="fun-fact-visual-image">
                        <img src={item.image} alt={item.alt} loading="lazy" />
                      </div>
                      <figcaption>{item.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

