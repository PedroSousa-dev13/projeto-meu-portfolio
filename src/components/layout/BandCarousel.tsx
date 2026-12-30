'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BandLogo } from './BandLogo'

/**
 * Faixa de logos no rodapé: esteira contínua da direita para a esquerda,
 * sem bounce, com 3 posições visíveis em telemóvel e 6 em desktop.
 *
 * O track tem duas cópias idênticas da lista e desloca-se de uma volta
 * completa (`--slides`), fechando o loop sem salto.
 * Pausa no hover e pelo botão; com prefers-reduced-motion não há animação.
 */
export function BandCarousel({
  bands,
  className,
}: {
  bands: string[]
  className?: string
}) {
  const t = useTranslations('footer')
  const [paused, setPaused] = useState(false)
  const [status, setStatus] = useState('')
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    if (mq.matches) setStatus(t('marqueeStatusReduced'))

    const onChange = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches)
      setStatus(event.matches ? t('marqueeStatusReduced') : '')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [t])

  if (bands.length === 0) return null

  const seconds = Math.max(18, bands.length * 3)
  const items = reduceMotion ? bands : [...bands, ...bands]

  function toggle() {
    const next = !paused
    setPaused(next)
    setStatus(next ? t('marqueeStatusPaused') : t('marqueeStatusPlaying'))
  }

  return (
    <section
      role="region"
      aria-roledescription={t('marqueeRegion')}
      aria-label={t('marqueeHeadline')}
      className={cn('logo-carousel logo-carousel--bare', className)}
    >
      <div className="mb-3 flex min-h-8 items-center justify-between gap-4">
        <h3 className="tele text-v2-muted">
          {t('marqueeHeadline')}
        </h3>

        {!reduceMotion && (
          <button
            type="button"
            onClick={toggle}
            aria-label={paused ? t('marqueePlay') : t('marqueePause')}
            aria-pressed={paused}
            className="flex h-11 w-11 shrink-0 items-center justify-center text-content-secondary transition-colors hover:text-peak motion-reduce:hidden"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {status}
      </p>

      <div className="logo-carousel__viewport" tabIndex={reduceMotion ? 0 : undefined}>
        <div
          className={cn('logo-carousel__track', paused && 'is-paused')}
          style={
            {
              '--carousel-duration': `${seconds}s`,
              // Uma cópia completa da lista fecha o ciclo (ver globals.css).
              '--slides': bands.length,
            } as React.CSSProperties
          }
        >
          {items.map((band, i) => (
            <div
              key={`${band}-${i}`}
              className="logo-carousel__slide"
              aria-hidden={i >= bands.length || undefined}
            >
              <BandLogo
                band={band}
                className="transition-opacity text-xl md:text-2xl"
                imgClassName="h-10 w-auto max-w-full object-contain md:h-14"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
