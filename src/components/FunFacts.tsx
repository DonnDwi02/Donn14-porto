import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { portfolio } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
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

type SpotifyPlaybackState = {
  playingURI: string
  position: number
  duration: number
  isPaused: boolean
  isBuffering: boolean
}

type SpotifyEmbedController = {
  addListener: (event: string, listener: (event: { data: unknown }) => void) => void
  destroy: () => void
  loadUri: (uri: string, preferVideo?: boolean, startAt?: number, theme?: string) => void
  pause: () => void
  play: () => void
  resume?: () => void
  restart: () => void
  seek: (seconds: number) => void
}

type SpotifyIframeApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void
  }
}

let spotifyIframeApi: SpotifyIframeApi | null = null

function formatPlaybackTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

export default function FunFacts() {
  const facts = portfolio.funFacts
  const collections = [
    { fact: facts.games, number: '04' },
    { fact: facts.screen, number: '05' },
    { fact: facts.anime, number: '06' },
  ]
  const musicTracks = facts.music.tracks
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const [isSpotifyReady, setIsSpotifyReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackPosition, setPlaybackPosition] = useState(0)
  const [playbackDuration, setPlaybackDuration] = useState(musicTracks[0].duration)
  const spotifyEmbedRef = useRef<HTMLDivElement>(null)
  const spotifyControllerRef = useRef<SpotifyEmbedController | null>(null)
  const activeTrackIndexRef = useRef(activeTrackIndex)
  const lastAutoAdvancedTrackRef = useRef<string | null>(null)
  const autoAdvanceTimerRef = useRef<number | null>(null)
  const playbackStateRef = useRef<SpotifyPlaybackState | null>(null)
  const trackEndAtRef = useRef(0)
  const trackEndIdRef = useRef<string | null>(null)
  const pauseRequestedUntilRef = useRef(0)
  const intentionallyPausedRef = useRef(false)
  const playRetryTimerRef = useRef<number | null>(null)
  const playRetryTargetRef = useRef<string | null>(null)
  const playRetryCountRef = useRef(0)
  const isSeekingRef = useRef(false)
  const playbackPositionRef = useRef(playbackPosition)
  const activeTrack = musicTracks[activeTrackIndex]
  useEffect(() => {
    activeTrackIndexRef.current = activeTrackIndex
  }, [activeTrackIndex])
  useEffect(() => {
    playbackPositionRef.current = playbackPosition
  }, [playbackPosition])
  const resumeSpotify = (controller: SpotifyEmbedController) => {
    if (controller.resume) controller.resume()
    else controller.play()
  }
  const loadAndPlayTrack = useCallback((controller: SpotifyEmbedController, track: (typeof musicTracks)[number]) => {
    if (playRetryTimerRef.current !== null) window.clearTimeout(playRetryTimerRef.current)
    playRetryTargetRef.current = track.spotifyId
    playRetryCountRef.current = 0
    setIsPlaying(false)
    controller.loadUri(`spotify:track:${track.spotifyId}`, false, track.previewStart)

    const attemptPlay = () => {
      if (playRetryTargetRef.current !== track.spotifyId || spotifyControllerRef.current !== controller) return
      if (intentionallyPausedRef.current) {
        playRetryTargetRef.current = null
        playRetryTimerRef.current = null
        return
      }

      const playback = playbackStateRef.current
      if (playback?.playingURI.endsWith(track.spotifyId) && !playback.isPaused) {
        playRetryTargetRef.current = null
        playRetryTimerRef.current = null
        return
      }

      resumeSpotify(controller)
      playRetryCountRef.current += 1
      if (playRetryCountRef.current < 5) {
        playRetryTimerRef.current = window.setTimeout(attemptPlay, 1_000)
      } else {
        playRetryTargetRef.current = null
        playRetryTimerRef.current = null
      }
    }

    playRetryTimerRef.current = window.setTimeout(attemptPlay, 500)
  }, [])

  const confirmTrackPlayback = (playingURI?: string) => {
    const uriParts = playingURI?.split(':') ?? []
    const playingId = uriParts[uriParts.length - 1]
    if (!playingId || playRetryTargetRef.current !== playingId) return
    if (playRetryTimerRef.current !== null) window.clearTimeout(playRetryTimerRef.current)
    playRetryTimerRef.current = null
    playRetryTargetRef.current = null
    playRetryCountRef.current = 0
  }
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

  useEffect(() => {
    const element = spotifyEmbedRef.current
    if (!element) return
    const embedContainer = element.parentElement

    const allowFullSpotifyPlayback = () => {
      const iframe = embedContainer?.querySelector<HTMLIFrameElement>('iframe')
      if (!iframe) return
      iframe.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture')
    }

    let cancelled = false
    let started = false
    let removeVisibilityListener = () => {}
    const createSpotifyController = (api: SpotifyIframeApi) => {
      spotifyIframeApi = api
      api.createController(
        element,
        {
          uri: `spotify:track:${musicTracks[activeTrackIndexRef.current].spotifyId}`,
          width: '100%',
          height: 232,
        },
        (controller) => {
          if (cancelled) {
            controller.destroy()
            return
          }

          spotifyControllerRef.current = controller
          allowFullSpotifyPlayback()
          controller.addListener('ready', () => {
            allowFullSpotifyPlayback()
            setIsSpotifyReady(true)
          })
          const initialTrack = musicTracks[activeTrackIndexRef.current]
          controller.loadUri(`spotify:track:${initialTrack.spotifyId}`, false, initialTrack.previewStart)
          const advanceTrack = (finishedId: string) => {
            if (lastAutoAdvancedTrackRef.current === finishedId) return

            lastAutoAdvancedTrackRef.current = finishedId
            if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
            autoAdvanceTimerRef.current = null
            trackEndAtRef.current = 0
            trackEndIdRef.current = null
            intentionallyPausedRef.current = false
            pauseRequestedUntilRef.current = 0
            playbackStateRef.current = null
            const finishedIndex = musicTracks.findIndex((track) => track.spotifyId === finishedId)
            const nextIndex = ((finishedIndex >= 0 ? finishedIndex : activeTrackIndexRef.current) + 1) % musicTracks.length
            activeTrackIndexRef.current = nextIndex
            setActiveTrackIndex(nextIndex)
            setPlaybackPosition(0)
            setPlaybackDuration(musicTracks[nextIndex].duration)
            setIsPlaying(false)
            const nextTrack = musicTracks[nextIndex]
            loadAndPlayTrack(controller, nextTrack)
          }

          const scheduleTrackEnd = (trackId: string, remainingMs: number) => {
            if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
            const remaining = Math.max(0, remainingMs)
            trackEndAtRef.current = Date.now() + remaining
            trackEndIdRef.current = trackId
            autoAdvanceTimerRef.current = window.setTimeout(() => {
              if (!intentionallyPausedRef.current) advanceTrack(trackId)
            }, Math.max(250, remaining + 500))
          }

          const recoverTrackEndAfterTabSwitch = () => {
            if (document.visibilityState !== 'visible') return
            const trackId = trackEndIdRef.current
            const lastPlayback = playbackStateRef.current
            const pauseWasRequested = intentionallyPausedRef.current || pauseRequestedUntilRef.current > Date.now()
            const trackFinished = Boolean(trackId && Date.now() >= trackEndAtRef.current)
            const previewFinished = Boolean(
              lastPlayback?.isPaused && !lastPlayback.isBuffering &&
              lastPlayback.playingURI?.endsWith(musicTracks[activeTrackIndexRef.current].spotifyId) &&
              lastPlayback.position >= 25_000 && lastPlayback.duration - lastPlayback.position > 15_000,
            )

            if (!pauseWasRequested && (trackFinished || previewFinished)) {
              advanceTrack(trackId || musicTracks[activeTrackIndexRef.current].spotifyId)
            }
          }
          document.addEventListener('visibilitychange', recoverTrackEndAfterTabSwitch)
          removeVisibilityListener = () => document.removeEventListener('visibilitychange', recoverTrackEndAfterTabSwitch)

          controller.addListener('playback_started', (event) => {
            pauseRequestedUntilRef.current = 0
            intentionallyPausedRef.current = false
            const started = event.data as { playingURI?: string }
            const startedParts = started.playingURI?.split(':') ?? []
            const startedId = startedParts[startedParts.length - 1]
            if (startedId !== musicTracks[activeTrackIndexRef.current].spotifyId) return
            confirmTrackPlayback(started.playingURI)
            setIsPlaying(true)
            const track = musicTracks.find((item) => item.spotifyId === startedId)
            if (!track) return

            const lastState = playbackStateRef.current
            const sameTrackState = lastState !== null && lastState.playingURI === started.playingURI
            const position = sameTrackState ? lastState.position : 0
            const duration = sameTrackState && lastState.duration > 0
              ? lastState.duration
              : track.duration * 1000
            scheduleTrackEnd(startedId, duration - position)
          })

          controller.addListener('playback_update', (event) => {
            const playback = event.data as SpotifyPlaybackState
            const playingParts = playback.playingURI?.split(':') ?? []
            const playingId = playingParts[playingParts.length - 1]
            if (playingId && playingId !== musicTracks[activeTrackIndexRef.current].spotifyId) return
            setIsPlaying(!playback.isPaused)
            if (!playback.isPaused) confirmTrackPlayback(playback.playingURI)
            if (!isSeekingRef.current) setPlaybackPosition(Math.floor(playback.position / 1000))
            setPlaybackDuration(Math.floor(playback.duration / 1000) || musicTracks[activeTrackIndexRef.current].duration)
            const finishedId = playingId || musicTracks[activeTrackIndexRef.current].spotifyId
            const previous = playbackStateRef.current
            playbackStateRef.current = playback

            const stoppedAfterPlaying = playback.isPaused && !playback.isBuffering && previous?.isPaused === false
            const endedAtTrackEnd = stoppedAfterPlaying && playback.duration > 0 && (
              playback.position >= playback.duration - 1500 ||
              (previous?.playingURI === playback.playingURI && previous.position >= previous.duration - 3000) ||
              (playback.position >= 25_000 && playback.duration - playback.position > 15_000)
            )
            const pauseWasRequested = intentionallyPausedRef.current || pauseRequestedUntilRef.current > Date.now()
            if (endedAtTrackEnd && !pauseWasRequested) {
              advanceTrack(finishedId)
              return
            }

            if (playback.isPaused) {
              if (pauseWasRequested) intentionallyPausedRef.current = true
              pauseRequestedUntilRef.current = 0
            } else {
              intentionallyPausedRef.current = false
            }

            if (!playback.isPaused && !playback.isBuffering && playback.duration > 0) {
              scheduleTrackEnd(finishedId, playback.duration - playback.position)
            } else if (autoAdvanceTimerRef.current !== null) {
              window.clearTimeout(autoAdvanceTimerRef.current)
              autoAdvanceTimerRef.current = null
              trackEndAtRef.current = 0
              trackEndIdRef.current = null
            }
          })
        },
      )
    }

    const startSpotify = () => {
      if (started) return
      started = true

      if (spotifyIframeApi) {
        createSpotifyController(spotifyIframeApi)
      } else {
        window.onSpotifyIframeApiReady = createSpotifyController
        let script = document.querySelector<HTMLScriptElement>('script[data-spotify-iframe-api]')
        if (!script) {
          script = document.createElement('script')
          script.src = 'https://open.spotify.com/embed/iframe-api/v1'
          script.async = true
          script.dataset.spotifyIframeApi = 'true'
          document.body.append(script)
        }
      }
    }

    let observer: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer?.disconnect()
        startSpotify()
      }, { rootMargin: '500px 0px' })
    }

    if (observer) observer.observe(element)
    else startSpotify()

    return () => {
      cancelled = true
      observer?.disconnect()
      if (window.onSpotifyIframeApiReady === createSpotifyController) delete window.onSpotifyIframeApiReady
      if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
      if (playRetryTimerRef.current !== null) window.clearTimeout(playRetryTimerRef.current)
      removeVisibilityListener()
      trackEndAtRef.current = 0
      trackEndIdRef.current = null
      pauseRequestedUntilRef.current = 0
      intentionallyPausedRef.current = false
      playRetryTargetRef.current = null
      playRetryCountRef.current = 0
      spotifyControllerRef.current?.destroy()
      spotifyControllerRef.current = null
    }
  }, [loadAndPlayTrack, musicTracks])

  const selectTrack = useCallback((index: number) => {
    activeTrackIndexRef.current = index
    lastAutoAdvancedTrackRef.current = null
    playbackStateRef.current = null
    if (autoAdvanceTimerRef.current !== null) window.clearTimeout(autoAdvanceTimerRef.current)
    autoAdvanceTimerRef.current = null
    trackEndAtRef.current = 0
    trackEndIdRef.current = null
    pauseRequestedUntilRef.current = 0
    intentionallyPausedRef.current = false
    setActiveTrackIndex(index)
    const track = musicTracks[index]
    setPlaybackPosition(0)
    setPlaybackDuration(track.duration)
    if (spotifyControllerRef.current) {
      loadAndPlayTrack(spotifyControllerRef.current, track)
    } else {
      setIsPlaying(false)
    }
  }, [loadAndPlayTrack, musicTracks])

  const togglePlayback = () => {
    const controller = spotifyControllerRef.current
    if (!controller) return

    if (isPlaying) {
      pauseRequestedUntilRef.current = Date.now() + 10_000
      intentionallyPausedRef.current = true
      controller.pause()
    } else {
      pauseRequestedUntilRef.current = 0
      intentionallyPausedRef.current = false
      resumeSpotify(controller)
    }
  }

  const skipPrevious = useCallback(() => {
    if (playbackPosition > 3) {
      spotifyControllerRef.current?.restart()
      setPlaybackPosition(0)
      return
    }
    selectTrack((activeTrackIndex - 1 + musicTracks.length) % musicTracks.length)
  }, [activeTrackIndex, musicTracks, playbackPosition, selectTrack])

  const skipNext = useCallback(
    () => selectTrack((activeTrackIndex + 1) % musicTracks.length),
    [activeTrackIndex, musicTracks, selectTrack],
  )

  useEffect(() => {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return

    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${activeTrack.title} — Donn14 SPlaylist`,
      artist: activeTrack.artist,
      album: 'Donn14 SPlaylist',
      artwork: [{ src: activeTrack.cover, sizes: '512x512' }],
    })
  }, [activeTrack])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
  }, [isPlaying])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return

    const session = navigator.mediaSession
    const seek = (position: number) => {
      const track = musicTracks[activeTrackIndexRef.current]
      const duration = playbackStateRef.current?.duration
        ? playbackStateRef.current.duration / 1000
        : track.duration
      const target = Math.max(0, Math.min(position, duration))
      spotifyControllerRef.current?.seek(target)
      setPlaybackPosition(Math.floor(target))
    }
    const handlers: Partial<Record<MediaSessionAction, MediaSessionActionHandler>> = {
      play: () => {
        const controller = spotifyControllerRef.current
        if (controller) resumeSpotify(controller)
      },
      pause: () => {
        pauseRequestedUntilRef.current = Date.now() + 10_000
        intentionallyPausedRef.current = true
        spotifyControllerRef.current?.pause()
      },
      nexttrack: skipNext,
      previoustrack: skipPrevious,
      seekto: (details) => {
        if (details.seekTime !== undefined) seek(details.seekTime)
      },
      seekbackward: (details) => seek(playbackPositionRef.current - (details.seekOffset ?? 10)),
      seekforward: (details) => seek(playbackPositionRef.current + (details.seekOffset ?? 10)),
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
      session.metadata = null
      session.playbackState = 'none'
    }
  }, [musicTracks, skipNext, skipPrevious])

  useEffect(() => {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return
    const duration = playbackDuration || activeTrack.duration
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
  }, [activeTrack.duration, playbackDuration, playbackPosition])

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
            <article className="fun-fact-card fun-fact-music" style={{ '--album-color': activeTrack.color } as CSSProperties}>
              <div className="music-heading">
                <span className="fun-fact-index">03</span>
                <div>
                  <h3>{facts.music.title}</h3>
                  <p>Playlist favorit</p>
                </div>
              </div>
              <div className="music-player-layout">
                <div className="music-player-column">
                  <div className="music-player-shell">
                    <div className={`music-spotify-clip ${isSpotifyReady ? 'is-ready' : ''}`}>
                      <div className="music-spotify-embed" ref={spotifyEmbedRef} aria-label={`Spotify player: ${activeTrack.title} oleh ${activeTrack.artist}`} />
                    </div>
                    {!isSpotifyReady && (
                      <div className="music-player-fallback" style={{ '--album-color': activeTrack.color } as CSSProperties}>
                        <img src={activeTrack.cover} alt="" loading="lazy" decoding="async" />
                        <div className="music-player-fallback-copy">
                          <strong>{activeTrack.title}</strong>
                          <span>{activeTrack.artist}</span>
                        </div>
                      </div>
                    )}
                    <div className="music-player-controls">
                      <button type="button" aria-label="Putar lagu sebelumnya" onClick={skipPrevious} disabled={!isSpotifyReady}>
                        <SkipBack size={17} fill="currentColor" aria-hidden="true" />
                      </button>
                      <button className="music-player-toggle" type="button" aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'} onClick={togglePlayback} disabled={!isSpotifyReady} style={{ '--album-color': activeTrack.color } as CSSProperties}>
                        {isPlaying ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
                      </button>
                      <button type="button" aria-label="Putar lagu berikutnya" onClick={skipNext} disabled={!isSpotifyReady}>
                        <SkipForward size={17} fill="currentColor" aria-hidden="true" />
                      </button>
                      <span className="music-controls-track">{activeTrack.title} · {activeTrack.artist}</span>
                    </div>
                    <div className="music-progress-row">
                      <span>{formatPlaybackTime(playbackPosition)}</span>
                      <input
                        type="range"
                        min="0"
                        max={playbackDuration || activeTrack.duration}
                        value={Math.min(playbackPosition, playbackDuration || activeTrack.duration)}
                        aria-label="Posisi lagu"
                        disabled={!isSpotifyReady}
                        onPointerDown={() => { isSeekingRef.current = true }}
                        onPointerUp={(event) => {
                          const seconds = Number(event.currentTarget.value)
                          isSeekingRef.current = false
                          setPlaybackPosition(seconds)
                          spotifyControllerRef.current?.seek(seconds)
                        }}
                        onPointerCancel={(event) => {
                          const seconds = Number(event.currentTarget.value)
                          isSeekingRef.current = false
                          setPlaybackPosition(seconds)
                          spotifyControllerRef.current?.seek(seconds)
                        }}
                        onKeyUp={(event) => {
                          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageDown', 'PageUp'].includes(event.key)) return
                          const seconds = Number(event.currentTarget.value)
                          setPlaybackPosition(seconds)
                          spotifyControllerRef.current?.seek(seconds)
                        }}
                        style={{
                          '--album-color': activeTrack.color,
                          '--progress': `${Math.min(100, (playbackPosition / (playbackDuration || activeTrack.duration)) * 100)}%`,
                        } as CSSProperties}
                        onChange={(event) => {
                          const seconds = Number(event.currentTarget.value)
                          setPlaybackPosition(seconds)
                          if (!isSeekingRef.current) spotifyControllerRef.current?.seek(seconds)
                        }}
                      />
                      <span>{formatPlaybackTime(playbackDuration || activeTrack.duration)}</span>
                    </div>
                  </div>
                </div>
                <ol className="music-playlist" aria-label="Daftar lagu">
                  {musicTracks.map((track, index) => (
                    <li key={track.spotifyId}>
                      <button
                        className="music-track-button"
                        style={{ '--album-color': track.color } as CSSProperties}
                        type="button"
                        aria-current={activeTrackIndex === index ? 'true' : undefined}
                        aria-pressed={activeTrackIndex === index}
                        onClick={() => selectTrack(index)}
                      >
                        <img className="music-track-cover" src={track.cover} alt="" loading="lazy" decoding="async" />
                        <span className="music-track-copy"><strong>{track.title}</strong><small>{track.artist}</small></span>
                        <span className="music-track-selected" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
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

