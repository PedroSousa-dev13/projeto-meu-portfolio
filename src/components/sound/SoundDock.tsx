'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ChevronDown, ListMusic, Pause, Play, SkipBack, SkipForward, Upload, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { engine, player as sharedPlayer } from '@/lib/soundEngine'
import { Meter } from './Meter'
import { playlist } from '@/lib/data'

type YTPlayer = {
  playVideo(): void
  pauseVideo(): void
  setVolume(v: number): void
  loadVideoById(id: string): void
  cueVideoById(id: string): void
  getCurrentTime(): number
  destroy(): void
}

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer }
    onYouTubeIframeAPIReady?: () => void
  }
}

let apiPromise: Promise<void> | null = null
function loadApi(): Promise<void> {
  if (apiPromise) return apiPromise
  apiPromise = new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve()
    window.onYouTubeIframeAPIReady = () => resolve()
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.onerror = () => {
      apiPromise = null // permite retry em vez de cachear a falha
      reject(new Error('youtube api unavailable'))
    }
    document.head.appendChild(s)
  })
  return apiPromise
}

/** Fisher-Yates shuffle — devolve um array novo com ordem aleatória. */
function shuffled<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function SoundDock() {
  const t = useTranslations('soundDock')
  const locale = useLocale()
  const rootRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  // Ordem embaralhada dos índices da playlist (calculada uma vez no mount)
  const orderRef = useRef<number[]>(shuffled(playlist.map((_, i) => i)))
  // Posição actual dentro da ordem embaralhada
  const posRef = useRef(0)
  const indexRef = useRef(orderRef.current[0])
  const errorCountRef = useRef(0)

  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)
  const [fileMode, setFileMode] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [label, setLabel] = useState(playlist[0].label)
  const [volume, setVolume] = useState(70)
  const [attempt, setAttempt] = useState(0)

  // A API do YouTube só entra depois de a página carregar, para não competir com o hero
  useEffect(() => {
    let timer = 0
    const start = () => {
      timer = window.setTimeout(() => setMounted(true), 1200)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      window.clearTimeout(timer)
    }
  }, [])

  // Inicializar trackIndex e label no cliente após mount
  useEffect(() => {
    const initialIndex = orderRef.current[0]
    setTrackIndex(initialIndex)
    setLabel(playlist[initialIndex].label)
  }, [mounted])

  useEffect(() => {
    if (!mounted) return
    let player: YTPlayer | null = null
    let disposed = false
    loadApi()
      .then(() => {
        if (disposed || !hostRef.current || !window.YT) return
        player = new window.YT.Player(hostRef.current, {
          width: '100%',
          height: '100%',
          videoId: playlist[indexRef.current].id,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
          },
          events: {
            onReady: () => {
              setReady(true)
              player?.setVolume(70)
              // Inicia a reprodução automaticamente ao entrar no site.
              player?.playVideo()
            },
            onStateChange: (e: { data: number }) => {
              if (engine.mode === 'file') return
              if (e.data === 0) {
                // fim da faixa → próxima na ordem shuffle
                loadTrackByDelta(1)
                return
              }
              const isPlaying = e.data === 1
              if (isPlaying) errorCountRef.current = 0
              engine.playing = isPlaying
              setPlaying(isPlaying)
            },
            onError: () => {
              // Vídeo removido/região bloqueada: saltar automaticamente para a
              // faixa seguinte, até esgotar a playlist (evita loop infinito).
              errorCountRef.current += 1
              if (errorCountRef.current <= playlist.length) {
                loadTrackByDelta(1)
              } else {
                setVideoError(true)
              }
            },
          },
        })
        playerRef.current = player
      })
      .catch(() => setError(true))
    return () => {
      disposed = true
      player?.destroy()
      playerRef.current = null
      // O visualizer vive no layout e continua montado: zera o motor para
      // não ficar animando depois que o player for destruído.
      engine.playing = false
      engine.mode = 'sim'
      engine.songTime = 0
      engine.analyser = null
      engine.fft = null
      engine.bands = { bass: 0, mid: 0, treble: 0 }
      void ctxRef.current?.close().catch(() => {})
      ctxRef.current = null
      sourceRef.current = null
    }
  }, [attempt, mounted])

  const retry = () => {
    setError(false)
    setVideoError(false)
    setReady(false)
    errorCountRef.current = 0
    setAttempt((a) => a + 1)
  }

  // Mantém o motor sincronizado com a posição real da faixa
  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (engine.mode === 'file') {
        const a = audioRef.current
        if (a) engine.songTime = a.currentTime
      } else {
        const p = playerRef.current
        if (p) {
          try {
            engine.songTime = p.getCurrentTime()
          } catch {
            // player ainda não está pronto
          }
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  /** Navega na ordem embaralhada. delta: +1 próxima, -1 anterior, 0 reinicia posição actual. */
  const loadTrackByDelta = (delta: number, autoplay = true) => {
    const len = orderRef.current.length
    posRef.current = ((posRef.current + delta) % len + len) % len
    const realIndex = orderRef.current[posRef.current]
    indexRef.current = realIndex
    setTrackIndex(realIndex)
    setLabel(playlist[realIndex].label)
    setVideoError(false)
    engine.songTime = 0
    const p = playerRef.current
    if (!p) return
    if (autoplay) p.loadVideoById(playlist[realIndex].id)
    else p.cueVideoById(playlist[realIndex].id)
  }

  const toggle = () => {
    if (fileMode) {
      const audio = audioRef.current
      if (!audio) return
      if (audio.paused) {
        void ctxRef.current?.resume()
        void audio.play()
      } else {
        audio.pause()
      }
    } else {
      const p = playerRef.current
      if (!p) return
      if (playing) p.pauseVideo()
      else p.playVideo()
    }
  }

  // Partilha a faixa e o play/pause com o hero
  useEffect(() => sharedPlayer.publish({ label, playing }), [label, playing])
  useEffect(() => sharedPlayer.onToggle(() => (ready || fileMode ? toggle() : setOpen(true))))

  // Fecha com Escape ou com um clique fora
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    const audio = audioRef.current
    if (!file || !audio) return
    playerRef.current?.pauseVideo()
    const ctx = ctxRef.current ?? new AudioContext()
    ctxRef.current = ctx
    if (!sourceRef.current) {
      const source = ctx.createMediaElementSource(audio)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      analyser.smoothingTimeConstant = 0.7
      source.connect(analyser)
      analyser.connect(ctx.destination)
      sourceRef.current = source
      engine.analyser = analyser
      engine.fft = new Uint8Array(analyser.frequencyBinCount)
    }
    await ctx.resume()
    audio.src = URL.createObjectURL(file)
    engine.mode = 'file'
    setFileMode(true)
    setLabel(file.name.replace(/\.[^.]+$/, ''))
    await audio.play()
    e.target.value = ''
  }

  const eject = () => {
    audioRef.current?.pause()
    engine.mode = 'sim'
    engine.analyser = null
    engine.fft = null
    engine.playing = false
    setPlaying(false)
    setFileMode(false)
    loadTrackByDelta(0, false)
  }

  const onVolume = (v: number) => {
    setVolume(v)
    playerRef.current?.setVolume(v)
    if (audioRef.current) audioRef.current.volume = v / 100
  }

  const icon = 'flex h-11 w-11 shrink-0 items-center justify-center transition-colors hover:text-peak disabled:opacity-40 disabled:hover:text-current'
  const message = error ? t('errorOffline') : videoError ? t('errorTrack') : !ready && !fileMode ? t('loading') : null

  return (
    <div ref={rootRef} className="relative flex min-w-0 items-center">
      <button
        type="button"
        onClick={toggle}
        disabled={!ready && !fileMode}
        aria-label={playing ? t('pause') : t('play')}
        className={icon}
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="player"
        aria-label={open ? t('collapse') : t('openPlayer')}
        className="flex h-11 min-w-0 items-center gap-3 pr-2 transition-colors hover:text-peak"
      >
        <Meter className="h-4 w-7 shrink-0" />
        <span className="tele hidden max-w-[34ch] truncate md:block">{label}</span>
        <ChevronDown className={cn('hidden h-3.5 w-3.5 shrink-0 transition-transform md:block', open && 'rotate-180')} />
      </button>

      {/* Player do YouTube mantido vivo, mas sem vídeo visível: só áudio. */}
      <div className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0" aria-hidden>
        <div ref={hostRef} />
      </div>

      <div
        id="player"
        className={cn(
          'fixed inset-x-0 top-[var(--header)] bg-v2-card2 px-gutter py-5 text-content-primary transition-[clip-path,visibility] duration-300 md:absolute md:inset-x-auto md:left-0 md:top-full md:w-[23rem] md:p-5',
          open ? 'visible [clip-path:inset(0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'
        )}
      >
        <div className="tele flex items-center justify-between text-v2-muted">
          <span>{fileMode ? t('modeLocal') : t('modeYoutube')}</span>
          <span>
            {trackIndex + 1}/{playlist.length}
          </span>
        </div>
        <p className="display mt-2 text-2xl">{label}</p>
        <p className="tele mt-1 flex min-h-5 items-center gap-3 text-v2-muted" aria-live="polite">
          {message}
          {error && (
            <button type="button" onClick={retry} className="elo text-content-primary">
              {t('retry')}
            </button>
          )}
        </p>

        <div className="-ml-3 mt-3 flex items-center">
          <button type="button" onClick={() => loadTrackByDelta(-1)} disabled={fileMode || !ready} aria-label={t('previous')} className={icon}>
            <SkipBack className="h-4 w-4" />
          </button>
          <button type="button" onClick={toggle} disabled={!ready && !fileMode} aria-label={playing ? t('pause') : t('play')} className={icon}>
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
          <button type="button" onClick={() => loadTrackByDelta(1)} disabled={fileMode || !ready} aria-label={t('next')} className={icon}>
            <SkipForward className="h-4 w-4" />
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => onVolume(Number(e.target.value))}
            aria-label={t('volume')}
            className="dock-range ml-3 w-full"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <label className="flex min-h-11 cursor-pointer items-center gap-2 transition-colors focus-within:text-peak hover:text-peak">
            <Upload className="h-4 w-4" />
            {t('loadLocal')}
            <input type="file" accept="audio/*" className="sr-only" onChange={onFile} />
          </label>
          {fileMode && (
            <button type="button" onClick={eject} className="flex min-h-11 items-center gap-2 transition-colors hover:text-peak">
              <X className="h-4 w-4" />
              {t('backToYoutube')}
            </button>
          )}
          <Link href={`/${locale}/playlist`} onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2 transition-colors hover:text-peak">
            <ListMusic className="h-4 w-4" />
            Playlist
          </Link>
        </div>

        <audio
          ref={audioRef}
          className="hidden"
          onPlay={() => {
            if (engine.mode === 'file') {
              engine.playing = true
              setPlaying(true)
            }
          }}
          onPause={() => {
            if (engine.mode === 'file') {
              engine.playing = false
              setPlaying(false)
            }
          }}
          onEnded={() => {
            engine.playing = false
            setPlaying(false)
          }}
        />
      </div>
    </div>
  )
}
