'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight, Plus } from 'lucide-react'
import { pick, projects, type Project } from '@/lib/data'
import { onFrame } from '@/lib/signal'
import { tagFamily, techSpectrum, usesTech } from '@/lib/stack'
import { asset, cn } from '@/lib/utils'
import { Pill } from '@/components/blueprint/Pill'
import { SectionTitle } from '@/components/blueprint/SectionTitle'
import { SignalMark } from '@/components/signal/SignalMark'
import { Spectrum } from './Spectrum'

const statusTone = { active: 'ok', wip: 'warn', archived: 'off' } as const
const filters = techSpectrum.filter((tech) => tech.count > 1)

function Picture({ project, className }: { project: Project; className?: string }) {
  if (!project.image) return <SignalMark seed={project.id + project.title} className={className} />
  return <img src={asset(project.image)} alt="" width={1200} height={750} loading="lazy" decoding="async" className={cn('object-cover object-top', className)} />
}

/** Pré-visualização que segue o ponteiro (só com rato e ecrã largo). */
function Preview({ project }: { project: Project | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const active = project !== null

  useEffect(() => {
    const el = ref.current
    if (!el || !active) return
    let x = -1
    let y = -1
    let tx = 0
    let ty = 0
    const onMove = (event: PointerEvent) => {
      tx = Math.min(window.innerWidth - el.offsetWidth - 16, event.clientX + 36)
      ty = Math.min(window.innerHeight - el.offsetHeight - 16, Math.max(72, event.clientY - el.offsetHeight / 2))
      if (x < 0) {
        x = tx
        y = ty
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const stop = onFrame(({ dt }) => {
      if (x < 0) return
      const k = Math.min(1, dt * 11)
      x += (tx - x) * k
      y += (ty - y) * k
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      el.style.opacity = '1'
    })
    return () => {
      window.removeEventListener('pointermove', onMove)
      stop()
      el.style.opacity = '0'
    }
  }, [active])

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[clamp(20rem,30vw,29rem)] opacity-0 lg:block">
      {project && (
        <div key={project.id} className="aspect-[16/10] animate-[menu-in_0.45s_var(--out)] overflow-hidden bg-v2-card">
          <Picture project={project} className="h-full w-full" />
        </div>
      )}
    </div>
  )
}

function Row({ project, number, open, heading: Heading, onToggle, onHover }: {
  project: Project
  number: number
  open: boolean
  heading: 'h2' | 'h3'
  onToggle: () => void
  onHover: (project: Project | null) => void
}) {
  const locale = useLocale()
  const t = useTranslations()
  const panel = `descricao-${project.id}`

  return (
    <li id={`projeto-${project.id}`} className="scroll-mt-[calc(var(--header)+1rem)] border-t border-v2-border last:border-b">
      <Heading>
        <button
          type="button"
          onClick={onToggle}
          onPointerEnter={(event) => event.pointerType === 'mouse' && !open && onHover(project)}
          onPointerLeave={() => onHover(null)}
          aria-expanded={open}
          aria-controls={panel}
          className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-4 py-3 text-left transition-colors duration-200 hover:bg-v2-card2 md:grid-cols-12 md:py-2.5"
        >
          <span className="tele hidden text-v2-muted md:col-span-1 md:block md:pl-2">{String(number).padStart(2, '0')}</span>
          <span className="display text-[clamp(1.4rem,2.5vw,2.3rem)] uppercase transition-transform duration-500 [transition-timing-function:var(--out)] md:col-span-6 md:group-hover:translate-x-4">
            {project.title}
          </span>
          <span className="tele col-start-1 mt-1 text-v2-muted md:col-span-2 md:col-start-auto md:mt-0 md:text-content-secondary">
            {pick(project.category, locale)}
          </span>
          <span className="tele hidden truncate text-v2-muted md:col-span-2 md:block">
            {[...new Set(project.tags.map(tagFamily))].slice(0, 3).join(', ')}
          </span>
          <span className="col-start-2 row-span-2 row-start-1 flex h-11 w-8 items-center justify-end md:col-span-1 md:col-start-12 md:row-span-1 md:w-auto md:pr-2">
            <Plus aria-hidden className={cn('h-5 w-5 transition-transform duration-500 [transition-timing-function:var(--out)] group-hover:text-peak', open && 'rotate-45')} />
          </span>
        </button>
      </Heading>
      <div id={panel} className={cn('fold', open && 'is-open')}>
        <div>
          <div className="grid gap-6 pb-10 pt-3 md:grid-cols-12">
            <div className="aspect-[16/10] overflow-hidden bg-v2-card md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-2">
              <Picture project={project} className="h-full w-full" />
            </div>
            <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
              <p className="max-w-[64ch] leading-relaxed text-content-secondary">{pick(project.description, locale)}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Pill>{tag}</Pill>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.links.demo && (
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn">
                    {t('projects.liveDemo')}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
                    {t('projects.sourceCode')}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <Pill tone={statusTone[project.status]}>{t(`projects.status.${project.status}`)}</Pill>
                {project.license && <Pill>{project.license}</Pill>}
                {Boolean(project.stars) && <Pill>★ {project.stars}</Pill>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

/**
 * Índice de todos os projetos e o espectro da stack que o filtra.
 * `page`: variante da rota /projects, sem título próprio.
 */
export function ProjectExplorer({ page = false }: { page?: boolean }) {
  const locale = useLocale()
  const t = useTranslations('index')
  const [tech, setTech] = useState<string | null>(null)
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set())
  const [hovered, setHovered] = useState<Project | null>(null)
  const list = useRef<HTMLDivElement>(null)
  const shown = tech ? projects.filter((project) => usesTech(project, tech)) : projects

  // #projeto-11 abre essa linha, vindo dos destaques ou de um link partilhado
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.match(/^#projeto-(.+)$/)?.[1]
      if (!id || !projects.some((project) => project.id === id)) return
      setTech(null)
      setOpen((current) => new Set(current).add(id))
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  const toggle = (id: string) => {
    setHovered(null)
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }

  const filterFromSpectrum = (next: string) => {
    setTech((current) => (current === next ? null : next))
    list.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  return (
    <>
      <section id="projetos" aria-label={page ? t('page') : undefined} className={cn(!page && 'px-gutter pt-28 md:pt-44')}>
        {!page && <SectionTitle id="projetos" locale={locale} />}
        <div ref={list} className={cn('scroll-mt-[var(--header)] pt-6', !page && 'mt-6 md:mt-10')}>
          <div role="group" aria-label={t('filter')} className="-mx-gutter flex gap-1.5 overflow-x-auto px-gutter pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            {[null, ...filters.map((filter) => filter.tech)].map((option) => (
              <button
                key={option ?? 'all'}
                type="button"
                aria-pressed={tech === option}
                onClick={() => setTech(option)}
                className={cn(
                  'tele min-h-11 shrink-0 px-3 transition-colors md:min-h-9',
                  tech === option ? 'bg-v2-cta-bg text-v2-cta-txt' : 'bg-v2-card2 hover:text-peak'
                )}
              >
                {option ?? t('all')}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="tele mb-4 mt-4 text-v2-muted">
            {t('count', { shown: shown.length, total: projects.length })}
            {tech && `, ${tech}`}
          </p>
          <ul>
            {shown.map((project) => (
              <Row
                key={project.id}
                project={project}
                number={projects.indexOf(project) + 1}
                open={open.has(project.id)}
                heading={page ? 'h2' : 'h3'}
                onToggle={() => toggle(project.id)}
                onHover={setHovered}
              />
            ))}
          </ul>
        </div>
      </section>
      <Preview project={hovered} />
      <Spectrum active={tech} onPick={filterFromSpectrum} page={page} />
    </>
  )
}
