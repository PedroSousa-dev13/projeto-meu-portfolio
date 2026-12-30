import { pick, sectionNumber, sections, type SectionId } from '@/lib/data'
import { cn } from '@/lib/utils'

/** Título de secção com o número tirado da ordem em `sections`. */
export function SectionTitle({ id, locale, className }: { id: SectionId; locale: string; className?: string }) {
  const section = sections.find((s) => s.id === id)
  if (!section) return null
  return (
    <h2 className={cn('monument text-[clamp(3.2rem,9vw,9rem)]', className)}>
      {pick(section.label, locale)}
      <span className="tele ml-3 inline-block align-super font-normal normal-case tracking-normal text-v2-muted">{sectionNumber(id)}</span>
    </h2>
  )
}
