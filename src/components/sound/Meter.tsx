'use client'

import { useRef } from 'react'
import { useVisibleFrame } from '@/lib/signal'
import { cn } from '@/lib/utils'

const BARS = 7

/** Medidor da música: parado quando não toca, vermelho quando passa o pico. */
export function Meter({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useVisibleFrame(ref, ({ t, bands }) => {
    const bars = ref.current?.children
    if (!bars) return
    for (let i = 0; i < bars.length; i++) {
      const bar = bars[i]
      if (!(bar instanceof HTMLElement)) continue
      const place = i / (BARS - 1)
      const mix = bands.bass * (1 - place) + bands.treble * place + bands.mid * 0.5 * Math.abs(Math.sin(t * 5 + i * 1.9))
      const level = Math.min(1, 0.14 + mix)
      bar.style.transform = `scaleY(${level.toFixed(2)})`
      bar.style.backgroundColor = level > 0.78 ? 'var(--ds-peak)' : ''
    }
  })

  return (
    <span ref={ref} aria-hidden className={cn('flex items-end gap-[2px]', className)}>
      {Array.from({ length: BARS }, (_, i) => (
        <span key={i} className="h-full flex-1 origin-bottom bg-current" style={{ transform: 'scaleY(0.14)' }} />
      ))}
    </span>
  )
}
