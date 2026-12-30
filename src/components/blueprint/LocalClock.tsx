'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/lib/data'

/** Relógio local (fuso do perfil). "--:--" até hidratar, evita mismatch. */
export function LocalClock({ locale }: { locale: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-PT', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: profile.timeZone,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [locale])

  return (
    <span className="tabular-nums">
      {time ?? '--:--'} {profile.tzLabel}
    </span>
  )
}
