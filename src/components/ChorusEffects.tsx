import { memo, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { ChorusEffect } from '../data'
import './ChorusEffects.css'

type Theme = ChorusEffect['theme']

const starShape = 'M16 0C17.8 12.6 19.4 14.2 32 16C19.4 17.8 17.8 19.4 16 32C14.2 19.4 12.6 17.8 0 16C12.6 14.2 14.2 12.6 16 0Z'

// Leave the middle of the viewport clear for the page and playback controls.
const skyStars = [
  [4, 15, 20], [21, 4, 11], [2, 37, 12], [5, 63, 15], [18, 94, 12],
  [81, 7, 14], [97, 41, 18], [98, 64, 9], [96, 81, 18], [78, 96, 13],
].map(([x, y, size], index) => (
  <svg
    className="spark"
    key={index}
    viewBox="0 0 32 32"
    style={{ left: `${x}%`, top: `${y}%`, width: size, '--delay': `${(index * 137) % 540}ms` } as CSSProperties}
  >
    <path d={starShape} />
  </svg>
))

const icons = {
  bloom: <>
    <path d="M16 28Q3 17 16 2Q29 17 16 28" />
    <path d="M16 28Q2 28 1 10Q13 12 16 24Q19 12 31 10Q30 28 16 28" stroke="var(--spark-glow)" />
  </>,
  echo: <>
    <path fill="none" stroke="currentColor" strokeWidth="2" d="M4 28H28M7 28V5H24V28" />
    <path d="M7 5L20 2V30L7 28ZM16 15V18H18V15Z" fillRule="evenodd" />
  </>,
  tide: <path d="M1 14Q6 9 11 14T21 14T31 14M1 21Q6 16 11 21T21 21T31 21" fill="none" stroke="currentColor" strokeWidth="2.5" />,
  sky: <path d={starShape} />,
  city: <path d="M2 7H10L18 16L10 25H2L10 16ZM15 7H22L30 16L22 25H15L23 16Z" />,
}

export function LyricAccent({ theme, text, untilPeak }: { theme: Theme; text: string; untilPeak: number }) {
  const split = text.lastIndexOf(' ') + 1
  const phase = untilPeak > 1 ? 'off' : untilPeak > 0.25 ? 'rising' : 'lit'
  return <>
    {text.slice(0, split)}
    <span className="lyric-tail">
      {text.slice(split)}
      <svg className={`lyric-accent accent-${theme}`} viewBox="0 0 32 32" aria-hidden="true" data-phase={phase}>
        <g>{icons[theme]}</g>
      </svg>
    </span>
  </>
}

function Magnolia() {
  return <>
    <svg className="magnolia-branch" viewBox="0 0 220 150">
      <defs>
        <linearGradient id="silk" x2="0" y2="1">
          <stop stopColor="#fff4db" /><stop offset=".5" stopColor="#f7b7a7" /><stop offset="1" stopColor="#a64049" />
        </linearGradient>
        <g id="magnolia-bud" fill="url(#silk)" stroke="#fff0d84d">
          <path d="M0 0Q-27-23-6-59Q12-51 0 0" />
          <path d="M0 0Q-9-39 19-50Q33-24 0 0" />
          <path d="M0 0Q-20-39-42-35Q-32 3 0 0" />
          <path d="M0 0Q6-27 39-25Q26 4 0 0" />
          <path d="M0 0Q-24-25-3-40Q16-26 0 0" />
          <path d="M-6-5L0 5L7-6L0-2Z" fill="#af8544" stroke="none" />
        </g>
      </defs>
      <path d="M-8 144Q64 86 78 45L72 75Q123 53 180 80Q116 63 65 83L-3 156Z" fill="#866247" />
      <use href="#magnolia-bud" transform="translate(44 98) rotate(-23) scale(1.15)" />
      <use href="#magnolia-bud" transform="translate(77 52) rotate(16) scale(.58)" />
      <use href="#magnolia-bud" transform="translate(148 73) rotate(55) scale(.67)" />
    </svg>
    {Array.from({ length: 14 }, (_, n) => (
      <i className="falling-petal" key={n} style={{
        left: `${(n % 2 ? 99 : 1) + (n % 2 ? -1 : 1) * ((n * 13) % 7)}%`,
        animationDelay: `-${n * 1.73}s`, animationDuration: `${8 + n % 5}s`,
      }} />
    ))}
  </>
}

function Multo() {
  return <>
    <div className="echo-mist" />
    <div className="echo-door"><i /></div>
    <svg className="echo-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
      {[0, 1, 2, 3].map(n => (
        <path key={n} d={`M${96 + n} 0 Q${100 - n * 4} 28 97 56 T${91 + n * 4} 105`} />
      ))}
    </svg>
  </>
}

function Tide() {
  return <>
    <div className="tide-moon" />
    {[0, 1].map(layer => (
      <svg key={layer} className="tide-waves" viewBox="0 0 1000 100" preserveAspectRatio="none">
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M0 ${25 + 11 * i} Q135 ${-15 + 11 * i} 250 ${28 + 9 * i} T500 ${25 + i * 12} T750 ${24 + i * 10} T1000 ${20 + i * 12}`} />
        ))}
      </svg>
    ))}
  </>
}

function City() {
  return <>
    <svg className="city-silhouette" viewBox="0 0 220 140">
      <defs>
        <linearGradient id="city-night" x2="0" y2="1">
          <stop stopColor="#243952" /><stop offset="1" stopColor="#0a1322" />
        </linearGradient>
        <pattern id="city-windows" width="18" height="25" patternUnits="userSpaceOnUse">
          <path d="M2 2h3M8 2h2M14 6h2M4 15h3M8 19h6M1 23h3" stroke="#a1d7ee" strokeWidth="1.5" />
          <path d="M2 6h3M10 11h5M9 15h2M4 19h2M14 23h2" stroke="#f7c488" strokeWidth="1.5" />
        </pattern>
        <path id="city-roofs" d="M0 33H11V41H17V76H22V20H26V14H36V20H40V90H51V63L68 54V106H79V85H85V81H92V85H96V116H114V98H129V121H151V113H160V127H185V132H220V140H0Z" />
        <g id="city-shore">
          <path d="M15 100V53H40V77H46V35H57V81H73V64H83V97H102V68H110V105H132V90H143V112H155V95H165V116H179V107H189V121H201V140H15Z" fill="#406285" opacity=".34" />
          <use href="#city-roofs" fill="url(#city-night)" />
          <use href="#city-roofs" fill="url(#city-windows)" opacity=".72" />
          <path d="M31 14V3M23 22H39M52 65L67 57M80 87H95M115 99H128" stroke="#b9e1ff" fill="none" />
          <circle cx="31" cy="3" r="1.6" fill="#ffc684" />
        </g>
      </defs>
      <use href="#city-shore" />
    </svg>
    <svg className="city-silhouette city-far" viewBox="0 0 220 140">
      <use href="#city-shore" />
    </svg>
    <div className="city-trails"><i /><i /></div>
  </>
}

const blossoms = [
  [40, 68, 1], [30, 87, .6], [21, 120, .8], [84, 146, .85], [71, 157, .6],
  [51, 204, 1.1], [50, 225, .55], [89, 223, .7], [20, 254, .75], [11, 291, 1.2],
  [58, 308, .8], [51, 327, .62], [73, 372, 1], [97, 353, .62], [115, 323, .88],
  [41, 412, 1.2], [61, 420, .68], [115, 406, .93], [130, 403, .55],
  [148, 428, 1.1], [181, 400, .8], [188, 416, .55], [116, 464, 1.25],
]

function FloweringTrees() {
  return <>
    <svg className="her-tree" viewBox="0 0 210 480">
      <defs>
        <g id="her-flower">
          <path d="M0 1Q7-18 20-14Q14-4 0 1M-1 2Q-9 15-19 11Q-9 2-1 2" fill="#68723c" />
          {[0, 72, 144, 216, 288].map(angle => (
            <path key={angle} d="M0 0C-5-2-7-9-3-12Q0-14 1-11Q7-15 5-7L0 0" transform={`rotate(${angle})`} fill="#fff0cf" stroke="#dcaa78" strokeWidth=".8" />
          ))}
          <circle r="3.4" fill="#b05e27" /><circle r="2" fill="#ffcc63" />
        </g>
        <g id="her-branches">
          <path d="M-16 494Q39 434 16 381Q-12 310 8 248Q32 194 12 146L22 174Q41 233 19 257Q-1 326 33 382Q59 428 28 492Z" fill="#261f1d" stroke="#a97949" strokeWidth="2" />
          <g fill="none" stroke="#49342a" strokeLinecap="round">
            <path strokeWidth="7" d="M21 394Q57 399 63 356L58 310M26 412Q52 411 88 441L144 429L187 414M13 268L53 222L47 189" />
            <path strokeWidth="3.5" d="M16 391L26 414L16 452M18 174L8 130L29 95L41 62M16 128L20 98M25 180Q62 177 88 136M51 216L85 225L99 208M60 362L91 355L118 318M87 438L92 417L130 399M139 427L161 396L180 401M81 439L118 465L164 471" />
            <path stroke="#b68a55" strokeWidth="2" d="M7 474Q40 424 17 377L4 329L8 290M26 396Q55 401 60 356M54 422L86 443L122 435" />
          </g>
          {blossoms.map(([x, y, size], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47}) scale(${size})`}>
              <use href="#her-flower" style={{ transitionDelay: `${(480 - y) * 1.5}ms` }} />
            </g>
          ))}
        </g>
      </defs>
      <use href="#her-branches" />
    </svg>
    <svg className="her-tree her-tree-far" viewBox="0 0 210 480">
      <use href="#her-branches" />
    </svg>
    {skyStars}
    <i />
  </>
}

const scenes = { bloom: <Magnolia />, echo: <Multo />, tide: <Tide />, sky: <FloweringTrees />, city: <City /> }

type SceneProps = { theme: Theme; phase: 'off' | 'rising' | 'lit'; playing: boolean; highlight: boolean }

export const ChorusScene = memo(function ChorusScene({ theme, phase, playing, highlight }: SceneProps) {
  return createPortal(
    <div
      className={`chorus-scene chorus-${theme}`}
      data-phase={phase}
      data-playing={playing}
      data-highlight={highlight || undefined}
      aria-hidden="true"
    >
      {scenes[theme]}
    </div>,
    document.getElementById('root')!,
  )
})

