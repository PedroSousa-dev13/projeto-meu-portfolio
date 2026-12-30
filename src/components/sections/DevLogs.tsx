import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { devLogs, pick } from '@/lib/data'
import { formatDate } from '@/lib/date'
import { Pill } from '@/components/blueprint/Pill'
import { Reveal } from '@/components/blueprint/Reveal'
import { SectionTitle } from '@/components/blueprint/SectionTitle'

function LogList({ full }: { full: boolean }) {
  const locale = useLocale()
  return (
    <ul>
      {(full ? devLogs : devLogs.slice(0, 3)).map((log) => (
        <li key={log.id} className="border-t border-v2-border last:border-b">
          <Link
            href={`/${locale}/dev-logs/${log.slug}`}
            className="group grid gap-x-6 gap-y-2 py-5 transition-colors duration-200 hover:bg-v2-card2 md:grid-cols-12 md:items-baseline"
          >
            <span className="tele text-v2-muted md:col-span-2 md:pl-2">{formatDate(log.date, locale)}</span>
            <span className="md:col-span-7">
              <span className="display block text-[clamp(1.4rem,2.3vw,2.1rem)]">{pick(log.title, locale)}</span>
              <span className="mt-2 block max-w-[68ch] leading-snug text-content-secondary">{pick(log.excerpt, locale)}</span>
            </span>
            <span className="tele flex items-center gap-4 text-v2-muted md:col-span-3 md:justify-end md:pr-2">
              {log.status === 'wip' && <Pill tone="warn">WIP</Pill>}
              {log.readTime}
              <ArrowUpRight aria-hidden className="h-5 w-5 text-content-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-peak" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function DevLogs({ full = false }: { full?: boolean }) {
  const locale = useLocale()
  const t = useTranslations('sections')
  if (full) return <LogList full />
  return (
    <section id="logs" className="px-gutter pt-28 md:pt-44">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle id="logs" locale={locale} />
        <Link href={`/${locale}/dev-logs`} className="elo font-semibold">
          {t('viewAll')}
        </Link>
      </div>
      <Reveal className="mt-10 md:mt-14">
        <LogList full={false} />
      </Reveal>
    </section>
  )
}
