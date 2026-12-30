'use client'

import { useEffect, useRef } from 'react'
import { onFrame, prefersReducedMotion, type Frame } from '@/lib/signal'
import { engine } from '@/lib/soundEngine'

export interface Palette {
  ink: string
  dim: string
  ground: string
  peak: string
}

export interface Scene extends Frame {
  ctx: CanvasRenderingContext2D
  w: number
  h: number
  palette: Palette
  /** Movimento reduzido: desenhar a cena completa e parada. */
  still: boolean
}

const readPalette = (el: Element): Palette => {
  const css = getComputedStyle(el)
  const read = (name: string) => css.getPropertyValue(name).trim()
  return {
    ink: read('--ds-content-primary'),
    dim: read('--ds-v2-muted'),
    ground: read('--ds-v2-bg'),
    peak: read('--ds-peak'),
  }
}

/**
 * Canvas decorativo: densidade limitada a 2×, redesenha com o tema e o tamanho,
 * e só consome frames enquanto está visível. O texto fica sempre no DOM.
 */
export function SignalCanvas({ draw, className }: { draw: (scene: Scene) => void; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const saved = useRef(draw)
  saved.current = draw

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let palette = readPalette(canvas)
    let w = 0
    let h = 0
    let stop: (() => void) | null = null
    const still = prefersReducedMotion()

    const paint = (frame: Frame) => {
      if (w === 0 || h === 0) return
      ctx.clearRect(0, 0, w, h)
      saved.current({ ...frame, ctx, w, h, palette, still })
    }
    const paintStill = () => paint({ t: 2, dt: 0, bands: engine.bands })

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (still) paintStill()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const theme = new MutationObserver(() => {
      palette = readPalette(canvas)
      if (still) paintStill()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    const io = new IntersectionObserver(([entry]) => {
      stop?.()
      stop = entry.isIntersecting && !still ? onFrame(paint) : null
    })
    io.observe(canvas)

    return () => {
      ro.disconnect()
      theme.disconnect()
      io.disconnect()
      stop?.()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={className} />
}
