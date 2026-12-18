'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { ChevronDown, Music, Pause, Play, SkipBack, SkipForward, Upload, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { engine } from '@/lib/soundEngine'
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
  const [collapsed, setCollapsed] = useState(false)
  const [fileMode, setFileMode] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [label, setLabel] = useState(playlist[0].label)
  const [volume, setVolume] = useState(70)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => setMounted(true), [])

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

  const dot = (
    <span
      aria-hidden
      className={cn('h-1.5 w-1.5 rounded-full', playing ? 'animate-pulse bg-emerald-400' : 'bg-v2-muted2')}
    />
  )

  return (
    <>
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        aria-label={t('openPlayer')}
        className={cn(
          'dither fixed bottom-5 left-5 z-40 inline-flex h-10 items-center gap-2 rounded-full border border-v2-border bg-v2-card px-4 font-mono text-[10px] uppercase tracking-[0.15em] text-content-secondary transition-colors hover:text-content-primary',
          !collapsed && 'hidden'
        )}
      >
        <Music className="h-3.5 w-3.5" />
        sound
        {dot}
      </button>

      <div
        aria-hidden={collapsed}
        className={cn(
          'fixed bottom-5 left-5 z-40 w-[272px] border border-v2-border bg-v2-card/95 backdrop-blur-md',
          collapsed && 'invisible pointer-events-none'
        )}
      >
        <div className="flex items-center justify-between px-3 py-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted">
            {fileMode ? t('modeLocal') : t('modeYoutube')}
            <span className="ml-2 tabular-nums text-v2-muted2">
              {String(trackIndex + 1).padStart(2, '0')}/{String(playlist.length).padStart(2, '0')}
            </span>
          </p>
          <div className="flex items-center gap-2.5">
            {dot}
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label={t('collapse')}
              className="text-v2-muted transition-colors hover:text-content-primary"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Player do YouTube mantido vivo, mas sem vídeo visível: só áudio. */}
        <div
          ref={hostRef}
          className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0"
          aria-hidden="true"
        />

        {(error || videoError || (!ready && !fileMode)) && (
          <div className="flex items-center justify-between gap-2 border-y border-v2-border px-3 py-1.5">
            <p className="truncate font-mono text-[9px] uppercase tracking-[0.15em] text-v2-muted2">
              {error ? t('errorOffline') : videoError ? t('errorTrack') : t('loading')}
            </p>
            {error && (
              <button
                type="button"
                onClick={retry}
                className="shrink-0 font-mono text-[9px] uppercase tracking-[0.15em] text-content-secondary underline underline-offset-2"
              >
                {t('retry')}
              </button>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 px-3 py-2.5">
          <button
            type="button"
            onClick={() => loadTrackByDelta(-1)}
            disabled={fileMode || !ready}
            aria-label={t('previous')}
            className="shrink-0 text-v2-muted transition-colors hover:text-content-primary disabled:opacity-40"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={toggle}
            disabled={!ready && !fileMode}
            aria-label={playing ? t('pause') : t('play')}
            className="dither flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-v2-border text-content-primary transition-colors hover:border-v2-border-hover disabled:opacity-40"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => loadTrackByDelta(1)}
            disabled={fileMode || !ready}
            aria-label={t('next')}
            className="shrink-0 text-v2-muted transition-colors hover:text-content-primary disabled:opacity-40"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <label
            className="cursor-pointer text-v2-muted transition-colors hover:text-content-primary"
            title={t('loadLocal')}
          >
            <Upload className="h-3.5 w-3.5" />
            <input type="file" accept="audio/*" className="hidden" onChange={onFile} />
          </label>
          {fileMode && (
            <button
              type="button"
              onClick={eject}
              aria-label={t('backToYoutube')}
              className="text-v2-muted transition-colors hover:text-content-primary"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-v2-border px-3 py-2.5">
          <p className="min-w-0 flex-1 truncate font-mono text-[11px] uppercase tracking-[0.12em] text-content-secondary">
            {label}
          </p>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => onVolume(Number(e.target.value))}
            aria-label={t('volume')}
            className="dock-range w-20"
          />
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
    </>
  )
}
