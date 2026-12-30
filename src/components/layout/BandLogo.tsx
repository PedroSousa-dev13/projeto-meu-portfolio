import { asset, cn } from '@/lib/utils'

/**
 * Mapeamento de banda → ficheiros de logo.
 * vermelho = tema escuro (dark), preto = tema claro (light).
 * PNGs normalizados em /logos/carousel: fundo transparente e recortados.
 * Bandas sem logo usam fallback tipográfico.
 */
export const bandLogoFiles: Record<string, { dark: string; light: string } | null> = {
  Metallica: {
    dark: asset('/logos/carousel/metallica-dark.png'),
    light: asset('/logos/carousel/metallica-light.png'),
  },
  Death: {
    dark: asset('/logos/carousel/death-dark.png'),
    light: asset('/logos/carousel/death-light.png'),
  },
  'Judas Priest': {
    dark: asset('/logos/carousel/judas-dark.png'),
    light: asset('/logos/carousel/judas-light.png'),
  },
  Megadeth: {
    dark: asset('/logos/carousel/megadeth-dark.png'),
    light: asset('/logos/carousel/megadeth-light.png'),
  },
  'Children of Bodom': {
    dark: asset('/logos/carousel/children-of-bodom-dark.png'),
    light: asset('/logos/carousel/children-of-bodom-light.png'),
  },
  'Iron Maiden': {
    dark: asset('/logos/carousel/iron-maiden-dark.png'),
    light: asset('/logos/carousel/iron-maiden-light.png'),
  },
  Kreator: {
    dark: asset('/logos/carousel/kreator-dark.png'),
    light: asset('/logos/carousel/kreator-light.png'),
  },
}

/**
 * Nome de banda em estilo tipográfico (usado onde não há logo, como na íris do carrossel).
 */
export function BandName({ band, className }: { band: string; className?: string }) {
  return (
    <span
      className={cn('display uppercase text-content-secondary', className)}
      title={band}
    >
      {band}
    </span>
  )
}

/**
 * Logo de banda com troca automática de tema via CSS (dark: variants).
 * Sem JS de deteção de tema → sem erros de hidratação.
 * Usa <img> com loading eager para funcionar dentro de contentores animados.
 */
export function BandLogo({
  band,
  className,
  imgClassName,
}: {
  band: string
  className?: string
  imgClassName?: string
}) {
  const logo = bandLogoFiles[band]

  if (!logo) {
    return <BandName band={band} className={className} />
  }

  return (
    <span className={cn('inline-flex items-center', className)} title={band}>
      {/* Tema claro → logo preto */}
      <img
        src={logo.light}
        alt={band}
        loading="eager"
        decoding="async"
        className={cn(
          'h-7 w-auto object-contain dark:hidden',
          imgClassName
        )}
      />
      {/* Tema escuro → logo vermelho */}
      <img
        src={logo.dark}
        alt={band}
        loading="eager"
        decoding="async"
        className={cn('hidden h-7 w-auto object-contain dark:block', imgClassName)}
      />
    </span>
  )
}
