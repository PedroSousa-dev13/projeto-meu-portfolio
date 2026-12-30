import { useLocale, useTranslations } from 'next-intl'
import { certifications, pick } from '@/lib/data'
import { Pill } from '@/components/blueprint/Pill'

export function Certifications() {
  const locale = useLocale()
  const t = useTranslations('certifications')
  return (
    <ul>
      {certifications.map((cert) => (
        <li key={cert.id} className="border-t border-v2-border py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h4 className="display text-[clamp(1.5rem,2.2vw,2.1rem)]">{pick(cert.name, locale)}</h4>
            <p className="tele text-v2-muted">{cert.year}</p>
          </div>
          <p className="mt-2 leading-snug">
            {cert.issuer}
            {cert.credentialId && (
              <span className="text-v2-muted">
                , {t('credential').toLowerCase()} {cert.credentialId}
              </span>
            )}
          </p>
          <div className="mt-3">
            <Pill tone={cert.status === 'active' ? 'ok' : 'warn'}>{cert.status === 'active' ? t('active') : t('progress')}</Pill>
          </div>
        </li>
      ))}
    </ul>
  )
}
