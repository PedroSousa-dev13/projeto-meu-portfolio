'use client'

import { useEffect, useRef } from 'react'
import { advance } from '@/lib/monument'
import { seeded } from '@/lib/random'
import { useVisibleFrame } from '@/lib/signal'
import { clamp, cn } from '@/lib/utils'

interface Letter {
  value: number
  velocity: number
  shock: number
}

interface SignalTextProps {
  /** Uma linha; as palavras separam-se por espaço. */
  text: string
  /** Altura de repouso de cada letra (1 = topo da caixa). Sem isto, sai do próprio texto. */
  envelope?: number[]
  /** Acima desta altura a letra entra no vermelho. */
  peak?: number
  className?: string
  arrive?: boolean
  /** Achata até à linha de base à medida que a secção sai pelo topo. */
  collapse?: boolean
}

const STIFFNESS = 130
const DAMPING = 11

/**
 * Texto em que cada letra é uma barra de amplitude.
 * O servidor entrega a onda parada e completa; no browser cada letra é uma mola que
 * responde ao ponteiro, ao clique, ao scroll e à música.
 */
export function SignalText({ text, envelope, peak = 0.8, className, arrive, collapse }: SignalTextProps) {
  const root = useRef<HTMLSpanElement>(null)
  const pointer = useRef({ x: -9999, power: 0, target: 0 })
  const letters = useRef<Letter[]>([])
  const nodes = useRef<{ base: HTMLElement[]; peak: HTMLElement[]; x: number[]; row: number[]; max: number[]; ratio: number }>({
    base: [], peak: [], x: [], row: [], max: [], ratio: 0,
  })

  const words = text.split(' ')
  const total = words.join('').length
  const random = seeded(text)
  const rest = Array.from({ length: total }, (_, i) => envelope?.[i] ?? Number((0.5 + random() * 0.55).toFixed(2)))
  const gap = 0.2
  const rowWidth = words.reduce((sum, word) => sum + advance(word), 0) + gap * (words.length - 1)

  useEffect(() => {
    const el = root.current
    if (!el) return
    letters.current = rest.map((value) => ({ value, velocity: 0, shock: 0 }))

    const measure = () => {
      const pick = (layer: string) => [...el.querySelectorAll<HTMLElement>(`${layer} .sig-letter`)]
      const base = pick('.sig-layer--base')
      const box = el.querySelector<HTMLElement>('.sig-word')
      if (!box || base.length === 0) return
      const left = el.getBoundingClientRect().left
      const rows = [...new Set([...el.querySelectorAll<HTMLElement>('.sig-word')].map((word) => word.offsetTop))]
      // Teto de cada letra: nunca sobe por cima do texto marcado com data-clear
      const clear = el.closest('section')?.querySelector('[data-clear]')?.getBoundingClientRect()
      nodes.current = {
        base,
        peak: pick('.sig-layer--peak'),
        x: base.map((node) => {
          const rect = node.getBoundingClientRect()
          return rect.left - left + rect.width / 2
        }),
        row: base.map((node) => rows.indexOf(node.closest<HTMLElement>('.sig-word')?.offsetTop ?? 0)),
        max: base.map((node) => {
          const word = node.closest<HTMLElement>('.sig-word')?.getBoundingClientRect()
          const rect = node.getBoundingClientRect()
          if (!clear || !word || rect.left > clear.right + 8) return 1.4
          return Math.max(0.3, (word.bottom - clear.bottom - 20) / word.height)
        }),
        ratio: box.offsetHeight / base[0].offsetHeight,
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    void document.fonts.ready.then(measure)

    const zone = el.closest('section') ?? el
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.current.x = event.clientX - el.getBoundingClientRect().left
      pointer.current.target = 1
    }
    const onLeave = () => {
      pointer.current.target = 0
    }
    // Um toque ou clique lança uma onda de choque a partir desse ponto
    const onDown = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = event.clientX - rect.left
      nodes.current.x.forEach((center, i) => {
        const distance = Math.abs(center - x) / rect.width
        window.setTimeout(() => {
          const letter = letters.current[i]
          if (letter) letter.velocity += 7.5 * Math.exp(-distance * 2.4)
        }, distance * 520)
      })
    }
    zone.addEventListener('pointermove', onMove as EventListener, { passive: true })
    zone.addEventListener('pointerleave', onLeave)
    zone.addEventListener('pointerdown', onDown as EventListener, { passive: true })
    return () => {
      ro.disconnect()
      zone.removeEventListener('pointermove', onMove as EventListener)
      zone.removeEventListener('pointerleave', onLeave)
      zone.removeEventListener('pointerdown', onDown as EventListener)
    }
    // `rest` deriva de `text`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  const born = useRef(0)
  useVisibleFrame(root, ({ t, dt, bands }) => {
    const el = root.current
    const { base, peak: peaks, x, row, max, ratio } = nodes.current
    if (!el || ratio === 0) return
    if (!born.current) born.current = t
    // Deixa acabar a subida inicial em CSS antes de assumir o controlo
    if (arrive && t - born.current < 1.35) return
    if (arrive) el.classList.remove('sig--arrive')

    const rect = el.getBoundingClientRect()
    const flat = collapse ? clamp((window.innerHeight * 0.86 - rect.bottom) / (window.innerHeight * 0.62)) : 0
    const p = pointer.current
    p.power += (p.target - p.power) * Math.min(1, dt * 7)
    const reach = Math.max(90, rect.width * 0.1)
    const last = Math.max(1, x.length - 1)

    letters.current.forEach((letter, i) => {
      const place = i / last
      const near = Math.exp(-(((x[i] - p.x) / reach) ** 2)) * p.power
      const idle = 0.05 * Math.sin(t * 1.5 - i * 0.75) + 0.035 * Math.sin(t * 2.7 + i * 1.3 + row[i])
      const low = bands.bass * Math.max(0, 1 - place * 1.6)
      const mid = bands.mid * Math.exp(-(((place - 0.5) / 0.28) ** 2))
      const high = bands.treble * Math.max(0, place * 1.6 - 0.6)
      const lifted = rest[i] + idle + near * (1.16 - rest[i] * 0.72) - p.power * 0.1 + (low + mid * 0.8 + high) * 0.5
      const goal = Math.max(0.035, clamp(lifted, 0.12, Math.min(1.28, max[i])) * (1 - flat))
      letter.velocity += ((goal - letter.value) * STIFFNESS - letter.velocity * DAMPING) * dt
      letter.value = clamp(letter.value + letter.velocity * dt, 0.03, max[i])
      const transform = `scaleY(${(letter.value * ratio).toFixed(3)})`
      base[i].style.transform = transform
      if (peaks[i]) peaks[i].style.transform = transform
    })
  })

  let index = 0
  return (
    <span
      ref={root}
      className={cn('sig monument', arrive && 'sig--arrive', className)}
      style={{ '--k-row': rowWidth.toFixed(3), '--peak': peak } as React.CSSProperties}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, w) => {
        const start = index
        index += word.length
        const layer = [...word].map((ch, i) => (
          <span
            key={i}
            className="sig-letter"
            style={{ '--h': rest[start + i], '--i': start + i } as React.CSSProperties}
          >
            {ch}
          </span>
        ))
        return (
          <span key={w} aria-hidden className="sig-word" style={{ '--k': advance(word) } as React.CSSProperties}>
            <span className="sig-layer sig-layer--base">{layer}</span>
            <span className="sig-layer sig-layer--peak">{layer}</span>
          </span>
        )
      })}
    </span>
  )
}
