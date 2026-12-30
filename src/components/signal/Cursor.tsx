'use client'

import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/signal'

/** Marcador quadrado que achata num traço sobre o que é clicável. Segue o ponteiro sem atraso. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || prefersReducedMotion()) return
    const root = document.documentElement

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      root.classList.add('has-cursor')
      el.style.opacity = '1'
      el.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      const target = event.target instanceof Element ? event.target : null
      el.classList.toggle('is-over', Boolean(target?.closest('a, button, label, summary')))
    }
    const hide = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('mouseleave', hide)
    return () => {
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('mouseleave', hide)
      root.classList.remove('has-cursor')
    }
  }, [])

  return (
    <div ref={ref} className="cursor" aria-hidden>
      <div className="cursor-dot" />
    </div>
  )
}
