import { useLocale } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { offers, pick } from '@/lib/data'
import { Reveal } from '@/components/blueprint/Reveal'
import { SectionTitle } from '@/components/blueprint/SectionTitle'

export function Offers() {
  const locale = useLocale()
  return (
    <section id="oferta" className="px-gutter pt-28 md:pt-44">
      <SectionTitle id="oferta" locale={locale} className="max-w-[8em]" />
      <Reveal className="mt-10 grid md:mt-16 md:grid-cols-2">
        {offers.map((offer, i) => (
          <article key={offer.id} className={i === 0 ? 'bg-v2-card2 p-6 md:p-10' : 'bg-v2-card p-6 md:mt-20 md:p-10'}>
            <p className="tele text-v2-muted">{pick(offer.meta, locale)}</p>
            <h3 className="monument mt-4 text-[clamp(2.3rem,4.6vw,4.6rem)] [overflow-wrap:anywhere]">{pick(offer.title, locale)}</h3>
            <p className="mt-5 max-w-[46ch] text-lg leading-snug text-content-secondary">{pick(offer.description, locale)}</p>
            <a href={offer.href} className="btn mt-8">
              {pick(offer.cta, locale)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        ))}
      </Reveal>
    </section>
  )
}
