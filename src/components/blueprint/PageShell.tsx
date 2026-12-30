import { Footer } from '@/components/layout/Footer'
import { cn } from '@/lib/utils'

/** Corpo da página: conteúdo e fecho. O cabeçalho, o player e o cursor vivem no layout. */
export function PageShell({ children, inner = false }: { children: React.ReactNode; inner?: boolean }) {
  return (
    <>
      <main id="conteudo" tabIndex={-1} className={cn('outline-none', inner && 'min-h-svh px-gutter pb-28 pt-[var(--header)]')}>
        {children}
      </main>
      <Footer />
    </>
  )
}
