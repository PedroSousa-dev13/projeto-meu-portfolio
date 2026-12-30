import type { RefObject } from 'react'
import { chapterProgress } from '@/lib/signal'

export type Point = [number, number]

/** Progresso do capítulo que contém o elemento; completo com movimento reduzido. */
export function progressOf(ref: RefObject<HTMLElement>, still: boolean): number {
  const chapter = ref.current?.closest<HTMLElement>('.chapter')
  return still || !chapter ? 1 : chapterProgress(chapter)
}

export function pathLength(points: Point[]): number {
  let total = 0
  for (let i = 1; i < points.length; i++) total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
  return total
}

/** Traça o troço [from, to] (em px) de uma linha poligonal. */
export function strokeSpan(ctx: CanvasRenderingContext2D, points: Point[], from: number, to: number) {
  let walked = 0
  let started = false
  ctx.beginPath()
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]
    const [bx, by] = points[i]
    const length = Math.hypot(bx - ax, by - ay)
    const a = Math.max(from, walked)
    const b = Math.min(to, walked + length)
    if (b > a && length > 0) {
      const at = (d: number): Point => [ax + ((bx - ax) * (d - walked)) / length, ay + ((by - ay) * (d - walked)) / length]
      const [sx, sy] = at(a)
      const [ex, ey] = at(b)
      if (!started) ctx.moveTo(sx, sy)
      started = true
      ctx.lineTo(ex, ey)
    }
    walked += length
  }
  if (started) ctx.stroke()
}
