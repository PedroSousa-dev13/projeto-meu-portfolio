import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { Providers } from '@/components/providers'
import { Header } from '@/components/layout/Header'
import { Cursor } from '@/components/signal/Cursor'
import { SmoothScroll } from '@/components/signal/SmoothScroll'
import { locales, type Locale } from '@/i18n'
import './globals.css'

const archivo = localFont({
  src: '../../fonts/archivo-latin.woff2',
  variable: '--font-archivo',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  display: 'swap',
})

const martian = localFont({
  src: '../../fonts/martian-mono-latin.woff2',
  variable: '--font-martian',
  weight: '100 800',
  declarations: [{ prop: 'font-stretch', value: '75% 112.5%' }],
  display: 'swap',
})

/** Export estático: apenas pt e en são gerados. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const dynamicParams = false

const toLocale = (value: string): Locale =>
  locales.includes(value as Locale) ? (value as Locale) : 'pt'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = toLocale(params.locale)
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || 'https://pedrosousa-dev13.gitlab.io/pessoal/projeto-meu-portfolio/'
    ),
    title: { default: t('title'), template: '%s | Pedro Sousa' },
    description: t('description'),
    keywords: ['Pedro Sousa', 'backend developer', 'C#', '.NET', 'Rust', 'Python', 'IoT'],
    authors: [{ name: 'Pedro Sousa' }],
    openGraph: {
      type: 'website',
      locale: locale === 'pt' ? 'pt_PT' : 'en_US',
      url: '/',
      siteName: 'Pedro Sousa',
      title: t('title'),
      description: t('description'),
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const locale = toLocale(params.locale)
  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={locale === 'pt' ? 'pt-PT' : 'en'} suppressHydrationWarning>
      <body className={`${archivo.variable} ${martian.variable} font-sans antialiased`}>
        <Providers locale={locale} messages={messages}>
          <SmoothScroll />
          <Header />
          {children}
          <Cursor />
        </Providers>
      </body>
    </html>
  )
}
