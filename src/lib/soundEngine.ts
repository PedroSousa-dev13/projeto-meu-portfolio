/**
 * Motor de som compartilhado entre o dock (YouTube/local file) e o visualizer.
 * - mode 'sim': beat procedural sincronizado ao play/pause do YouTube
 *   (áudio cross-origin não expõe FFT ao browser).
 * - mode 'file': AnalyserNode real (Web Audio) para ficheiros locais.
 */
export type Bands = { bass: number; mid: number; treble: number }

export const engine = {
  playing: false,
  mode: 'sim' as 'sim' | 'file',
  /** Posição real da faixa (s), lida do player do YouTube ou do <audio> local. */
  songTime: 0,
  bands: { bass: 0, mid: 0, treble: 0 } as Bands,
  analyser: null as AnalyserNode | null,
  fft: null as Uint8Array<ArrayBuffer> | null,
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

/** Beat procedural ~96 BPM: kick (graves), colchão melódico (médios), hats (agudos). */
export function simBands(t: number): Bands {
  const beat = t * (96 / 60)
  const kick = Math.exp(-(beat % 1) * 9)
  const sub = Math.exp(-((beat + 0.5) % 2) * 3) * 0.22
  const bar = Math.floor(beat) % 4
  const accent = bar === 0 ? 1 : bar === 2 ? 0.82 : 0.66
  const bass = clamp01(kick * accent + sub + 0.06)

  const mid = clamp01(
    0.32 + 0.2 * Math.sin(t * 0.9) + 0.14 * Math.sin(t * 2.3 + 1.7) + 0.12 * kick
  )

  const hat = Math.exp(-((beat * 2) % 1) * 11)
  const shimmer = 0.5 + 0.5 * Math.sin(t * 13.7) * Math.sin(t * 7.3 + 2)
  const treble = clamp01(hat * (0.45 + 0.55 * shimmer) + 0.05)

  return { bass, mid, treble }
}

/** Bandas reais do FFT (fftSize 512 → ~94 Hz/bin a 48 kHz). */
export function fileBands(): Bands | null {
  const { analyser, fft } = engine
  if (!analyser || !fft) return null
  analyser.getByteFrequencyData(fft)
  const avg = (a: number, b: number) => {
    let sum = 0
    for (let i = a; i < b; i++) sum += fft[i]
    return sum / ((b - a) * 255)
  }
  return {
    bass: clamp01(avg(1, 4) * 1.5),
    mid: clamp01(avg(4, 24) * 1.6),
    treble: clamp01(avg(24, 96) * 2.2),
  }
}

/** Estado do player partilhado com o resto da página (hero, cabeçalho). */
export interface NowPlaying {
  label: string
  playing: boolean
}

let nowPlaying: NowPlaying = { label: '', playing: false }
let toggleHandler: (() => void) | null = null
const subscribers = new Set<() => void>()

export const player = {
  get: () => nowPlaying,
  subscribe(callback: () => void) {
    subscribers.add(callback)
    return () => {
      subscribers.delete(callback)
    }
  },
  publish(next: NowPlaying) {
    if (next.label === nowPlaying.label && next.playing === nowPlaying.playing) return
    nowPlaying = next
    subscribers.forEach((callback) => callback())
  },
  /** O dock regista aqui o seu play/pause; o hero usa-o sem conhecer o YouTube. */
  onToggle(handler: () => void) {
    toggleHandler = handler
  },
  toggle: () => toggleHandler?.(),
}
