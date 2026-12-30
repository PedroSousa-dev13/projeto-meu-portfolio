'use client'

import { useMemo, useRef } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { devLogs, pick, projects, type Loc } from '@/lib/data'
import { formatDate } from '@/lib/date'
import { seeded } from '@/lib/random'
import { SectionTitle } from '@/components/blueprint/SectionTitle'
import { Reveal } from '@/components/blueprint/Reveal'
import { SignalCanvas, type Scene } from '@/components/signal/SignalCanvas'

interface Channel {
  key: string
  title: Loc
  text: Loc
  href: string
  date?: string
  tags: string[]
  kind: 'log' | 'project'
}

/** O que está em curso: dev logs e projetos com `status: 'wip'`. */
const channels: Channel[] = [
  ...devLogs
    .filter((log) => log.status === 'wip')
    .map((log): Channel => ({
      key: `log-${log.id}`, title: log.title, text: log.excerpt, href: `/dev-logs/${log.slug}`, date: log.date, tags: log.tags, kind: 'log',
    })),
  ...projects
    .filter((project) => project.status === 'wip')
    .map((project): Channel => ({
      key: `project-${project.id}`, title: { pt: project.title, en: project.title }, text: project.description,
      href: `#projeto-${project.id}`, tags: project.tags, kind: 'project',
    })),
]

/** Registo contínuo: a caneta está à direita, o passado corre para a esquerda. */
function Trace({ seed, className }: { seed: string; className?: string }) {
  const level = useRef(0)
  const host = useRef<HTMLDivElement>(null)
  const hot = useRef(false)
  const events = useMemo(() => {
    const random = seeded(seed)
    return Array.from({ length: 24 }, () => ({ at: random() * 12, size: 0.35 + random() * 0.65, width: 0.05 + random() * 0.06 }))
  }, [seed])

  const draw = ({ ctx, w, h, t, dt, palette, bands, still }: Scene) => {
    hot.current = host.current?.closest('a')?.matches(':hover, :focus-visible') ?? false
    level.current += ((hot.current ? 1 : 0) - level.current) * Math.min(1, dt * 6)
    const pen = w - 14
    const mid = h * 0.55
    const amp = h * 0.36 * (0.72 + level.current * 0.55 + bands.bass * 0.4)
    const speed = 1.15
    const sample = (time: number) => {
      const loop = ((time % 12) + 12) % 12
      let y = Math.sin(time * 5.1) * 0.035 + Math.sin(time * 11.3) * 0.02
      for (const e of events) {
        const d = (loop - e.at) / e.width
        if (Math.abs(d) < 5) y += e.size * Math.exp(-d * d) * Math.cos(d * 3.1)
      }
      return y
    }
    const seconds = w / 150
    ctx.lineJoin = 'round'
    const gradient = ctx.createLinearGradient(0, 0, w, 0)
    gradient.addColorStop(0, 'transparent')
    gradient.addColorStop(0.35, palette.ink)
    ctx.strokeStyle = gradient
    ctx.lineWidth = 2
    ctx.beginPath()
    const now = still ? 3 : t * speed
    for (let x = 0; x <= pen; x += 1.5) {
      const y = mid - sample(now - ((pen - x) / pen) * seconds) * amp
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
    ctx.fillStyle = palette.peak
    ctx.beginPath()
    ctx.arc(pen, mid - sample(now) * amp, 5 + level.current * 3, 0, Math.PI * 2)
    ctx.fill()
  }

  return (
    <div ref={host} className={className}>
      <SignalCanvas draw={draw} className="h-full w-full" />
    </div>
  )
}

export function Now() {
  const locale = useLocale()
  const t = useTranslations('now')
  if (channels.length === 0) return null

  return (
    <section id="agora" aria-label={t('lead')} className="pt-28 md:pt-40">
      <div className="px-gutter">
        <SectionTitle id="agora" locale={locale} />
      </div>
      <ul className="mt-10 md:mt-16">
        {channels.map((channel) => {
          const [name, ...rest] = pick(channel.title, locale).split(' — ')
          return (
            <li key={channel.key} className="border-t border-v2-border last:border-b">
              <Link
                href={channel.kind === 'log' ? `/${locale}${channel.href}` : channel.href}
                className="group relative block overflow-hidden transition-colors duration-300 hover:bg-v2-card"
              >
                <Trace seed={channel.key} className="h-28 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[44%] lg:w-[58%]" />
                <Reveal className="relative grid gap-5 px-gutter pb-9 md:grid-cols-12 md:py-14">
                  <div className="md:col-span-7">
                    <p className="tele flex items-center gap-3 text-peak">
                      <span aria-hidden className="live-dot" />
                      {t('live')}
                    </p>
                    <h3 className="monument mt-4 text-[clamp(2.7rem,6.6vw,6.6rem)]">{name}</h3>
                    {rest.length > 0 && <p className="display mt-3 text-xl md:text-2xl">{rest.join(' — ')}</p>}
                    <p className="mt-4 max-w-[52ch] leading-snug text-content-secondary">{pick(channel.text, locale)}</p>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-4 md:col-span-12 md:mt-4">
                    <p className="tele max-w-[70ch] text-v2-muted">
                      {channel.tags.join(', ')}
                    </p>
                    <p className="flex items-center gap-6 bg-v2-bg py-1 pl-3 transition-colors duration-300 group-hover:bg-v2-card">
                      {channel.date && (
                        <span className="tele text-v2-muted">
                          {t('since')} {formatDate(channel.date, locale)}
                        </span>
                      )}
                      <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-peak">
                        {channel.kind === 'log' ? t('read') : t('project')}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </p>
                  </div>
                </Reveal>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
