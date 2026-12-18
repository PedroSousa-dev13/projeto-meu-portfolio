import { locales } from '@/i18n'

/** Export estático: gerar as páginas para pt e en. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { ArrowLeft, ExternalLink, Music, Play, Skull } from 'lucide-react'
import { playlist } from '@/lib/data'
import { PageShell } from '@/components/blueprint/PageShell'
import { Pill } from '@/components/blueprint/Pill'

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return (
    <PageShell>
      <div className="px-6 py-10 sm:px-10">
        {/* Back link */}
        <Link
          href={`/${locale}`}
          className="mb-8 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-v2-muted transition-colors hover:text-content-primary"
        >
          <ArrowLeft className="h-3 w-3" />
          {t('nav.home')}
        </Link>

        {/* Header */}
        <header className="mb-10 border-b border-v2-border pb-8">
          <div className="mb-4 flex items-center gap-3">
            <Skull className="h-6 w-6 text-content-secondary" />
            <Pill>Heavy Metal</Pill>
          </div>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-content-primary sm:text-4xl">
            Playlist
          </h1>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-content-secondary">
            {t('playlist.subtitle')}
          </p>
        </header>

        {/* Faixas */}
        <section>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted2">
            {t('playlist.tracks')}
            <span className="ml-2 text-v2-muted">{playlist.length}</span>
          </p>
          <ul className="border-b border-v2-border">
            {playlist.map((track, i) => (
              <li
                key={i}
                className="group flex items-center gap-4 border-t border-v2-border py-4 transition-colors hover:bg-v2-card/50"
              >
                <span className="w-6 shrink-0 font-mono text-[11px] tabular-nums text-v2-muted2">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <a
                  href={`https://www.youtube.com/watch?v=${track.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex min-w-0 flex-1 items-center gap-3"
                >
                  <Play className="h-3.5 w-3.5 shrink-0 text-v2-muted2 transition-colors group-hover:text-content-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-content-primary transition-colors group-hover:text-content-primary">
                      {track.label}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
                      {track.band}
                    </p>
                  </div>
                  <ExternalLink className="h-3 w-3 shrink-0 text-v2-muted2 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Link YouTube Music */}
        <div className="mt-8">
          <a
            href="https://music.youtube.com/playlist?list=PLP12XqNUM1xTLEZ6jwKvMehEFoObXyAKv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-v2-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-content-secondary transition-colors hover:border-v2-border-hover hover:text-content-primary"
          >
            <Music className="h-3.5 w-3.5" />
            {t('playlist.listenYoutubeMusic')}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </PageShell>
  )
}
