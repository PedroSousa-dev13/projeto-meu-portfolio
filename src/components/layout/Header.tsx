'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { Moon, Sun, X } from 'lucide-react'
import { cn, stripBasePath } from '@/lib/utils'
import { profile, socials } from '@/lib/data'
import { LocalClock } from '@/components/blueprint/LocalClock'
import { SoundDock } from '@/components/sound/SoundDock'

const navigation = [
  { name: 'home', href: '/' },
  { name: 'projects', href: '/projects' },
  { name: 'journey', href: '/journey' },
  { name: 'certifications', href: '/certifications' },
  { name: 'devLogs', href: '/dev-logs' },
  { name: 'playlist', href: '/playlist' },
  { name: 'contact', href: '/contact' },
] as const

export function Header() {
  const pathname = stripBasePath(usePathname()).replace(/\/$/, '')
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => menu.current?.close(), [pathname])

  const switchLocale = () => {
    const next = locale === 'pt' ? 'en' : 'pt'
    router.push(pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${next}`), { scroll: false })
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === `/${locale}` : pathname.startsWith(`/${locale}${href}`)

  const control = 'flex h-11 min-w-11 items-center justify-center px-2 transition-colors hover:text-peak'

  return (
    <>
      <a href="#conteudo" className="btn fixed left-2 top-2 z-[80] -translate-y-20 focus:translate-y-0">
        {t('header.skip')}
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 flex h-[var(--header)] items-center gap-3 px-gutter transition-colors duration-300',
          scrolled && 'bg-v2-bg'
        )}
      >
        <Link
          href={`/${locale}`}
          className="display flex h-11 shrink-0 items-center text-lg uppercase transition-colors hover:text-peak"
          aria-label={`${profile.name}, ${t('nav.home')}`}
        >
          {profile.name}
        </Link>
        <div className="ml-1 min-w-0 md:ml-6">
          <SoundDock />
        </div>
        <div className="ml-auto flex shrink-0 items-center">
          <button type="button" onClick={switchLocale} aria-label={t('header.toggleLocale')} className={cn(control, 'tele gap-1.5')}>
            {(['pt', 'en'] as const).map((code) => (
              <span key={code} className={cn('uppercase', code === locale ? 'font-bold' : 'hidden text-v2-muted sm:inline')}>
                {code}
              </span>
            ))}
          </button>
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            aria-label={t('header.toggleTheme')}
            className={control}
          >
            {!mounted || resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-haspopup="dialog"
            aria-label={t('header.openMenu')}
            className={cn(control, '-mr-2 text-[0.9375rem] font-semibold')}
          >
            {t('header.menu')}
          </button>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label={t('header.menu')}
        className="menu fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col overflow-y-auto overscroll-contain bg-v2-cta-bg px-gutter pb-6 text-v2-cta-txt"
      >
        <div className="flex h-[var(--header)] shrink-0 items-center justify-between">
          <span className="display text-lg uppercase">{profile.name}</span>
          <button
            type="button"
            onClick={() => menu.current?.close()}
            className="-mr-2 flex h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold hover:underline"
          >
            {t('header.close')}
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav aria-label={t('header.menu')} className="my-auto py-4">
          <ul>
            {navigation.map((item, i) => (
              <li key={item.name} style={{ '--i': i } as React.CSSProperties}>
                <Link
                  href={`/${locale}${item.href}`}
                  onClick={() => menu.current?.close()}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="group flex w-fit items-center"
                >
                  <span
                    aria-hidden
                    className={cn(
                      'h-[0.5rem] shrink-0 bg-peak transition-[width,margin] duration-500 [transition-timing-function:var(--out)] group-hover:mr-4 group-hover:w-[7vw] group-focus-visible:mr-4 group-focus-visible:w-[7vw]',
                      isActive(item.href) ? 'mr-4 w-[3vw]' : 'w-0'
                    )}
                  />
                  <span className="monument !leading-[1.06] text-[clamp(2.6rem,min(10svh,13vw),8rem)]">{t(`nav.${item.name}`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="tele flex shrink-0 flex-wrap gap-x-8 gap-y-3">
          <a href={`mailto:${profile.email}`} className="elo hover:text-current">{profile.email}</a>
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="elo hover:text-current">
              {s.name}
            </a>
          ))}
          <span className="sm:ml-auto">
            <LocalClock locale={locale} />
          </span>
        </div>
      </dialog>
    </>
  )
}
