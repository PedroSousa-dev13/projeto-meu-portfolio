import { setRequestLocale } from 'next-intl/server'
import { locales } from '@/i18n'
import { PageShell } from '@/components/blueprint/PageShell'
import { Hero } from '@/components/sections/Hero'
import { Now } from '@/components/sections/Now'
import { Features } from '@/components/sections/Features'
import { ProjectExplorer } from '@/components/sections/ProjectExplorer'
import { Ledger } from '@/components/sections/Ledger'
import { DevLogs } from '@/components/sections/DevLogs'
import { Offers } from '@/components/sections/Offers'

/** Export estático: gerar as páginas para pt e en. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default function HomePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale)
  return (
    <PageShell>
      <Hero />
      <Now />
      <Features />
      <ProjectExplorer />
      <Ledger />
      <DevLogs />
      <Offers />
    </PageShell>
  )
}
