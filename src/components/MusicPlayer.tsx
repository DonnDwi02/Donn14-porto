import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { portfolio } from '../data'
import { MusicLyrics } from './MusicLyrics'

const { title, tracks } = portfolio.funFacts.music

function formatPlaybackTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const activeTrack = tracks[activeTrackIndex]
  const [isPlaying, setIsPlaying] = useState(false)
  const [message, setMessage] = useState('')
  const [playbackPosition, setPlaybackPosition] = useState(0)
  const [playbackDuration, setPlaybackDuration] = useState(activeTrack.duration)
  const [loadLyrics, setLoadLyrics] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    const panel = panelRef.current
    if (!audio || !panel) return
    if (!audio.hasAttribute('src')) audio.src = tracks[0].audio
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadLyrics(true)
        observer.disconnect()
      }
    }, { rootMargin: '500px' })
    observer.observe(panel)
    return () => {
      observer.disconnect()
      audio.pause()
    }
  }, [])

  // Reuse one audio element and call play directly from the tap, including on iOS.
  const selectTrack = useCallback((index: number) => {
    const audio = audioRef.current
    if (!audio) return
    const track = tracks[index]
    if (index !== indexRef.current || audio.error) {
      indexRef.current = index
      setActiveTrackIndex(index)
      setPlaybackPosition(0)
      setPlaybackDuration(track.duration)
      audio.src = track.audio
    }
    if (!audio.paused && !audio.ended) return
    setMessage('')
    void audio.play().catch(error => {
      if (error.name === 'AbortError' || index !== indexRef.current) return
      setIsPlaying(false)
      setMessage(error.name === 'NotAllowedError' ? 'Ketuk putar untuk melanjutkan.' : 'Lagu gagal dimuat. Ketuk putar untuk mencoba lagi.')
    })
  }, [])

  const play = useCallback(() => selectTrack(indexRef.current), [selectTrack])
  const pause = useCallback(() => audioRef.current?.pause(), [])
  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    const duration = Number.isFinite(audio.duration) ? audio.duration : tracks[indexRef.current].duration
    const target = Math.max(0, Math.min(seconds, duration))
    if (audio.readyState === 0 && audio.preload === 'none') audio.preload = 'metadata'
    audio.currentTime = target
    setPlaybackPosition(target)
  }, [])

  const skipPrevious = useCallback(() => {
    if ((audioRef.current?.currentTime ?? 0) > 3) seek(0)
    else selectTrack((indexRef.current - 1 + tracks.length) % tracks.length)
  }, [seek, selectTrack])
  const skipNext = useCallback(() => selectTrack((indexRef.current + 1) % tracks.length), [selectTrack])

  useEffect(() => {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return

    navigator.mediaSession.metadata = new MediaMetadata({
      title: activeTrack.title,
      artist: activeTrack.artist,
      album: 'Donn14 SPlaylist',
      artwork: [{ src: activeTrack.cover }],
    })
    return () => { navigator.mediaSession.metadata = null }
  }, [activeTrack])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
    return () => { navigator.mediaSession.playbackState = 'none' }
  }, [isPlaying])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return

    const session = navigator.mediaSession
    const handlers: Partial<Record<MediaSessionAction, MediaSessionActionHandler>> = {
      play,
      pause,
      nexttrack: skipNext,
      previoustrack: skipPrevious,
      seekto: (details) => {
        if (details.seekTime !== undefined) seek(details.seekTime)
      },
      seekbackward: (details) => seek((audioRef.current?.currentTime ?? 0) - (details.seekOffset ?? 10)),
      seekforward: (details) => seek((audioRef.current?.currentTime ?? 0) + (details.seekOffset ?? 10)),
    }

    for (const [action, handler] of Object.entries(handlers) as [MediaSessionAction, MediaSessionActionHandler][]) {
      try {
        session.setActionHandler(action, handler)
      } catch {
        // Some browsers expose Media Session but do not support every action.
      }
    }

    return () => {
      for (const action of Object.keys(handlers) as MediaSessionAction[]) {
        try {
          session.setActionHandler(action, null)
        } catch {
          // Ignore unsupported actions while cleaning up.
        }
      }
    }
  }, [pause, play, seek, skipNext, skipPrevious])

  useEffect(() => {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return
    const duration = playbackDuration
    if (duration <= 0) return

    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: 1,
        position: Math.min(playbackPosition, duration),
      })
    } catch {
      // Position state is optional and may be unavailable in some browsers.
    }
  }, [playbackDuration, playbackPosition])

  return (
    <article
      className="fun-fact-card fun-fact-music"
      data-playing={isPlaying}
      style={{
        '--album-color': activeTrack.color,
        '--aura-color': activeTrack.aura,
        '--drift-time': `${activeTrack.driftSeconds}s`,
      } as CSSProperties}
    >
      <div className="music-aura" aria-hidden="true" />
      <div className="music-heading">
        <span className="fun-fact-index">03</span>
        <h3>{title}</h3>
      </div>
      <div className="music-player-layout" ref={panelRef}>
        <div className="music-player-column">
          <div className="music-player-shell">
            <audio
              ref={audioRef}
              preload="none"
              onPlaying={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onTimeUpdate={({ currentTarget }) => setPlaybackPosition(currentTarget.currentTime)}
              onDurationChange={({ currentTarget }) => {
                if (Number.isFinite(currentTarget.duration)) setPlaybackDuration(currentTarget.duration)
              }}
              onEnded={({ currentTarget }) => { if (currentTarget.ended) skipNext() }}
              onError={() => {
                setIsPlaying(false)
                setMessage('Lagu gagal dimuat. Ketuk putar untuk mencoba lagi.')
              }}
            />
            <div className="music-sleeve" aria-hidden="true">
              <div className="music-vinyl" />
              <img src={activeTrack.cover} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="music-now-playing" aria-live="polite">
              <strong>{activeTrack.title}</strong>
              <span>{message || activeTrack.artist}</span>
            </div>
            <div className="music-player-controls">
              <button type="button" aria-label="Putar lagu sebelumnya" onClick={skipPrevious}>
                <SkipBack size={17} fill="currentColor" aria-hidden="true" />
              </button>
              <button className="music-player-toggle" type="button" aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'} onClick={isPlaying ? pause : play}>
                {isPlaying ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
              </button>
              <button type="button" aria-label="Putar lagu berikutnya" onClick={skipNext}>
                <SkipForward size={17} fill="currentColor" aria-hidden="true" />
              </button>
            </div>
            <div className="music-progress-row">
              <span>{formatPlaybackTime(playbackPosition)}</span>
              <input
                type="range"
                min="0"
                max={playbackDuration}
                value={Math.min(Math.floor(playbackPosition), playbackDuration)}
                aria-label="Posisi lagu"
                aria-valuetext={formatPlaybackTime(playbackPosition)}
                style={{ '--progress': `${Math.min(100, playbackPosition / playbackDuration * 100)}%` } as CSSProperties}
                onChange={event => seek(Number(event.currentTarget.value))}
              />
              <span>{formatPlaybackTime(playbackDuration)}</span>
            </div>
          </div>
        </div>
        {loadLyrics && (
          <MusicLyrics
            key={activeTrack.audio}
            lyricsId={activeTrack.lyricsId}
            starTimes={activeTrack.lyricStarTimes}
            playing={isPlaying}
            position={playbackPosition}
            duration={playbackDuration}
            onSeek={seek}
          />
        )}
      </div>
      <ol className="music-playlist" aria-label="Daftar lagu">
        {tracks.map((track, index) => (
          <li key={track.audio}>
            <button
              className="music-track-button"
              type="button"
              aria-current={activeTrackIndex === index ? 'true' : undefined}
              aria-pressed={activeTrackIndex === index}
              onClick={() => selectTrack(index)}
            >
              <img className="music-track-cover" src={track.cover} alt="" loading="lazy" decoding="async" />
              <span className="music-track-copy"><strong>{track.title}</strong><small>{track.artist}</small></span>
              {activeTrackIndex === index && (
                <span className="music-track-selected" aria-hidden="true"><i /><i /><i /></span>
              )}
            </button>
          </li>
        ))}
      </ol>
    </article>
  )
}
