'use client'

import { useSyncExternalStore } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { profile, pick, socials } from '@/lib/data'
import { player, type NowPlaying } from '@/lib/soundEngine'
import { LocalClock } from '@/components/blueprint/LocalClock'
import { SignalText } from '@/components/signal/SignalText'

/** A onda de repouso do nome: baixa sob o texto, no vermelho à direita. */
const ENVELOPE = [0.44, 0.37, 0.52, 0.64, 0.46, 0.74, 1.06, 0.87, 1.16, 0.77]
const SERVER_STATE: NowPlaying = { label: '', playing: false }

export function Hero() {
  const locale = useLocale()
  const t = useTranslations('hero')
  const now = useSyncExternalStore(player.subscribe, player.get, () => SERVER_STATE)

  return (
    <section id="topo" className="relative flex min-h-svh flex-col justify-between overflow-clip px-gutter pb-5 pt-[calc(var(--header)+1.5rem)] md:pt-[calc(var(--header)+3.5vh)]">
      <div className="relative z-10 max-w-[36rem] md:w-[42vw]">
        <p className="display text-[clamp(1.5rem,2.3vw,2.1rem)]">{pick(profile.role, locale)}</p>
        <p data-clear className="mt-3 max-w-[46ch] text-[clamp(1rem,1.25vw,1.2rem)] leading-snug text-content-secondary">
          {pick(profile.intro, locale)}
        </p>
      </div>

      <div className="mt-10">
        <h1>
          <SignalText text={profile.name} envelope={ENVELOPE} className="hero-name" arrive collapse />
        </h1>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9375rem] leading-tight md:grid-cols-[1fr_1fr_1.4fr_2fr_auto] md:items-end">
          <div>
            <dt className="tele text-v2-muted">{t('base')}</dt>
            <dd className="mt-1 font-medium">{pick(profile.base, locale)}</dd>
          </div>
          <div>
            <dt className="tele text-v2-muted">{t('localTime')}</dt>
            <dd className="mt-1 font-medium">
              <LocalClock locale={locale} />
            </dd>
          </div>
          <div>
            <dt className="tele text-v2-muted">{t('status')}</dt>
            <dd className="mt-1 flex items-center gap-2.5 font-medium">
              <span aria-hidden className="live-dot" />
              {t('available')}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="tele text-v2-muted">{now.playing ? t('nowPlaying') : t('paused')}</dt>
            <dd className="mt-1 min-h-[1.2em] font-medium">
              {now.label && (
                <button type="button" onClick={player.toggle} className="block max-w-full truncate text-left transition-colors hover:text-peak">
                  {now.label}
                </button>
              )}
            </dd>
          </div>
          <div className="col-span-2 flex gap-5 md:col-span-1">
            {socials.map((s) => (
              <dd key={s.name} className="font-medium">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="elo">
                  {s.name}
                </a>
              </dd>
            ))}
          </div>
        </dl>
      </div>
    </section>
  )
}
