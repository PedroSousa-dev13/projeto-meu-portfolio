import { cn } from '@/lib/utils'

type Tone = 'default' | 'ok' | 'warn' | 'off'

/** Etiqueta de tags e estado. `warn` = em curso, com ponto ao vivo. */
export function Pill({ children, tone = 'default', className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        'tele inline-flex items-center gap-2 whitespace-nowrap bg-v2-card2 px-2 py-1 text-content-secondary',
        tone === 'off' && 'text-v2-muted',
        className
      )}
    >
      {tone === 'ok' && <span aria-hidden className="h-1.5 w-1.5 bg-content-primary" />}
      {tone === 'warn' && <span aria-hidden className="live-dot !h-1.5 !w-1.5" />}
      {children}
    </span>
  )
}
