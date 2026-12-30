/** Cabeçalho das páginas internas. */
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="grid gap-6 pb-12 pt-16 md:grid-cols-12 md:items-end md:pb-20 md:pt-28">
      <h1 className="monument text-[clamp(3.4rem,11vw,11rem)] [overflow-wrap:anywhere] md:col-span-12">{title}</h1>
      {subtitle && (
        <p className="max-w-[52ch] text-lg leading-snug text-content-secondary md:col-span-7 md:col-start-6">{subtitle}</p>
      )}
    </header>
  )
}
