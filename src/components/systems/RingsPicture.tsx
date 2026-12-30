'use client'

import { Fragment, useRef } from 'react'
import { useLocale } from 'next-intl'
import { pick, type SystemSpec } from '@/lib/data'
import { cn } from '@/lib/utils'
import { SignalCanvas, type Scene } from '@/components/signal/SignalCanvas'
import { progressOf } from './geometry'

type RingsSpec = Extract<SystemSpec, { kind: 'rings' }>

const PERIOD = 5.2
/** Altura (0–1) do satélite i de n. À esquerda começa mais abaixo, para deixar o título respirar. */
const slot = (side: 'left' | 'right', i: number, n: number) => {
  const top = side === 'left' ? 0.4 : 0.13
  return n === 1 ? 0.5 : top + ((0.87 - top) * i) / (n - 1)
}
/** Quebra antes do ponto nos nomes compostos (Infrastructure.Windows). */
const breakable = (name: string) =>
  name.split('.').map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          <wbr />.
        </>
      )}
      {part}
    </Fragment>
  ))

/** Camadas concêntricas como traços circulares; os pulsos entram pelos sistemas externos e saem pela interface. */
export function RingsPicture({ spec }: { spec: RingsSpec }) {
  const locale = useLocale()
  const host = useRef<HTMLDivElement>(null)

  const draw = ({ ctx, w, h, t, palette, bands, still }: Scene) => {
    const progress = progressOf(host, still)
    const wide = w >= 560
    const cx = w / 2
    const cy = h / 2
    const R = wide ? Math.min(h * 0.47, w * 0.29) : Math.min(h, w) * 0.44
    const radii = [0.3, 0.64, 1].map((f) => f * R)
    // As etiquetas seguem o raio realmente desenhado
    const radius = `${R.toFixed(1)}px`
    if (host.current && host.current.style.getPropertyValue('--R') !== radius) host.current.style.setProperty('--R', radius)

    const spokes = [
      ...spec.right.map((_, i) => ({ side: 1, y: h * slot('right', i, spec.right.length), phase: i / spec.right.length })),
      ...spec.left.map((_, i) => ({ side: -1, y: h * slot('left', i, spec.left.length), phase: i / spec.left.length + 0.45 })),
    ].map((s) => {
      const x0 = wide ? cx + s.side * w * 0.315 : cx + s.side * w * 0.5
      const angle = Math.atan2(s.y - cy, x0 - cx)
      return { ...s, x0, angle, u: still ? 0.4 : (t / PERIOD + s.phase) % 1 }
    })

    // Cada anel vibra onde um pulso o atravessou há pouco
    const ripple = (ring: number, angle: number) => {
      let sum = 0
      for (const s of spokes) {
        const inward = s.side > 0
        const hit = inward ? [0.62, 0.42, 0.2][ring] : [0.05, 0.3, 0.6][ring]
        const since = (s.u - hit + 1) % 1
        if (since > 0.4) continue
        let d = Math.abs(angle - s.angle) % (Math.PI * 2)
        if (d > Math.PI) d = Math.PI * 2 - d
        sum += Math.exp(-((d / 0.42) ** 2)) * Math.exp(-since * 9) * Math.cos(d * 26 - since * 60)
      }
      return sum
    }

    const ring = (index: number, from: number, to: number, shown: number) => {
      if (shown <= 0) return
      const end = from + (to - from) * shown
      ctx.beginPath()
      for (let a = from; a <= end + 0.001; a += 0.012) {
        const hum = Math.sin(a * 24 + t * 2 + index * 2) * (0.9 + bands.mid * 5)
        const r = radii[index] + hum + ripple(index, a) * R * (wide ? 0.085 : 0.05) * progress
        const x = cx + Math.cos(a) * r
        const y = cy + Math.sin(a) * r
        if (a === from) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    const stage = (i: number) => Math.min(1, Math.max(0, progress * 3.6 - i * 0.8))
    ctx.strokeStyle = palette.ink
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(3, R * 0.022)
    ring(0, -Math.PI / 2, Math.PI * 1.5, stage(0))
    ctx.lineWidth = Math.max(2.5, R * 0.014)
    ring(1, -Math.PI / 2, Math.PI * 1.5, stage(1))
    ctx.lineWidth = Math.max(2, R * 0.009)
    const notch = 0.09
    ring(2, -Math.PI / 2 + notch, Math.PI / 2 - notch, stage(2))
    ring(2, Math.PI / 2 + notch, Math.PI * 1.5 - notch, stage(2))

    const links = stage(3)
    for (const s of spokes) {
      const ex = cx + Math.cos(s.angle) * radii[2]
      const ey = cy + Math.sin(s.angle) * radii[2]
      ctx.lineWidth = 1.25
      ctx.strokeStyle = palette.dim
      ctx.beginPath()
      ctx.moveTo(s.x0, s.y)
      ctx.lineTo(s.x0 + (ex - s.x0) * links, s.y + (ey - s.y) * links)
      ctx.stroke()
      if (links < 1) continue
      // Pulso: entra até ao centro (sistemas externos) ou sai do centro (interface)
      const k = s.u / 0.62
      if (k > 1) continue
      const at = s.side > 0 ? k : 1 - k
      const tail = s.side > 0 ? Math.max(0, at - 0.09) : Math.min(1, at + 0.09)
      const ix = cx + Math.cos(s.angle) * radii[0]
      const iy = cy + Math.sin(s.angle) * radii[0]
      ctx.strokeStyle = palette.peak
      ctx.lineWidth = Math.max(3, R * 0.016)
      ctx.beginPath()
      ctx.moveTo(s.x0 + (ix - s.x0) * tail, s.y + (iy - s.y) * tail)
      ctx.lineTo(s.x0 + (ix - s.x0) * at, s.y + (iy - s.y) * at)
      ctx.stroke()
    }
  }

  const label = 'absolute -translate-x-1/2 -translate-y-1/2 bg-v2-bg px-1.5 text-center leading-tight'

  return (
    <div className="h-full">
      <div
        ref={host}
        className="relative mx-auto aspect-square w-full [--R:44cqw] [container-type:size] md:aspect-auto md:h-[32rem] lg:h-full lg:min-h-[min(76svh,46rem)] md:[--R:min(47cqh,29cqw)]"
      >
        <SignalCanvas draw={draw} className="absolute inset-0 h-full w-full" />
        <span className={cn(label, 'display left-1/2 top-1/2 text-[clamp(1.1rem,2vw,1.8rem)]')}>{spec.layers[0]}</span>
        <span className={cn(label, 'display left-1/2 top-[calc(50%-0.47*var(--R))] text-[clamp(1rem,1.5vw,1.4rem)]')}>
          {spec.layers[1]}
        </span>
        <span className={cn(label, 'display left-[calc(50%-0.82*var(--R))] top-1/2 text-[clamp(1rem,1.5vw,1.4rem)]')}>
          {spec.split[0]}
        </span>
        <span className={cn(label, 'display left-[calc(50%+0.82*var(--R))] top-1/2 max-w-[calc(0.33*var(--R))] text-[clamp(0.75rem,1.1vw,1.05rem)]')}>
          {breakable(spec.split[1])}
        </span>
        {(['left', 'right'] as const).map((side) =>
          spec[side].map((item, i) => (
            <span
              key={`${side}-${i}`}
              className={cn(
                'absolute hidden max-w-[18cqw] -translate-y-1/2 text-[0.9375rem] font-medium leading-tight md:block',
                side === 'left' ? 'right-[calc(50%+32.5cqw)] text-right' : 'left-[calc(50%+32.5cqw)]'
              )}
              style={{ top: `${slot(side, i, spec[side].length) * 100}%` }}
            >
              {pick(item, locale)}
            </span>
          ))
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 text-sm leading-snug md:hidden">
        {(['left', 'right'] as const).map((side, s) => (
          <div key={side}>
            <p className="display break-words text-base">{breakable(spec.split[s])}</p>
            <ul className="mt-2 space-y-1 text-content-secondary">
              {spec[side].map((item, i) => (
                <li key={i}>{pick(item, locale)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
