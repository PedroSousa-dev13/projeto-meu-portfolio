'use client'

import { useRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { techSpectrum } from '@/lib/stack'
import { useVisibleFrame } from '@/lib/signal'
import { cn } from '@/lib/utils'
import { SectionTitle } from '@/components/blueprint/SectionTitle'

const loudest = techSpectrum[0]?.count ?? 1
const repeated = techSpectrum.filter((tech) => tech.count > 1)
const single = techSpectrum.filter((tech) => tech.count === 1)
/** Blocos acima deste nível estão no vermelho, como num medidor. */
const PEAK = Math.max(2, Math.ceil(loudest * 0.72))

/** Espectro da stack: uma coluna por tecnologia, um bloco por projeto que a usa. */
export function Spectrum({ active, onPick, page }: { active: string | null; onPick: (tech: string) => void; page: boolean }) {
  const locale = useLocale()
  const t = useTranslations('spectrum')
  const chart = useRef<HTMLUListElement>(null)
  const fill = useRef(0)

  // As colunas enchem à medida que entram no ecrã e respiram com a música
  useVisibleFrame(chart, ({ t: time, bands }) => {
    const el = chart.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    fill.current = Math.max(fill.current, Math.min(1, (window.innerHeight * 0.95 - rect.top) / (window.innerHeight * 0.5)))
    el.querySelectorAll<HTMLElement>('[data-count]').forEach((column, i) => {
      const count = Number(column.dataset.count)
      const beat = (bands.bass * Math.max(0, 1 - i / 8) + bands.treble * Math.min(1, i / 12)) * 2
      const level = fill.current * (count + 3) - i * 0.12 * (1 - fill.current) + Math.sin(time * 2 + i) * 0.2 - beat
      const blocks = column.children
      for (let b = 0; b < blocks.length; b++) {
        const block = blocks[b]
        if (block instanceof HTMLElement) block.style.opacity = blocks.length - b <= Math.max(1, level) ? '1' : '0.14'
      }
    })
  })

  return (
    <section id="stack" className={cn('pt-28 md:pt-44', !page && 'px-gutter')}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionTitle id="stack" locale={locale} />
        <p className="max-w-[38ch] leading-snug text-content-secondary">{t('lead')}</p>
      </div>
      <ul
        ref={chart}
        className="mt-10 flex flex-col gap-1 md:mt-14 md:h-[56svh] md:min-h-[24rem] md:flex-row md:items-end md:gap-[0.6vw]"
      >
        {repeated.map(({ tech, count }) => (
          <li key={tech} className="md:h-full md:min-w-0 md:flex-1">
            <button
              type="button"
              onClick={() => onPick(tech)}
              aria-pressed={active === tech}
              aria-label={`${tech}, ${t('projects', { count })}`}
              className={cn(
                'group flex min-h-11 w-full items-center gap-3 md:h-full md:flex-col-reverse md:items-stretch md:gap-3',
                active !== null && active !== tech && 'opacity-40'
              )}
            >
              <span className="display w-28 shrink-0 text-left text-lg transition-colors group-hover:text-peak md:h-36 md:w-auto md:self-center md:text-[clamp(1.05rem,1.5vw,1.5rem)] md:[writing-mode:vertical-rl]">
                {tech}
              </span>
              <span className="tele order-last w-5 text-right md:order-none md:w-auto md:text-center">{count}</span>
              <span
                data-count={count}
                aria-hidden
                className="flex min-w-0 flex-1 flex-row-reverse justify-end gap-1 md:min-h-0 md:flex-col md:justify-end md:gap-[5px]"
              >
                {Array.from({ length: count }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      'h-7 max-w-[2.2rem] flex-1 transition-[opacity,background-color] duration-150 group-hover:bg-peak md:h-auto md:max-w-none md:flex-none md:basis-[var(--block)]',
                      count - i >= PEAK ? 'bg-peak' : 'bg-content-primary'
                    )}
                    style={{ '--block': `calc((100% - ${(loudest - 1) * 5}px) / ${loudest})` } as React.CSSProperties}
                  />
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-10 grid gap-3 border-t border-v2-border pt-5 md:grid-cols-12">
        <p className="tele text-v2-muted md:col-span-3">{t('once')}</p>
        <p className="tele leading-relaxed text-content-secondary md:col-span-9">{single.map((tech) => tech.tech).join(', ')}</p>
      </div>
    </section>
  )
}
