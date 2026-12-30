'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { onFrame } from '@/lib/signal'

/** Scroll com inércia, só com ponteiro fino e movimento permitido. Toque e teclado ficam nativos. */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const allowed = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    let teardown: (() => void) | null = null

    const apply = () => {
      teardown?.()
      teardown = null
      if (!allowed.matches) return
      const lenis = new Lenis({ lerp: 0.12, prevent: (node) => node.closest('dialog') !== null })
      const stopFrame = onFrame(() => lenis.raf(performance.now()))

      // Âncoras da própria página: anuncia o hash, deixa a página reagir (abrir a linha) e só depois rola
      const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
        const target = link && document.getElementById(link.hash.slice(1))
        if (!link || !target) return
        event.preventDefault()
        history.pushState(history.state, '', link.hash)
        window.dispatchEvent(new HashChangeEvent('hashchange'))
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
            lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - margin, { duration: 1.4 })
            const focusable = target.matches('main') ? target : target.querySelector<HTMLElement>('button, a')
            focusable?.focus({ preventScroll: true })
          })
        )
      }
      document.addEventListener('click', onClick)

      teardown = () => {
        document.removeEventListener('click', onClick)
        stopFrame()
        lenis.destroy()
      }
    }

    apply()
    allowed.addEventListener('change', apply)
    return () => {
      allowed.removeEventListener('change', apply)
      teardown?.()
    }
  }, [pathname])

  return null
}
