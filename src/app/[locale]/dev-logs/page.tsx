import { locales } from '@/i18n'

/** Export estático: gerar as páginas para pt e en. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

import { getTranslations } from 'next-intl/server'
import { PageShell } from '@/components/blueprint/PageShell'
import { PageHeader } from '@/components/blueprint/PageHeader'
import { DevLogs } from '@/components/sections/DevLogs'

export default async function DevLogsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'devLogs' })

  return (
    <PageShell inner>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <DevLogs full />
    </PageShell>
  )
}
