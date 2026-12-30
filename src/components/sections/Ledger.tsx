import { useLocale, useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/blueprint/SectionTitle'
import { Reveal } from '@/components/blueprint/Reveal'
import { Certifications } from './Certifications'
import { Journey } from './Journey'

/** Trajetória e certificações lado a lado. */
export function Ledger() {
  const locale = useLocale()
  const t = useTranslations('sections')
  return (
    <section id="trajetoria" className="px-gutter pt-28 md:pt-44">
      <SectionTitle id="trajetoria" locale={locale} />
      <Reveal className="mt-10 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Journey />
        </div>
        <div id="certs" className="lg:col-span-5">
          <h3 className="tele pb-3 text-v2-muted">{t('certifications')}</h3>
          <Certifications />
        </div>
      </Reveal>
    </section>
  )
}
