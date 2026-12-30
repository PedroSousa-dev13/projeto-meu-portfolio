'use client'

import { useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'
import { pick, type SystemSpec } from '@/lib/data'
import { SignalCanvas, type Scene } from '@/components/signal/SignalCanvas'
import { progressOf } from './geometry'

type FieldSpec = Extract<SystemSpec, { kind: 'field' }>

/** Catálogo desenhado à unidade: um traço por item, o segundo grupo a cheio e percorrido pelo varrimento. */
export function FieldPicture({ spec }: { spec: FieldSpec }) {
  const locale = useLocale()
  const host = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const pointer = useRef({ x: -999, y: -999, power: 0, target: 0 })
  const format = (value: number) =>
    new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'pt-PT', { useGrouping: true }).format(value).replace(/^(\d)(\d{3})$/, '$1 $2')

  useEffect(() => {
    const el = host.current
    if (!el) return
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      Object.assign(pointer.current, { x: event.clientX - rect.left, y: event.clientY - rect.top, target: 1 })
    }
    const onLeave = () => {
      pointer.current.target = 0
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const total = spec.main.count + spec.peak.count

  const draw = ({ ctx, w, h, t, dt, palette, bands, still }: Scene) => {
    const progress = progressOf(host, still)
    const p = pointer.current
    p.power += (p.target - p.power) * Math.min(1, dt * 6)

    const cell = Math.sqrt((w * h) / (total * 1.75))
    const rows = Math.max(1, Math.floor(h / (cell * 1.75)))
    const columns = Math.ceil(total / rows)
    const cw = w / columns
    const ch = h / rows
    const lit = Math.round(total * progress)
    const peakFrom = Math.floor(spec.main.count / rows)
    const scan = peakFrom + ((t * 9) % Math.max(1, columns - peakFrom + 6)) - 3
    const reach = Math.max(70, w * 0.09)

    const soft = new Path2D()
    const loud = new Path2D()
    const solid = new Path2D()
    const hot = new Path2D()
    for (let i = 0; i < total; i++) {
      const c = Math.floor(i / rows)
      const r = i % rows
      const x = c * cw
      const y = r * ch
      const isPeak = i >= spec.main.count
      if (i >= lit) {
        soft.rect(x + cw * 0.3, y + ch * 0.46, cw * 0.3, Math.max(1, ch * 0.08))
        continue
      }
      const swell =
        0.5 + 0.28 * Math.sin(c * 0.07 - t * 1.1 + r * 0.16) + 0.22 * Math.sin(c * 0.19 + t * 0.7 - r * 0.31) + bands.bass * 0.3
      const dx = (x - p.x) / reach
      const dy = (y - p.y) / reach
      const near = dx * dx + dy * dy < 6 ? Math.exp(-(dx * dx + dy * dy)) * p.power : 0
      const level = Math.min(1, Math.max(0.1, swell * 0.72 + near))
      const tall = ch * 0.9 * level
      if (isPeak) {
        const target = !still && Math.abs(c - scan) < 1.3 ? hot : solid
        target.rect(x + cw * 0.12, y + ch * 0.06, cw * 0.72, ch * 0.84)
      } else {
        const target = near > 0.55 ? hot : level > 0.62 ? loud : soft
        target.rect(x + cw * 0.28, y + (ch - tall) / 2, Math.max(1, cw * 0.36), tall)
      }
    }
    ctx.fillStyle = palette.dim
    ctx.fill(soft)
    ctx.fillStyle = palette.ink
    ctx.fill(loud)
    ctx.fill(solid)
    ctx.fillStyle = palette.peak
    ctx.fill(hot)

    if (counter.current) {
      const text = format(Math.min(spec.main.count, lit))
      if (counter.current.textContent !== text) counter.current.textContent = text
    }
  }

  return (
    <div className="flex h-full flex-col px-gutter">
      <div className="flex items-end justify-between gap-6 pb-3">
        <p className="flex items-baseline gap-3">
          <span className="sr-only">{format(spec.main.count)}</span>
          <span ref={counter} aria-hidden className="monument text-[clamp(2.4rem,5vw,4.6rem)] [font-variant-numeric:tabular-nums]">
            {format(spec.main.count)}
          </span>
          <span className="tele">{pick(spec.main.label, locale)}</span>
        </p>
        <p className="tele flex flex-col items-end gap-1 text-right">
          <span>
            {format(spec.peak.count)} {pick(spec.peak.label, locale)}
          </span>
          <span className="flex items-center gap-2 text-peak">
            <span aria-hidden className="h-3 w-[3px] bg-peak" />
            {pick(spec.scan, locale)}
          </span>
        </p>
      </div>
      <div ref={host} className="relative min-h-[46svh] flex-1 lg:min-h-[30svh]">
        <SignalCanvas draw={draw} className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  )
}
