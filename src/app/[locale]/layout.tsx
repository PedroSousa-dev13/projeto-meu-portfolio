import type { Metadata } from 'next'
import { Outfit, Playfair_Display, DM_Mono } from 'next/font/google'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { Providers } from '@/components/providers'
import { SoundDock } from '@/components/sound/SoundDock'
import { SoundFlame } from '@/components/sound/SoundFlame'
import { locales, type Locale } from '@/i18n'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

/** Export estático: apenas pt e en são gerados. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const dynamicParams = false

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pedrosousa-dev13.gitlab.io/pessoal/projeto-meu-portfolio/'
  ),
  title: {
    default: 'Meu Portfolio',
    template: '%s | Meu Portfolio',
  },
  description: 'Portfolio pessoal - Desenvolvedor Fullstack',
  keywords: ['portfolio', 'desenvolvedor', 'fullstack', 'react', 'nextjs', 'typescript'],
  authors: [{ name: 'Pedro Sousa' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Meu Portfolio',
  },
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const locale: Locale = locales.includes(params.locale as Locale)
    ? (params.locale as Locale)
    : 'pt'
  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={locale === 'pt' ? 'pt-BR' : 'en'} suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${playfair.variable} ${dmMono.variable} font-sans antialiased bg-v2-bg text-content-primary transition-colors duration-200`}
      >
        <Providers locale={locale} messages={messages}>
          {children}
          <SoundFlame />
          <SoundDock />
        </Providers>
      </body>
    </html>
  )
}
