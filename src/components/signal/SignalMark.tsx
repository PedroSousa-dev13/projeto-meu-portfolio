import { seeded } from '@/lib/random'
import { cn } from '@/lib/utils'

const LINES = 15
const STEPS = 64

/** Marca de sinal gerada a partir de um texto: sempre igual para o mesmo projeto. */
export function SignalMark({ seed, className }: { seed: string; className?: string }) {
  const random = seeded(seed)
  const bumps = Array.from({ length: 3 }, () => ({
    x: 0.22 + random() * 0.56,
    y: random(),
    size: 0.4 + random() * 0.6,
    width: 0.03 + random() * 0.08,
  }))
  const lines = Array.from({ length: LINES }, (_, row) => {
    const y = 78 + row * 19
    const depth = row / (LINES - 1)
    const points = Array.from({ length: STEPS + 1 }, (_, step) => {
      const x = step / STEPS
      const lift = bumps.reduce(
        (sum, b) => sum + b.size * Math.exp(-(((x - b.x) / b.width) ** 2)) * Math.exp(-(((depth - b.y) / 0.3) ** 2)),
        0
      )
      const grain = (random() - 0.5) * (2 + lift * 12)
      return `${(x * 600).toFixed(1)} ${(y - lift * 62 + grain).toFixed(1)}`
    })
    return { d: `M${points.join('L')}`, loud: depth }
  })
  const loudest = Math.round(bumps[0].y * (LINES - 1))

  return (
    <svg viewBox="0 0 600 375" preserveAspectRatio="xMidYMid slice" aria-hidden className={cn('bg-v2-card', className)}>
      {lines.map((line, i) => (
        <path
          key={i}
          d={line.d}
          fill="var(--ds-v2-card)"
          stroke={i === loudest ? 'var(--ds-peak)' : 'var(--ds-content-primary)'}
          strokeWidth={i === loudest ? 2.5 : 1.4}
        />
      ))}
    </svg>
  )
}
