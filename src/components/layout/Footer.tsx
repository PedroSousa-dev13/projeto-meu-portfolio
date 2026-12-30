'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUp, Check, Copy } from 'lucide-react'
import { metalBands, pick, profile, socials } from '@/lib/data'
import { LocalClock } from '@/components/blueprint/LocalClock'
import { SignalText } from '@/components/signal/SignalText'
import { BandCarousel } from './BandCarousel'

/** Fecho do site: convite, email que se copia, bandas e barra de estado. */
export function Footer() {
  const t = useTranslations()
  const locale = useLocale()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer>
      <section id="contacto" className="overflow-clip px-gutter pb-16 pt-36 md:pt-56">
        <h2>
          <SignalText text={t('footer.heading')} className="contact-name" />
        </h2>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <div>
            <button
              type="button"
              onClick={copy}
              aria-label={`${t('contact.copy')}: ${profile.email}`}
              className="display group flex max-w-full items-center gap-[0.4em] text-left text-[clamp(1.35rem,3.6vw,3.4rem)] transition-colors hover:text-peak"
            >
              <span className="min-w-0 break-all">{profile.email}</span>
              {copied ? <Check className="h-[0.6em] w-[0.6em] shrink-0" /> : <Copy className="h-[0.6em] w-[0.6em] shrink-0" />}
            </button>
            <p aria-live="polite" className="tele mt-2 min-h-5 text-v2-muted">
              {copied ? t('contact.copied') : t('contact.copy')}
            </p>
          </div>
          <div className="max-w-[36ch]">
            <p className="leading-snug text-content-secondary">{t('footer.openTo')}</p>
            <p className="mt-4 flex gap-6 font-semibold">
              <a href={`mailto:${profile.email}`} className="elo">
                {t('contact.write')}
              </a>
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="elo">
                  {s.name}
                </a>
              ))}
            </p>
          </div>
        </div>
      </section>

      <BandCarousel bands={metalBands} className="border-t border-v2-border px-gutter pb-10 pt-3" />

      <div className="tele flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-v2-border px-gutter py-2 text-v2-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{pick(profile.base, locale)}</span>
        <LocalClock locale={locale} />
        <span>v3, {t('footer.builtWith').toLowerCase()} Next.js</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="-mr-2 ml-auto flex h-11 items-center gap-2 px-2 text-content-primary transition-colors hover:text-peak"
        >
          {t('footer.backTop')}
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  )
}
