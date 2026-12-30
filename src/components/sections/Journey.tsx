import { useLocale, useTranslations } from 'next-intl'
import { education, experience, pick } from '@/lib/data'
import { Pill } from '@/components/blueprint/Pill'

function Entry({ name, place, title, meta, tags, current }: {
  name: string
  place: string
  title: string
  meta: string[]
  tags: string[]
  current?: boolean
}) {
  const t = useTranslations('journey')
  return (
    <li className="border-t border-v2-border py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="display text-[clamp(1.5rem,2.2vw,2.1rem)]">{name}</h4>
        <p className="tele text-v2-muted">{meta.join(', ')}</p>
      </div>
      <p className="mt-2 leading-snug">
        {title}, <span className="text-v2-muted">{place}</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {current && <Pill tone="warn">{t('current')}</Pill>}
        {tags.map((tag) => (
          <Pill key={tag}>{tag}</Pill>
        ))}
      </div>
    </li>
  )
}

/** Experiência e formação em registo compacto. */
export function Journey() {
  const locale = useLocale()
  const t = useTranslations('sections')
  return (
    <div className="space-y-10">
      <div>
        <h3 className="tele pb-3 text-v2-muted">{t('experience')}</h3>
        <ul>
          {experience.flatMap((exp) =>
            exp.roles.map((role) => (
              <Entry
                key={role.id}
                name={exp.company}
                place={pick(exp.location, locale)}
                title={pick(role.title, locale)}
                meta={[role.period, pick(role.duration, locale), pick(role.type, locale)]}
                tags={role.tags}
                current={exp.current}
              />
            ))
          )}
        </ul>
      </div>
      <div>
        <h3 className="tele pb-3 text-v2-muted">{t('education')}</h3>
        <ul>
          {education.map((ed) => (
            <Entry
              key={ed.id}
              name={ed.institution}
              place={pick(ed.location, locale)}
              title={pick(ed.degree, locale)}
              meta={[ed.period, pick(ed.duration, locale), pick(ed.type, locale)]}
              tags={ed.tags}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
