'use client'

import { useMemo, useRef } from 'react'
import { useLocale } from 'next-intl'
import { pick, type SystemSpec } from '@/lib/data'
import { seeded } from '@/lib/random'
import { SignalCanvas, type Scene } from '@/components/signal/SignalCanvas'
import { pathLength, progressOf, strokeSpan, type Point } from './geometry'

type FlowSpec = Extract<SystemSpec, { kind: 'flow' }>

const HIGH = 0.1
const LOW = 0.58
/** Largura da origem e, depois dela, cada etapa ocupa um patamar igual. */
const SOURCE = 0.2

/** O caminho dos dados como uma onda quadrada: cada patamar é uma etapa. */
export function FlowPicture({ spec }: { spec: FlowSpec }) {
  const locale = useLocale()
  const host = useRef<HTMLDivElement>(null)
  const count = spec.stages.length
  const step = (1 - SOURCE) / count
  const blink = useMemo(() => {
    const random = seeded('fleet')
    return Array.from({ length: 200 }, () => random())
  }, [])

  const draw = ({ ctx, w: full, h, t, palette, bands, still }: Scene) => {
    const progress = progressOf(host, still)
    // Em desktop o canvas sangra até à margem direita; a grelha das etapas segue a coluna
    const w = host.current?.clientWidth ?? full
    const vertical = w < 700
    const points: Point[] = []
    let grid: { x: number; y: number; w: number; h: number; cols: number; rows: number }

    if (vertical) {
      const row = h / (count + 1)
      grid = { x: 0, y: 4, w: w - 2, h: row * 0.52, cols: 14, rows: 4 }
      points.push([w * 0.5, grid.h + 10], [w * 0.5, row * 0.98])
      for (let i = 0; i < count; i++) {
        const x = i % 2 === 0 ? 8 : 34
        points.push([x, points[points.length - 1][1]], [x, row * (i + 1.98)])
      }
      points[points.length - 1][1] = h
    } else {
      grid = { x: 0, y: h * HIGH, w: w * (SOURCE - 0.055), h: h * 0.62, cols: 9, rows: 8 }
      const middle = grid.y + grid.h / 2
      points.push([grid.w + 6, middle], [w * SOURCE, middle])
      for (let i = 0; i < count; i++) {
        const y = h * (i % 2 === 0 ? HIGH : LOW)
        points.push([w * (SOURCE + step * i), y], [w * (SOURCE + step * (i + 1)), y])
      }
      points[points.length - 1][0] = full
    }

    // Postos: acendem quando dão sinal
    const gw = grid.w / grid.cols
    const gh = grid.h / grid.rows
    const awake = Math.min(1, progress * 3)
    for (let i = 0; i < grid.cols * grid.rows; i++) {
      const c = i % grid.cols
      const r = Math.floor(i / grid.cols)
      const seed = blink[i % blink.length]
      if (seed > awake) {
        ctx.fillStyle = palette.dim
        ctx.fillRect(grid.x + c * gw + gw * 0.4, grid.y + r * gh + gh * 0.4, gw * 0.2, gh * 0.1)
        continue
      }
      const phase = (t * 0.35 + seed * 7) % 1
      ctx.fillStyle = !still && phase < 0.07 ? palette.peak : palette.ink
      const grow = phase < 0.07 ? 1.15 : 1
      ctx.globalAlpha = 0.35 + 0.65 * (1 - phase)
      ctx.fillRect(grid.x + c * gw + gw * 0.12, grid.y + r * gh + gh * 0.16, gw * 0.7 * grow, gh * 0.5 * grow)
      ctx.globalAlpha = 1
    }

    const length = pathLength(points)
    const drawn = length * Math.min(1, Math.max(0, progress * 1.35 - 0.2))
    ctx.lineJoin = 'miter'
    ctx.lineCap = 'butt'
    ctx.lineWidth = vertical ? 6 : Math.max(8, w * 0.0085) + bands.bass * 8
    ctx.strokeStyle = palette.ink
    strokeSpan(ctx, points, 0, drawn)

    // Pacotes a percorrer o sinal
    ctx.strokeStyle = palette.peak
    const packet = vertical ? 30 : w * 0.035
    const lanes = 5
    for (let i = 0; i < lanes; i++) {
      const at = still ? (length * (i + 0.5)) / lanes : ((t * (vertical ? 110 : 260) + (i * length) / lanes) % (length + packet)) - packet
      strokeSpan(ctx, points, Math.max(0, at), Math.min(drawn, at + packet))
    }
  }

  return (
    <div className="px-gutter md:h-full">
      <div ref={host} className="relative h-[38rem] md:h-[24rem] lg:h-full lg:min-h-[18rem]">
        <SignalCanvas draw={draw} className="absolute inset-y-0 left-0 h-full w-full md:w-[calc(100%+var(--gutter))]" />
        <p className="display absolute left-0 top-[11.5%] text-xl md:top-[75%] md:text-[clamp(1.1rem,1.6vw,1.5rem)]">
          {pick(spec.source, locale)}
        </p>
        <ol>
          {spec.stages.map((stage, i) => (
            <li
              key={i}
              className="absolute left-14 right-0 top-[var(--my)] md:left-[var(--x)] md:right-auto md:top-[var(--y)] md:w-[var(--w)] md:pl-6 md:pr-4"
              style={
                {
                  '--my': `${((i + 1.12) / (count + 1)) * 100}%`,
                  '--x': `${(SOURCE + step * i) * 100}%`,
                  '--y': `${(i % 2 === 0 ? HIGH : LOW) * 100 + 7}%`,
                  '--w': `${step * 100}%`,
                } as React.CSSProperties
              }
            >
              <p className="display text-2xl md:text-[clamp(1.4rem,2.2vw,2.1rem)]">{pick(stage.title, locale)}</p>
              <p className="mt-1 text-sm leading-snug text-content-secondary md:text-base">{pick(stage.note, locale)}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
