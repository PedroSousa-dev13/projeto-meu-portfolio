'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { engine, fileBands, simBands, type Bands } from './soundEngine'
import { clamp } from './utils'

/**
 * Relógio único do site: um só requestAnimationFrame alimenta letras, canvas e medidores.
 * Pára sozinho quando não há subscritores (tudo fora do ecrã) ou o separador está escondido.
 */
export interface Frame {
  /** Segundos desde o arranque. */
  t: number
  /** Segundos desde o último frame, limitado para não saltar após uma pausa. */
  dt: number
  bands: Bands
}

type Listener = (frame: Frame) => void

const listeners = new Set<Listener>()
let raf = 0
let last = 0

const ease = (current: number, target: number, up: number, down: number) =>
  current + (target - current) * (target > current ? up : down)

function updateBands() {
  const target: Bands = !engine.playing
    ? { bass: 0, mid: 0, treble: 0 }
    : (engine.mode === 'file' ? fileBands() : null) ?? simBands(engine.songTime)
  engine.bands = {
    bass: ease(engine.bands.bass, target.bass, 0.5, 0.09),
    mid: ease(engine.bands.mid, target.mid, 0.3, 0.07),
    treble: ease(engine.bands.treble, target.treble, 0.6, 0.14),
  }
}

function loop(now: number) {
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
  last = now
  updateBands()
  const frame: Frame = { t: now / 1000, dt, bands: engine.bands }
  for (const listener of [...listeners]) listener(frame)
  if (listeners.size > 0) raf = requestAnimationFrame(loop)
  else raf = 0
}

export function onFrame(listener: Listener): () => void {
  listeners.add(listener)
  if (!raf) {
    last = 0
    raf = requestAnimationFrame(loop)
  }
  return () => {
    listeners.delete(listener)
  }
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Corre `callback` a cada frame enquanto o elemento está visível. Não corre com movimento reduzido. */
export function useVisibleFrame(ref: RefObject<HTMLElement>, callback: Listener) {
  const saved = useRef(callback)
  saved.current = callback

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let stop: (() => void) | null = null
    const io = new IntersectionObserver(([entry]) => {
      stop?.()
      stop = entry.isIntersecting ? onFrame((frame) => saved.current(frame)) : null
    })
    io.observe(el)
    return () => {
      io.disconnect()
      stop?.()
    }
  }, [ref])
}

/**
 * Progresso 0→1 de um capítulo. Fixado (mais alto que o ecrã): percorre a distância de scroll.
 * Em fluxo normal: completa-se quando o topo chega a um terço do ecrã.
 */
export function chapterProgress(el: HTMLElement): number {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  const travel = rect.height - vh
  if (travel > vh * 0.5) return clamp((vh * 0.55 - rect.top) / (travel * 0.72 + vh * 0.55))
  return clamp((vh * 0.9 - rect.top) / (vh * 0.65))
}
