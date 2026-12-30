'use client'

import { useLocale, useTranslations } from 'next-intl'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { pick, projects, type Project } from '@/lib/data'
import { cn } from '@/lib/utils'
import { SectionTitle } from '@/components/blueprint/SectionTitle'
import { SignalMark } from '@/components/signal/SignalMark'
import { FieldPicture } from '@/components/systems/FieldPicture'
import { FlowPicture } from '@/components/systems/FlowPicture'
import { RingsPicture } from '@/components/systems/RingsPicture'

const featured = projects.filter((project) => project.featured)

/** Primeira frase da descrição; o texto inteiro abre no índice. */
const firstSentence = (text: string) => text.split(/(?<=\.)\s+(?=\p{Lu})/u)[0]

/** `split`: texto e ligações em colunas separadas, para capítulos de largura inteira. */
function Facts({ project, split }: { project: Project; split?: boolean }) {
  const locale = useLocale()
  const t = useTranslations()
  const links = [
    { href: project.links.demo, label: t('projects.liveDemo') },
    { href: project.links.github, label: t('projects.sourceCode') },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href))

  return (
    <div className={cn(split && 'grid items-start gap-x-8 lg:grid-cols-[20fr_40fr_40fr]')}>
      <p className={cn('max-w-[46ch] text-lg leading-snug text-content-secondary', split && 'lg:col-start-2 lg:pl-6')}>
        {firstSentence(pick(project.description, locale))}
      </p>
      <div>
        <p className={cn('tele mt-4 max-w-[60ch] text-v2-muted', split && 'lg:mt-1')}>{project.tags.join(', ')}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
          {links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn">
              {link.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
          <a href={`#projeto-${project.id}`} className="group inline-flex min-h-11 items-center gap-2 transition-colors hover:text-peak">
            {t('features.full')}
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
        {links.length === 0 && <p className="tele mt-2 text-v2-muted">{t('features.private')}</p>}
      </div>
    </div>
  )
}

function Highlights({ project }: { project: Project }) {
  const locale = useLocale()
  // O primeiro número já é o contador do desenho
  const items = (project.highlights ?? []).slice(project.system?.kind === 'field' ? 1 : 0)
  if (items.length === 0) return null
  return (
    <dl className="flex flex-wrap items-start gap-x-6 gap-y-4 lg:flex-nowrap lg:justify-between">
      {items.map((item) => (
        <div key={item.label.pt} className="flex flex-col-reverse justify-end">
          <dt className="tele mt-1 max-w-[12ch] text-v2-muted">{pick(item.label, locale)}</dt>
          <dd className="monument !normal-case text-[clamp(2.2rem,3.3vw,3.3rem)]">{pick(item.value, locale)}</dd>
        </div>
      ))}
    </dl>
  )
}

const title = 'monument text-balance'

function Chapter({ project }: { project: Project }) {
  const system = project.system
  let body: React.ReactNode

  if (system?.kind === 'field') {
    body = (
      <div className="flex h-full flex-col gap-8 pb-8 pt-[calc(var(--header)+1rem)]">
        <div className="min-h-0 flex-1">
          <FieldPicture spec={system} />
        </div>
        <div className="grid items-end gap-8 px-gutter lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className={cn(title, 'text-[clamp(4rem,12.4vw,12.5rem)] !leading-[0.78]')}>{project.title}</h3>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <Highlights project={project} />
            <Facts project={project} />
          </div>
        </div>
      </div>
    )
  } else if (system?.kind === 'flow') {
    body = (
      <div className="flex h-full flex-col gap-8 pb-8 pt-[calc(var(--header)+1.5rem)]">
        <h3 className={cn(title, 'px-gutter text-[clamp(2.6rem,6.7vw,6.8rem)] lg:ml-auto lg:max-w-[13em] lg:text-right')}>{project.title}</h3>
        <div className="min-h-0 flex-1">
          <FlowPicture spec={system} />
        </div>
        <div className="space-y-6 px-gutter">
          <Highlights project={project} />
          <Facts project={project} split />
        </div>
      </div>
    )
  } else {
    body = (
      <div className="grid h-full gap-10 px-gutter pb-8 pt-[calc(var(--header)+1rem)] lg:grid-cols-12 lg:gap-0">
        <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <h3 className={cn(title, 'relative z-10 text-[clamp(2.6rem,6.3vw,6.4rem)]')}>{project.title}</h3>
          <div className="space-y-6 lg:max-w-[31vw]">
            <Highlights project={project} />
            <Facts project={project} />
          </div>
        </div>
        <div className="min-h-0 lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:py-4">
          {system ? <RingsPicture spec={system} /> : <SignalMark seed={project.id + project.title} className="h-full min-h-[18rem] w-full" />}
        </div>
      </div>
    )
  }

  return (
    <article className="chapter relative py-14 lg:py-0" aria-label={project.title}>
      <div className="chapter-pin">{body}</div>
    </article>
  )
}

export function Features() {
  const locale = useLocale()
  if (featured.length === 0) return null
  return (
    <section id="destaques" className="pt-28 md:pt-44">
      <div className="px-gutter">
        <SectionTitle id="destaques" locale={locale} className="lg:text-right" />
      </div>
      {featured.map((project) => (
        <Chapter key={project.id} project={project} />
      ))}
    </section>
  )
}
