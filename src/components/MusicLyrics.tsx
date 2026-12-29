import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { AudioLines, Crosshair, RotateCcw, X } from 'lucide-react'

type Lyric = { time: number; text: string }

const lyricsCache = new Map<number, Lyric[]>()

const starShape = 'M16 0C17.8 12.6 19.4 14.2 32 16C19.4 17.8 17.8 19.4 16 32C14.2 19.4 12.6 17.8 0 16C12.6 14.2 14.2 12.6 16 0Z'

// Leave the middle of the viewport clear for the page and playback controls.
const skyStars = [
  [4, 15, 21], [12, 7, 10], [27, 3, 15], [2, 37, 9], [5, 56, 15],
  [2, 74, 20], [7, 89, 10], [19, 96, 14], [39, 93, 8],
  [96, 9, 16], [83, 5, 21], [69, 3, 9], [98, 25, 11], [95, 42, 20],
  [98, 59, 10], [96, 81, 18], [88, 94, 9], [73, 97, 16],
].map(([x, y, size], index) => (
  <svg
    key={index}
    viewBox="0 0 32 32"
    style={{ left: `${x}%`, top: `${y}%`, width: size, '--delay': `${(index * 137) % 540}ms` } as CSSProperties}
  >
    <path d={starShape} />
  </svg>
))

function starPhase(time: number, peak?: number) {
  if (peak === undefined || time < peak - 1) return 'off'
  return time < peak - 0.25 ? 'rising' : 'lit'
}

function parseLyrics(lrc: string) {
  const lines: Lyric[] = []
  for (const row of lrc.split(/\r?\n/)) {
    const timestamps = /\[(\d+):(\d+(?:\.\d+)?)\]/g
    const text = row.replace(timestamps, '').trim()
    for (const match of row.matchAll(timestamps)) {
      lines.push({ time: Number(match[1]) * 60 + Number(match[2]), text })
    }
  }
  return lines.sort((a, b) => a.time - b.time)
}

type MusicLyricsProps = {
  lyricsId: number
  starTimes?: number[]
  playing: boolean
  position: number
  duration: number
  onSeek: (seconds: number) => void
}

export function MusicLyrics({ lyricsId, starTimes, playing, position, duration, onSeek }: MusicLyricsProps) {
  const [lines, setLines] = useState(() => lyricsCache.get(lyricsId))
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const [following, setFollowing] = useState(true)
  const [aligning, setAligning] = useState(false)
  const [offset, setOffset] = useState<number | null>(null)
  const viewport = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (lines) return
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 10000)
    let cancelled = false
    async function load() {
      try {
        const response = await fetch(`https://lrclib.net/api/get/${lyricsId}`, {
          headers: { 'Lrclib-Client': 'Donn14-porto v1.0 (https://myportogw-donn.vercel.app/)' },
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Lyrics unavailable')
        const data = await response.json()
        const parsed = parseLyrics(data.syncedLyrics ?? '')
        if (!parsed.some(line => line.text)) throw new Error('Missing timestamps')
        if (cancelled) return
        lyricsCache.set(lyricsId, parsed)
        setLines(parsed)
      } catch {
        if (!cancelled) setFailed(true)
      } finally {
        window.clearTimeout(timeout)
      }
    }
    void load()
    return () => {
      cancelled = true
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [lyricsId, lines, attempt])

  const time = position + (offset ?? 0)
  const next = lines?.findIndex(line => line.time > time) ?? 0
  const current = next < 0 ? (lines?.length ?? 0) - 1 : next - 1
  function starForLine(index: number) {
    if (!lines || index < 0) return
    const end = lines[index + 1]?.time ?? duration
    return starTimes?.find(at => at >= lines[index].time && at < end)
  }
  const phase = aligning ? 'off' : starPhase(time, starForLine(current))
  const follow = following && !aligning
  const tabIndex = !aligning && lines?.[current]?.text ? current : lines?.findIndex(line => line.text)

  const resumeTimer = useRef<number | undefined>(undefined)

  function pauseFollowing() {
    if (aligning) return
    setFollowing(false)
    window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => setFollowing(true), 2500)
  }

  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  useLayoutEffect(() => {
    const box = viewport.current
    if (!box || !follow) return
    const row = box.children[Math.max(current, 0)] as HTMLElement | undefined
    if (!row) return
    const center = () => box.scrollTo({ top: row.offsetTop + (row.offsetHeight - box.clientHeight) / 2 })
    center()
    const observer = new ResizeObserver(center)
    observer.observe(box)
    return () => observer.disconnect()
  }, [current, follow, lines])

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'))
    const index = buttons.indexOf(event.target as HTMLButtonElement)
    const nextButton = buttons[index + (event.key === 'ArrowDown' ? 1 : -1)]
    if (!nextButton) return
    pauseFollowing()
    nextButton.focus()
  }

  function selectLine(line: Lyric) {
    const seconds = line.time - (offset ?? 0)
    if (aligning || seconds < 0 || seconds > duration) {
      setOffset(line.time - position)
      setAligning(false)
    } else {
      onSeek(seconds)
    }
    setFollowing(true)
  }

  return (
    <section className="music-lyrics" aria-label="Lirik lagu">
      {starTimes && createPortal(
        <div className="lyric-sky" data-phase={phase} data-playing={playing} aria-hidden="true">
          {skyStars}
          <i />
          <i />
        </div>,
        document.getElementById('root')!,
      )}
      <div className="lyrics-heading">
        <AudioLines size={16} aria-hidden="true" />
        <strong>Lirik</strong>
        <a href="https://lrclib.net/" target="_blank" rel="noreferrer">LRCLIB</a>
        {lines && (
          <div className="lyrics-actions">
            {aligning ? <span>Pilih baris yang terdengar</span> : !following && (
              <button type="button" onClick={() => setFollowing(true)}>Ikuti lagu</button>
            )}
            {offset !== null && !aligning && (
              <button type="button" aria-label="Reset waktu lirik" title="Reset waktu lirik" onClick={() => { setOffset(null); setFollowing(true) }}>
                <RotateCcw size={14} />
              </button>
            )}
            <button
              type="button"
              title={aligning ? 'Batal' : 'Sesuaikan waktu lirik'}
              aria-label={aligning ? 'Batal' : 'Sesuaikan waktu lirik'}
              onClick={() => { setAligning(!aligning); setFollowing(true) }}
            >
              {aligning ? <X size={16} /> : <Crosshair size={16} />}
            </button>
          </div>
        )}
      </div>
      {lines ? (
        <div
          className="lyrics-scroll"
          ref={viewport}
          onWheel={pauseFollowing}
          onTouchMove={pauseFollowing}
          onScroll={following ? undefined : pauseFollowing}
          onKeyDown={navigate}
        >
          {lines.map((line, index) => {
            const active = !aligning && index === current
            return (
              <button
                key={index}
                type="button"
                className="lyrics-line"
                tabIndex={index === tabIndex ? 0 : -1}
                aria-current={active ? 'true' : undefined}
                disabled={!line.text}
                onClick={() => selectLine(line)}
              >
                {line.text || <span aria-label="Musik instrumental">•••</span>}
                {starForLine(index) !== undefined && (
                  <svg
                    className="lyric-star"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    data-phase={active ? phase : 'off'}
                  >
                    <path d={starShape} />
                  </svg>
                )}
              </button>
            )
          })}
        </div>
      ) : (
        <div className="lyrics-message" role="status">
          {failed ? (
            <>Lirik belum bisa dimuat.
              <button type="button" onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>Coba lagi</button>
            </>
          ) : 'Memuat lirik…'}
        </div>
      )}
    </section>
  )
}
