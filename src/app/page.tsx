import { defaultLocale } from '@/i18n'

/**
 * Redirect estático para o idioma por omissão. O GitHub Pages não suporta
 * redirects do servidor; o root layout não cria <html>, por isso a própria
 * página define a estrutura mínima do documento.
 */
export default function HomePage() {
  return (
    <html lang={defaultLocale === 'pt' ? 'pt-PT' : 'en'}>
      <head>
        <meta httpEquiv="refresh" content={`0; url=./${defaultLocale}/`} />
        <title>Pedro Sousa, Backend Developer</title>
      </head>
      <body style={{ margin: 0, background: '#0b0a0a', color: '#f0ece8', fontFamily: 'system-ui, sans-serif' }}>
        <main style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
          <a href={`./${defaultLocale}/`} style={{ color: 'inherit' }}>
            Entrar no portfolio →
          </a>
        </main>
      </body>
    </html>
  )
}
